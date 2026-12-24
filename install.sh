#!/bin/sh
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
#
# Installs and starts KickSide on macOS and Linux.
#
#   curl -fsSL https://raw.githubusercontent.com/kicksideai/kickside/main/install.sh | bash
#   curl -fsSL https://raw.githubusercontent.com/kicksideai/kickside/main/install.sh | bash -s -- --set vars.local_port=9090 --set vars.local_public_api_url=http://localhost:9090
#
# Arguments are passed to `wippy run`. WIPPY_INSTALL_URL selects the Wippy
# installer script; WIPPY_HOME selects the Wippy install location.
# A folder that iCloud, OneDrive, Dropbox or Google Drive syncs is refused for a new installation.

set -eu

WIPPY_INSTALL_URL=${WIPPY_INSTALL_URL:-https://hub.wippy.ai/install.sh}
MIN_WIPPY_VERSION=0.3.63a
APP=kickside/kickside
FOLDER=kickside
COMMAND='curl -fsSL https://github.com/kicksideai/kickside/raw/main/install.sh | bash'

fail() {
  printf 'kickside install: %s\n' "$1" >&2
  exit 1
}

wippy_version() {
  "$1" version 2>/dev/null | grep -oE '[0-9]+\.[0-9]+\.[0-9]+[a-zA-Z]*' | sed -n '1p' || true
}

# Splits MAJOR.MINOR.PATCH[SUFFIX] into V_MAJ, V_MIN, V_PAT and V_SUF.
parse_version() {
  v=${1#v}
  v=${v#V}
  V_MAJ=${v%%.*}
  rest=${v#*.}
  [ "$rest" != "$v" ] || return 1
  V_MIN=${rest%%.*}
  rest=${rest#*.}
  [ "$rest" != "${v#*.}" ] || return 1
  V_SUF=${rest#"${rest%%[!0-9]*}"}
  V_PAT=${rest%"$V_SUF"}
  case "$V_MAJ.$V_MIN.$V_PAT" in
    ''|*[!0-9.]*|.*|*.|*..*) return 1 ;;
  esac
  [ -n "$V_MAJ" ] && [ -n "$V_MIN" ] && [ -n "$V_PAT" ]
}

# Succeeds when version $1 is at least $2.
version_ge() {
  [ -n "$1" ] || return 1
  parse_version "$1" || return 1
  a_maj=$V_MAJ; a_min=$V_MIN; a_pat=$V_PAT; a_suf=$V_SUF
  parse_version "$2" || return 1
  b_maj=$V_MAJ; b_min=$V_MIN; b_pat=$V_PAT; b_suf=$V_SUF
  if [ "$a_maj" -ne "$b_maj" ]; then [ "$a_maj" -gt "$b_maj" ]; return; fi
  if [ "$a_min" -ne "$b_min" ]; then [ "$a_min" -gt "$b_min" ]; return; fi
  if [ "$a_pat" -ne "$b_pat" ]; then [ "$a_pat" -gt "$b_pat" ]; return; fi
  [ "$a_suf" = "$b_suf" ] && return 0
  [ "$(printf '%s\n%s\n' "$b_suf" "$a_suf" | LC_ALL=C sort | tail -n 1)" = "$a_suf" ]
}

same_file() {
  case $1 in */*) d1=${1%/*}; f1=${1##*/} ;; *) d1=.; f1=$1 ;; esac
  case $2 in */*) d2=${2%/*}; f2=${2##*/} ;; *) d2=.; f2=$2 ;; esac
  [ -n "$d1" ] || d1=/
  [ -n "$d2" ] || d2=/
  p1=$(cd "$d1" 2>/dev/null && pwd -P) || return 1
  p2=$(cd "$d2" 2>/dev/null && pwd -P) || return 1
  [ "$p1/$f1" = "$p2/$f2" ]
}

install_wippy() {
  command -v curl >/dev/null 2>&1 || fail "curl is required to download Wippy. Install curl and run this command again."
  installer=$(curl -fsSL "$WIPPY_INSTALL_URL") ||
    fail "could not download the Wippy installer from $WIPPY_INSTALL_URL. Check the network connection and run this command again."
  printf '%s\n' "$installer" | sh || fail "the Wippy installer failed (see its message above). Fix that and run this command again."
  bin_dir="${WIPPY_HOME:-$HOME/.wippy}/bin"
  PATH="$bin_dir:$PATH"
  export PATH
  installed_wippy="$bin_dir/wippy"
  [ -x "$installed_wippy" ] || installed_wippy=$(command -v wippy 2>/dev/null || true)
  [ -n "$installed_wippy" ] ||
    fail "Wippy was installed but is not found on the PATH. Open a new shell and run this command again."
  version=$(wippy_version "$installed_wippy")
  version_ge "$version" "$MIN_WIPPY_VERSION" ||
    fail "Wippy was installed but is older than $MIN_WIPPY_VERSION. Open a new shell and run this command again."
  WIPPY_BIN=$installed_wippy
}

select_wippy() {
  old_wippy=$(command -v wippy 2>/dev/null || true)
  if [ -n "$old_wippy" ]; then
    old_version=$(wippy_version "$old_wippy")
    if version_ge "$old_version" "$MIN_WIPPY_VERSION"; then
      WIPPY_BIN=$old_wippy
      return
    fi
  fi
  home_wippy="${WIPPY_HOME:-$HOME/.wippy}/bin/wippy"
  if [ -f "$home_wippy" ] && [ -x "$home_wippy" ]; then
    home_version=$(wippy_version "$home_wippy")
    if version_ge "$home_version" "$MIN_WIPPY_VERSION"; then
      WIPPY_BIN=$home_wippy
      if [ -n "$old_wippy" ] && ! same_file "$old_wippy" "$WIPPY_BIN"; then
        printf 'An older Wippy is still at %s; using %s.\n' "$old_wippy" "$WIPPY_BIN"
      fi
      return
    fi
  fi
  if [ -n "$old_wippy" ]; then
    if [ -n "$old_version" ]; then
      printf 'Wippy %s at %s is older than %s; installing a newer Wippy.\n' "$old_version" "$old_wippy" "$MIN_WIPPY_VERSION"
    else
      printf 'Wippy at %s did not report a version of %s or newer; installing a newer Wippy.\n' "$old_wippy" "$MIN_WIPPY_VERSION"
    fi
  fi
  install_wippy
  if [ -n "$old_wippy" ] && ! same_file "$old_wippy" "$WIPPY_BIN"; then
    printf 'An older Wippy is still at %s; using %s.\n' "$old_wippy" "$WIPPY_BIN"
  fi
}

# The Wippy home directory is also named .wippy; a KickSide installation also records kickside/kickside in wippy.lock.
# It runs in a subshell, so its variables stay its own.
has_installation() (
  dir=${1:-.}
  [ -d "$dir/.wippy" ] || exit 1
  home=${WIPPY_HOME:-$HOME/.wippy}
  if [ -d "$home" ]; then
    here=$(cd "$dir/.wippy" && pwd -P)
    there=$(cd "$home" && pwd -P)
    [ "$here" != "$there" ] || exit 1
  fi
  [ -f "$dir/wippy.lock" ] || exit 1
  grep -Eq '^[[:space:]]*-?[[:space:]]*name:[[:space:]]*["'\'']?'"$APP"'["'\'']?[[:space:]]*$' "$dir/wippy.lock"
)

# Whether macOS says that iCloud Drive or another file provider controls the folder. It reads one
# property of the folder; without an answer the folder counts as a normal one.
mac_provider_controls() {
  [ "$(osascript -l JavaScript -e 'function run(args) {
    ObjC.import("Foundation")
    const value = Ref()
    $.NSURL.fileURLWithPath(args[0]).getResourceValueForKeyError(value, $.NSURLIsUbiquitousItemKey, null)
    return Boolean(ObjC.unwrap(value[0]))
  }' "$1" </dev/null 2>/dev/null)" = true ]
}

# Prints the service that syncs the folder, or nothing.
synced_by() {
  if [ "$(uname -s 2>/dev/null)" = Darwin ]; then
    library=$(cd "$HOME" 2>/dev/null && pwd -P)/Library
    case $1/ in
      "$library/Mobile Documents/"*) echo iCloud; return ;;
      "$library/CloudStorage/OneDrive"*) echo OneDrive; return ;;
      "$library/CloudStorage/GoogleDrive"*) echo 'Google Drive'; return ;;
      "$library/CloudStorage/Dropbox"*) echo Dropbox; return ;;
      "$library/CloudStorage/"*) echo 'a cloud service'; return ;;
    esac
    if mac_provider_controls "$1"; then echo iCloud; return; fi
  fi
  folder=$1
  while [ -n "$folder" ]; do
    if [ -d "$folder/.dropbox.cache" ]; then echo Dropbox; return; fi
    folder=${folder%/*}
  done
}

quote() {
  printf "'%s'" "$(printf '%s' "$1" | sed "s/'/'\\\\''/g")"
}

explain_move() {
  target=$HOME/$FOLDER
  number=2
  while [ -e "$target" ]; do
    target=$HOME/$FOLDER-$number
    number=$((number + 1))
  done
  copy='cp -R'
  [ "$(uname -s 2>/dev/null)" != Darwin ] || copy='cp -RX'
  printf "This KickSide is in a folder synced by %s, which can stop it from starting. Your data is still there.\n" "$service"
  printf 'To move it, stop KickSide and run this line. It copies the folder; start KickSide from the copy from then on:\n'
  printf '  %s %s %s && cd %s && %s\n' "$copy" "$(quote "$installed")" "$(quote "$target")" "$(quote "$target")" "$COMMAND"
}

# KickSide's databases do not work reliably in a folder that a sync service manages. A new installation
# stops here; an existing one starts and is told how to move.
check_folder() {
  here=$(pwd -P)
  installed=
  service=$(synced_by "$here")
  [ -n "$service" ] || return 0
  if has_installation; then
    installed=$here
  elif has_installation "$FOLDER"; then
    installed=$here/$FOLDER
  else
    printf "This folder is synced by %s. KickSide's data cannot live there.\n" "$service"
    printf 'Nothing was installed. Run this line now, and for every later start:\n  cd ~ && %s\n' "$COMMAND"
    exit 1
  fi
  explain_move
}

enter_folder() {
  if has_installation; then
    printf 'Using the current folder, which holds a KickSide installation: %s\n' "$(pwd -P)"
    return
  fi
  if [ -e "$FOLDER" ] || [ -L "$FOLDER" ]; then
    [ -d "$FOLDER" ] || fail "a file named $FOLDER is in the way in this folder. Rename or move it, or run this command in another folder."
  fi
  mkdir -p "$FOLDER" || fail "could not create the folder $FOLDER here. Run this command in a folder you can write to."
  cd "$FOLDER" || fail "could not enter the folder $FOLDER."
  printf 'Using the folder: %s\n' "$(pwd -P)"
}

generate_key() {
  if command -v openssl >/dev/null 2>&1; then
    key=$(openssl rand -hex 32) || fail "openssl could not generate the encryption key."
  else
    [ -r /dev/urandom ] || fail "no cryptographic random source is available: install openssl and run this command again."
    key=$(od -An -v -N32 -tx1 /dev/urandom | tr -d ' \n') || fail "could not read /dev/urandom."
  fi
  case $key in
    *[!0-9a-f]* | '') fail "the generated encryption key is not hexadecimal." ;;
  esac
  [ "${#key}" -eq 64 ] || fail "the generated encryption key is not 64 characters."
  printf '%s' "$key"
}

ensure_key() {
  env_file=.wippy/.env
  if [ -f "$env_file" ] && grep -q '^ENCRYPTION_KEY=.' "$env_file"; then
    return
  fi
  key=$(generate_key)
  umask 077
  mkdir -p .wippy || fail "could not create the folder .wippy."
  if [ -f "$env_file" ] && grep -q '^ENCRYPTION_KEY=$' "$env_file"; then
    tmp="$env_file.tmp.$$"
    sed "s/^ENCRYPTION_KEY=\$/ENCRYPTION_KEY=$key/" "$env_file" >"$tmp" && cat "$tmp" >"$env_file" ||
      { rm -f "$tmp"; fail "could not write $env_file."; }
    rm -f "$tmp"
  else
    if [ -s "$env_file" ] && [ "$(tail -c 1 "$env_file" | od -An -tx1 | tr -d ' \n')" != 0a ]; then
      printf '\n' >>"$env_file" || fail "could not write $env_file."
    fi
    printf 'ENCRYPTION_KEY=%s\n' "$key" >>"$env_file" || fail "could not write $env_file."
  fi
  printf 'Created the encryption key in %s\n' "$env_file"
}

main() {
  [ $# -eq 0 ] || COMMAND="$COMMAND -s -- $*"
  check_folder
  select_wippy
  enter_folder
  ensure_key
  [ -n "$installed" ] || exec "$WIPPY_BIN" run "$APP" -c --profile quickstart "$@"
  "$WIPPY_BIN" run "$APP" -c --profile quickstart "$@" || { status=$?; explain_move >&2; exit "$status"; }
}

main "$@"
