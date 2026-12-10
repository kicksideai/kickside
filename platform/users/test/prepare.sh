#!/usr/bin/env bash
set -eu
users_test_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cp "$users_test_dir/../src/session.lua" "$users_test_dir/suites/session_subject.lua"
cp "$users_test_dir/../src/migrations/18_generated_password.lua" "$users_test_dir/generated_password_migration.lua"
cp "$users_test_dir/../../../app/src/app/security/validate_encryption_key.lua" "$users_test_dir/production_bootstrap_guard.lua"
