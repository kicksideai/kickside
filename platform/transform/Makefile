# kickside/transform — carries the reusable kickside-transform-assist web component.
# `make build` builds the bundle into ./static; `make publish` publishes the module
# (public) with the bundle embedded via --embed ui_fs.
MODULE  := transform
TYPE    := plugin
VIS     := public
EMBED   := --embed ui_fs

.PHONY: build dev publish lint test test-ui
build:
	$(MAKE) -C ../.. build MOD=$(MODULE)
test-ui:
	cd ui && npm test -- $(UI_TEST_ARGS)
dev:
	cd ui && npm run dev
lint:
	cd test && wippy lint $(WIPPY_LINT_ARGS) $$(python3 ../../../scripts/lint_namespaces.py ..)
test:
	@output="$$( cd test && wippy test $(WIPPY_TEST_ARGS) 2>&1 )"; status=$$?; \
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
	cd test && wippy update $(WIPPY_UPDATE_ARGS)
