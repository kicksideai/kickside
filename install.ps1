# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
#
# Installs and starts KickSide on Windows PowerShell 5.1 and later.
#
#   irm https://raw.githubusercontent.com/kicksideai/kickside/main/install.ps1 | iex
#   & ([scriptblock]::Create((irm https://raw.githubusercontent.com/kicksideai/kickside/main/install.ps1))) --set vars.local_port=9090
#
# Arguments are passed to `wippy run`. WIPPY_INSTALL_URL selects the Wippy
# installer script; WIPPY_HOME selects the Wippy install location.
# A folder that OneDrive, iCloud or Dropbox syncs is refused for a new installation.
#Requires -Version 5.1
param([Parameter(ValueFromRemainingArguments = $true)][string[]] $WippyArgs)

$ErrorActionPreference = 'Stop'

$download = 'irm https://github.com/kicksideai/kickside/raw/main/install.ps1'
$command = if ($WippyArgs) { "& ([scriptblock]::Create(($download))) $WippyArgs" } else { "$download | iex" }

function Stop-Install([string] $Message) {
    throw "kickside install: $Message"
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
    $wippyHome = if ($env:WIPPY_HOME) { $env:WIPPY_HOME } else { Join-Path $env:USERPROFILE '.wippy' }
    $binDir = Join-Path $wippyHome 'bin'
    $sep = [IO.Path]::PathSeparator
    if (($env:PATH -split [regex]::Escape($sep)) -notcontains $binDir) { $env:PATH = "$binDir$sep$env:PATH" }
    if (-not (Get-Command wippy -ErrorAction SilentlyContinue)) {
        Stop-Install 'Wippy was installed but is not found on the PATH. Open a new PowerShell window and run this command again.'
    }
}

# The Wippy home directory is also named .wippy; it does not make its parent an installation.
# The physical path, so that a link in the path cannot hide that two folders are the same.
function Get-PhysicalPath([string] $Path) {
    $full = [IO.Path]::GetFullPath($Path).TrimEnd('\', '/')
    if ($PSVersionTable.PSVersion.Major -ge 6 -and -not $IsWindows) {
        Push-Location -LiteralPath $full
        try { $full = (& /bin/pwd -P) } finally { Pop-Location }
    }
    return $full
}

function Test-Installation {
    $local = Join-Path (Get-Location).Path '.wippy'
    if (-not (Test-Path -LiteralPath $local -PathType Container)) { return $false }
    $wippyHome = if ($env:WIPPY_HOME) { $env:WIPPY_HOME } else { Join-Path $env:USERPROFILE '.wippy' }
    if (-not (Test-Path -LiteralPath $wippyHome -PathType Container)) { return $true }
    $a = Get-PhysicalPath $local
    $b = Get-PhysicalPath $wippyHome
    return -not [string]::Equals($a, $b, [StringComparison]::OrdinalIgnoreCase)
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
    } elseif (Test-Path -LiteralPath (Join-Path $below '.wippy') -PathType Container) {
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
if (-not (Get-Command wippy -ErrorAction SilentlyContinue)) { Install-Wippy }
Enter-Folder
Initialize-EncryptionKey
& wippy run kickside/kickside -c --profile quickstart @WippyArgs
$exitCode = $LASTEXITCODE
if ($exitCode -ne 0 -and $synced) { Show-Move $synced.Service $synced.Installed }
if ($exitCode -ne 0) { Stop-Install "wippy exited with code $exitCode." }
