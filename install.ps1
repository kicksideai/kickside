# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
#
# Installs and starts KickSide on Windows PowerShell 5.1 and later.
#
#   irm https://raw.githubusercontent.com/kicksideai/kickside/main/install.ps1 | iex
#   & ([scriptblock]::Create((irm https://raw.githubusercontent.com/kicksideai/kickside/main/install.ps1))) --set vars.local_port=9090 --set vars.local_public_api_url=http://localhost:9090
#
# Arguments are passed to `wippy run`. WIPPY_INSTALL_URL selects the Wippy
# installer script; WIPPY_HOME selects the Wippy install location.
# A folder that OneDrive, iCloud or Dropbox syncs is refused for a new installation.
#Requires -Version 5.1
param([Parameter(ValueFromRemainingArguments = $true)][string[]] $WippyArgs)

$ErrorActionPreference = 'Stop'

$MinWippyVersion = '0.3.63a'
$download = 'irm https://github.com/kicksideai/kickside/raw/main/install.ps1'
$command = if ($WippyArgs) { "& ([scriptblock]::Create(($download))) $WippyArgs" } else { "$download | iex" }

function Stop-Install([string] $Message) {
    throw "kickside install: $Message"
}

function Get-WippyBinDir {
    $wippyHome = if ($env:WIPPY_HOME) { $env:WIPPY_HOME } else { Join-Path $env:USERPROFILE '.wippy' }
    return Join-Path $wippyHome 'bin'
}

function Get-HomeWippy {
    $binDir = Get-WippyBinDir
    if (-not (Test-Path -LiteralPath $binDir -PathType Container)) { return $null }
    $saved = $env:PATH
    $env:PATH = $binDir
    try {
        $cmd = Get-Command wippy -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
        if ($cmd) { return $cmd.Source }
        return $null
    } finally {
        $env:PATH = $saved
    }
}

function Get-WippyVersion([string] $Path) {
    try {
        $out = & $Path version 2>$null
        if ("$out" -match '(\d+\.\d+\.\d+[a-zA-Z]*)') { return $Matches[1] }
    } catch {}
    return $null
}

function ConvertTo-VersionParts([string] $Version) {
    if ($Version -notmatch '^[vV]?(\d+)\.(\d+)\.(\d+)([a-zA-Z]*)$') { return $null }
    return [pscustomobject]@{
        Major = [int]$Matches[1]
        Minor = [int]$Matches[2]
        Patch = [int]$Matches[3]
        Suffix = $Matches[4]
    }
}

function Test-WippyVersion([string] $Version, [string] $Minimum) {
    if (-not $Version) { return $false }
    $a = ConvertTo-VersionParts $Version
    $b = ConvertTo-VersionParts $Minimum
    if (-not $a -or -not $b) { return $false }
    foreach ($field in 'Major', 'Minor', 'Patch') {
        if ($a.$field -ne $b.$field) { return $a.$field -gt $b.$field }
    }
    return [string]::CompareOrdinal($a.Suffix, $b.Suffix) -ge 0
}

function Test-SameFile([string] $First, [string] $Second) {
    $dirA = Get-PhysicalPath ([IO.Path]::GetDirectoryName($First))
    $dirB = Get-PhysicalPath ([IO.Path]::GetDirectoryName($Second))
    $a = Join-Path $dirA ([IO.Path]::GetFileName($First))
    $b = Join-Path $dirB ([IO.Path]::GetFileName($Second))
    return [string]::Equals($a, $b, [StringComparison]::OrdinalIgnoreCase)
}

function Install-Wippy {
    $url = if ($env:WIPPY_INSTALL_URL) { $env:WIPPY_INSTALL_URL } else { 'https://hub.wippy.ai/install.ps1' }
    try {
        $installer = (New-Object System.Net.WebClient).DownloadString($url)
    } catch {
        Stop-Install "could not download the Wippy installer from $url ($_). Check the network connection and run this command again."
    }
    try {
        & ([scriptblock]::Create($installer))
    } catch {
        Stop-Install "the Wippy installer failed: $_ Fix that and run this command again."
    }
    $binDir = Get-WippyBinDir
    $sep = [IO.Path]::PathSeparator
    if (($env:PATH -split [regex]::Escape($sep)) -notcontains $binDir) { $env:PATH = "$binDir$sep$env:PATH" }
    $installed = Get-HomeWippy
    if (-not $installed) {
        $cmd = Get-Command wippy -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
        if ($cmd) { $installed = $cmd.Source }
    }
    if (-not $installed) {
        Stop-Install 'Wippy was installed but is not found on the PATH. Open a new PowerShell window and run this command again.'
    }
    $version = Get-WippyVersion $installed
    if (-not (Test-WippyVersion $version $MinWippyVersion)) {
        Stop-Install "Wippy was installed but is older than $MinWippyVersion. Open a new PowerShell window and run this command again."
    }
    return $installed
}

