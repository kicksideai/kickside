# kickside/component — `make publish` packs and publishes the module (public).
MODULE := component
TYPE   := library
VIS    := public

.PHONY: publish lint lint-test test
lint-test:
	cd test && wippy lint $(WIPPY_LINT_ARGS) --ns 'kickside.component' --ns 'kickside.component.*'
lint: lint-test
	cd test-key-errors && wippy lint $(WIPPY_LINT_ARGS)
test:
	cd test && wippy test $(WIPPY_TEST_ARGS)
	cd test-key-errors && wippy test $(WIPPY_TEST_ARGS)
publish:
	@echo "Releases use GitHub Release Please (.github/workflows/release.yml)." >&2
	@exit 1

.PHONY: lockrefresh
lockrefresh:
	cd test && wippy update $(WIPPY_UPDATE_ARGS)
	cd test-key-errors && wippy update $(WIPPY_UPDATE_ARGS)
