#!/usr/bin/env python3
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Print the `--ns` arguments that make `wippy lint` check what a module's own tree declares.

A module job lints the namespaces of its source, its harness and its test suites, and not the dependency graph around them.
"""
import sys
from pathlib import Path

import yaml

SKIPPED = {'node_modules', '.wippy', '.git', 'ui'}


def declared_namespaces(module):
    found = set()
    for path in sorted(Path(module).rglob('*.yaml')):
        if SKIPPED & set(path.relative_to(module).parts):
            continue
        for document in yaml.safe_load_all(path.read_text()):
            if isinstance(document, dict) and 'entries' in document and isinstance(document.get('namespace'), str):
                found.add(document['namespace'])
    return sorted(found)


def main():
    print(' '.join(f'--ns {namespace}' for namespace in declared_namespaces(sys.argv[1])))


if __name__ == '__main__':
    main()