function Select-Wippy {
    $old = Get-Command wippy -CommandType Application -ErrorAction SilentlyContinue | Select-Object -First 1
    $oldPath = if ($old) { $old.Source } else { $null }
    $oldVersion = $null
    if ($oldPath) {
        $oldVersion = Get-WippyVersion $oldPath
        if (Test-WippyVersion $oldVersion $MinWippyVersion) { return $oldPath }
    }
    $homeWippy = Get-HomeWippy
    if ($homeWippy -and (Test-WippyVersion (Get-WippyVersion $homeWippy) $MinWippyVersion)) {
        if ($oldPath -and -not (Test-SameFile $oldPath $homeWippy)) {
            Write-Host "An older Wippy is still at $oldPath; using $homeWippy."
        }
        return $homeWippy
    }
    if ($oldPath) {
        if ($oldVersion) {
            Write-Host "Wippy $oldVersion at $oldPath is older than $MinWippyVersion; installing a newer Wippy."
        } else {
            Write-Host "Wippy at $oldPath did not report a version of $MinWippyVersion or newer; installing a newer Wippy."
        }
    }
    $installed = Install-Wippy
    if ($oldPath -and -not (Test-SameFile $oldPath $installed)) {
        Write-Host "An older Wippy is still at $oldPath; using $installed."
    }
    return $installed
}

