#!/bin/sh
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
#
# Installs and starts KickSide on macOS and Linux.
#
#   curl -fsSL https://raw.githubusercontent.com/kicksideai/kickside/main/install.sh | bash
#   curl -fsSL https://raw.githubusercontent.com/kicksideai/kickside/main/install.sh | bash -s -- --set vars.local_port=9090
#
# Arguments are passed to `wippy run`. WIPPY_INSTALL_URL selects the Wippy
# installer script; WIPPY_HOME selects the Wippy install location.

set -eu

WIPPY_INSTALL_URL=${WIPPY_INSTALL_URL:-https://hub.wippy.ai/install.sh}
APP=kickside/kickside
FOLDER=kickside

fail() {
  printf 'kickside install: %s\n' "$1" >&2
  exit 1
}

install_wippy() {
  command -v curl >/dev/null 2>&1 || fail "curl is required to download Wippy. Install curl and run this command again."
  installer=$(curl -fsSL "$WIPPY_INSTALL_URL") ||
    fail "could not download the Wippy installer from $WIPPY_INSTALL_URL. Check the network connection and run this command again."
  printf '%s\n' "$installer" | sh || fail "the Wippy installer failed (see its message above). Fix that and run this command again."
  PATH="${WIPPY_HOME:-$HOME/.wippy}/bin:$PATH"
  export PATH
  command -v wippy >/dev/null 2>&1 ||
    fail "Wippy was installed but is not found on the PATH. Open a new shell and run this command again."
}

# The Wippy home directory is also named .wippy; it does not make its parent an installation.
has_installation() {
  [ -d ./.wippy ] || return 1
  home=${WIPPY_HOME:-$HOME/.wippy}
  [ -d "$home" ] || return 0
  here=$(cd ./.wippy && pwd -P)
  there=$(cd "$home" && pwd -P)
  [ "$here" != "$there" ]
}

enter_folder() {
  if has_installation; then
    printf 'Using the current folder, which holds a KickSide installation: %s\n' "$(pwd -P)"
    return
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
  command -v wippy >/dev/null 2>&1 || install_wippy
  enter_folder
  ensure_key
  exec wippy run "$APP" -c --profile quickstart "$@"
}

main "$@"
