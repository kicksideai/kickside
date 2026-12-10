# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
# kickside/first-run — backend module with a server-rendered setup page.
MODULE := first-run
TYPE   := plugin
VIS    := public

.PHONY: lockrefresh lint test publish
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
publish:
	@echo "Releases use GitHub Release Please (.github/workflows/release.yml)." >&2
	@exit 1
