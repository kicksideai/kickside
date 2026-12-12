# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
# kickside/first-run — the browser setup page and its owner endpoints.
MODULE := first-run
TYPE   := plugin
VIS    := public

.PHONY: lockrefresh lint test test-postgres test-ui build-ui publish
lockrefresh:
	cd test && wippy update $(WIPPY_UPDATE_ARGS)
lint:
	cd test && wippy lint $(WIPPY_LINT_ARGS) --ns 'kickside.first-run' --ns 'kickside.first-run.*'
test:
	@database="$$(mktemp "$${TMPDIR:-$$(pwd)/test}/first-run-test.XXXXXXXX.sqlite")" || exit $$?; \
	trap 'rm -f "$$database" "$$database-wal" "$$database-shm" "$$database.env"' EXIT; \
	output="$$( cd test && wippy test --set "vars.sqlite_path=$$database" --set "vars.env_file=$$database.env" $(WIPPY_TEST_ARGS) 2>&1 )"; status=$$?; \
	printf '%s\n' "$$output"; \
	if [ $$status -ne 0 ] || printf '%s\n' "$$output" | grep -qE 'FAILED|No tests found' || \
		! printf '%s\n' "$$output" | grep -q 'PASSED' || \
		! printf '%s\n' "$$output" | grep -qE '[1-9][0-9]* tests'; then \
		exit 1; \
	fi
# PostgreSQL run against an empty database PG_DATABASE on the harness server
# (vars pg_host/pg_port/pg_username/pg_password in test/.wippy.yaml).
PG_DATABASE ?= kickside_test_first_run
test-postgres:
	@env_file="$$(mktemp "$${TMPDIR:-$$(pwd)/test}/first-run-test.XXXXXXXX.env")" || exit $$?; \
	trap 'rm -f "$$env_file"' EXIT; \
	output="$$( cd test && wippy test --profile postgres --set "vars.pg_database=$(PG_DATABASE)" --set "vars.env_file=$$env_file" $(WIPPY_TEST_ARGS) 2>&1 )"; status=$$?; \
	printf '%s\n' "$$output"; \
	if [ $$status -ne 0 ] || printf '%s\n' "$$output" | grep -qE 'FAILED|No tests found' || \
		! printf '%s\n' "$$output" | grep -q 'PASSED'; then \
		exit 1; \
	fi
test-ui:
	$(MAKE) -C ../.. test MOD=first-run
build-ui:
	$(MAKE) -C ../.. build MOD=first-run
publish:
	@echo "Releases use GitHub Release Please (.github/workflows/release.yml)." >&2
	@exit 1
