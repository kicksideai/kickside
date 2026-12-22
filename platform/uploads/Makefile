# kickside/uploads — web-component module. `make publish` builds the bundle and
# publishes the module (public) with the bundle embedded via --embed ui_fs.
MODULE  := uploads
TYPE    := plugin
VIS     := public
EMBED   := --embed ui_fs

.PHONY: build dev publish lint test test-ui
build:
	$(MAKE) -C ../.. build MOD=$(MODULE)
test-ui:
	$(MAKE) -C ../.. test MOD=$(MODULE)
dev:
	cd ui && npm run dev
lint:
	bash test/prepare.sh
	cd test && wippy lint $(WIPPY_LINT_ARGS) $$(python3 ../../../scripts/lint_namespaces.py ..)
test:
	bash test/prepare.sh
	@database="$$(mktemp "$${TMPDIR:-$$(pwd)/test}/uploads-test.XXXXXXXX.sqlite")" || exit $$?; \
	trap 'rm -f "$$database" "$$database-wal" "$$database-shm"' EXIT; \
	output="$$( cd test && wippy test --set "vars.sqlite_path=$$database" $(WIPPY_TEST_ARGS) 2>&1 )"; status=$$?; \
	printf '%s\n' "$$output"; \
	if [ $$status -ne 0 ] || printf '%s\n' "$$output" | grep -qE 'FAILED|No tests found' || \
		! printf '%s\n' "$$output" | grep -q 'PASSED' || \
		! printf '%s\n' "$$output" | grep -qE '[1-9][0-9]* tests'; then \
		exit 1; \
	fi
publish: build
	@echo "Releases use GitHub Release Please (.github/workflows/release.yml)." >&2
	@exit 1

.PHONY: lockrefresh
lockrefresh:
	bash test/prepare.sh
	cd test && wippy update $(WIPPY_UPDATE_ARGS)

.PHONY: test-conversion-budget
test-conversion-budget: lockrefresh
	@test -n "$(RUN_ROOT)" || { echo 'RUN_ROOT is required' >&2; exit 1; }
	cd test/delayed-converter && cargo build --release --target wasm32-unknown-unknown
	wasm-tools component new test/delayed-converter/target/wasm32-unknown-unknown/release/delayed_converter.wasm -o test/delayed-converter/target/delayed_converter.wasm
	npm ci --prefix ../../app --ignore-scripts --no-audit --no-fund
	node test/conversion-budget.mjs --engine $(or $(ENGINE),both) --run-root "$(RUN_ROOT)"