# The Wippy home directory is also named .wippy; a KickSide installation also records kickside/kickside in wippy.lock.
# The physical path, so that a link in the path cannot hide that two folders are the same.
function Get-PhysicalPath([string] $Path) {
    $full = [IO.Path]::GetFullPath($Path).TrimEnd('\', '/')
    if ($PSVersionTable.PSVersion.Major -ge 6 -and -not $IsWindows) {
        Push-Location -LiteralPath $full
        try { $full = (& /bin/pwd -P) } finally { Pop-Location }
    }
    return $full
}

function Test-Installation([string] $Folder = '.') {
    $base = if ($Folder -eq '.') { (Get-Location).Path } else { $Folder }
    $local = Join-Path $base '.wippy'
    if (-not (Test-Path -LiteralPath $local -PathType Container)) { return $false }
    $wippyHome = if ($env:WIPPY_HOME) { $env:WIPPY_HOME } else { Join-Path $env:USERPROFILE '.wippy' }
    if (Test-Path -LiteralPath $wippyHome -PathType Container) {
        $a = Get-PhysicalPath $local
        $b = Get-PhysicalPath $wippyHome
        if ([string]::Equals($a, $b, [StringComparison]::OrdinalIgnoreCase)) { return $false }
    }
    $lock = Join-Path $base 'wippy.lock'
    if (-not (Test-Path -LiteralPath $lock -PathType Leaf)) { return $false }
    return [bool](Select-String -LiteralPath $lock -Pattern '^\s*-?\s*name:\s*["'']?kickside/kickside["'']?\s*$' -Quiet)
}

# The folders that sync services manage: the ones registered with Windows, and OneDrive's own variables.
function Get-SyncRoot {
    foreach ($name in 'OneDrive', 'OneDriveConsumer', 'OneDriveCommercial') {
        $path = [Environment]::GetEnvironmentVariable($name)
        if ($path) { [pscustomobject]@{ Service = 'OneDrive'; Path = $path } }
    }
    $manager = 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Explorer\SyncRootManager'
    if (-not (Test-Path -Path $manager -ErrorAction SilentlyContinue)) { return }
    foreach ($provider in Get-ChildItem -Path $manager -ErrorAction SilentlyContinue) {
        $service = switch -Wildcard ($provider.PSChildName) {
            'OneDrive*' { 'OneDrive' }
            'iCloud*' { 'iCloud' }
            'Dropbox*' { 'Dropbox' }
            default { 'a cloud service' }
        }
        $roots = Get-Item -LiteralPath (Join-Path $provider.PSPath 'UserSyncRoots') -ErrorAction SilentlyContinue
        if (-not $roots) { continue }
        foreach ($name in $roots.GetValueNames()) {
            [pscustomobject]@{ Service = $service; Path = [string] $roots.GetValue($name) }
        }
    }
}

# The service that syncs the folder, or nothing.
function Get-SyncService([string] $Path) {
    $sep = [IO.Path]::DirectorySeparatorChar
    $inside = $Path.TrimEnd('\', '/') + $sep
    foreach ($root in Get-SyncRoot) {
        if (-not $root.Path) { continue }
        $prefix = $root.Path.TrimEnd('\', '/') + $sep
        if ($inside.StartsWith($prefix, [StringComparison]::OrdinalIgnoreCase)) { return $root.Service }
    }
    for ($folder = $Path; $folder; $folder = [IO.Path]::GetDirectoryName($folder)) {
        if ([IO.Directory]::Exists([IO.Path]::Combine($folder, '.dropbox.cache'))) { return 'Dropbox' }
    }
}

function Show-Move([string] $Service, [string] $Installed) {
    $target = Join-Path $env:USERPROFILE 'kickside'
    for ($number = 2; Test-Path -LiteralPath $target; $number++) { $target = Join-Path $env:USERPROFILE "kickside-$number" }
    $from, $to = foreach ($path in $Installed, $target) { "'" + $path.Replace("'", "''") + "'" }
    Write-Host "This KickSide is in a folder synced by $Service, which can stop it from starting. Your data is still there."
    Write-Host 'To move it, stop KickSide and run this line. It copies the folder; start KickSide from the copy from then on:'
    Write-Host "  Copy-Item -Recurse -Force -ErrorAction Stop -LiteralPath $from -Destination $to; cd $to; $command"
}

# KickSide's databases do not work reliably in a folder that a sync service manages. A new installation
# stops here; an existing one starts and is told how to move.
function Test-Folder {
    $here = (Get-Location).ProviderPath
    $service = Get-SyncService $here
    if (-not $service) { return }
    $below = Join-Path $here 'kickside'
    if (Test-Installation) {
        $installed = $here
    } elseif (Test-Installation $below) {
        $installed = $below
    } else {
        Write-Host "This folder is synced by $service. KickSide's data cannot live there."
        Write-Host 'Nothing was installed. Run this line now, and for every later start:'
        Write-Host ('  cd $env:USERPROFILE; ' + $command)
        Stop-Install 'nothing was installed.'
    }
    Show-Move $service $installed
    return @{ Service = $service; Installed = $installed }
}

function Enter-Folder {
    if (Test-Installation) {
        Write-Host "Using the current folder, which holds a KickSide installation: $((Get-Location).Path)"
        return
    }
    $existing = Get-Item -LiteralPath 'kickside' -Force -ErrorAction SilentlyContinue
    if ($existing -and -not $existing.PSIsContainer) {
        Stop-Install 'a file named kickside is in the way in this folder. Rename or move it, or run this command in another folder.'
    }
    try {
        New-Item -ItemType Directory -Path 'kickside' -Force | Out-Null
        Set-Location -LiteralPath 'kickside'
    } catch {
        Stop-Install "could not create or enter the folder kickside here ($_). Run this command in a folder you can write to."
    }
    Write-Host "Using the folder: $((Get-Location).Path)"
}

function New-EncryptionKey {
    $bytes = New-Object byte[] 32
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    try { $rng.GetBytes($bytes) } finally { $rng.Dispose() }
    $key = ([BitConverter]::ToString($bytes) -replace '-', '').ToLowerInvariant()
    if ($key -notmatch '^[0-9a-f]{64}$') { Stop-Install 'the generated encryption key is not 64 hexadecimal characters.' }
    return $key
}

# Restricts a file or folder to the current user and stops it inheriting other access.
function Protect-Path([string] $Path, [bool] $IsFolder) {
    if ($PSVersionTable.PSVersion.Major -ge 6 -and -not $IsWindows) {
        $mode = if ($IsFolder) { '700' } else { '600' }
        & chmod $mode $Path
        if ($LASTEXITCODE -ne 0) { Stop-Install "could not restrict $Path to the current user." }
        return
    }
    $sid = [Security.Principal.WindowsIdentity]::GetCurrent().User.Value
    $grant = if ($IsFolder) { "*${sid}:(OI)(CI)F" } else { "*${sid}:F" }
    $null = & icacls $Path /reset
    if ($LASTEXITCODE -eq 0) { $null = & icacls $Path /inheritance:r /grant:r $grant }
    if ($LASTEXITCODE -ne 0) { Stop-Install "could not restrict $Path to the current user." }
}

function Initialize-EncryptionKey {
    $dir = '.wippy'
    $file = Join-Path $dir '.env'
    if ((Test-Path -LiteralPath $file -PathType Leaf) -and (Select-String -LiteralPath $file -Pattern '^ENCRYPTION_KEY=\S' -Quiet)) {
        return
    }
    $key = New-EncryptionKey
    try {
        if (-not (Test-Path -LiteralPath $dir -PathType Container)) {
            New-Item -ItemType Directory -Path $dir | Out-Null
            Protect-Path $dir $true
        }
        $text = ''
        if (-not (Test-Path -LiteralPath $file -PathType Leaf)) {
            New-Item -ItemType File -Path $file | Out-Null
            Protect-Path $file $false
        } else {
            $text = [IO.File]::ReadAllText((Join-Path (Get-Location).Path $file))
        }
        if ($text -match '(?m)^ENCRYPTION_KEY=\r?$') {
            $text = $text -replace '(?m)^ENCRYPTION_KEY=(?=\r?$)', "ENCRYPTION_KEY=$key"
        } else {
            if ($text.Length -gt 0 -and -not $text.EndsWith("`n")) { $text += "`n" }
            $text += "ENCRYPTION_KEY=$key`n"
        }
        $utf8 = New-Object System.Text.UTF8Encoding($false)
        [IO.File]::WriteAllText((Join-Path (Get-Location).Path $file), $text, $utf8)
    } catch {
        Stop-Install "could not write $file ($_)."
    }
    Write-Host "Created the encryption key in $file"
}

$synced = Test-Folder
$wippyBin = Select-Wippy
Enter-Folder
Initialize-EncryptionKey
& $wippyBin run kickside/kickside -c --profile quickstart @WippyArgs
$exitCode = $LASTEXITCODE
if ($exitCode -ne 0 -and $synced) { Show-Move $synced.Service $synced.Installed }
if ($exitCode -ne 0) { Stop-Install "wippy exited with code $exitCode." }
