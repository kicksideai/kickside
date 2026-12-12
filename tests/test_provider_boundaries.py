# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Catch new provider dependencies in core and platform production code."""
from collections import Counter
import json
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import unittest
from urllib.request import urlopen

import yaml


ROOT = Path(__file__).resolve().parents[1]
CATALOG = "https://raw.githubusercontent.com/kicksideai/providers/main/.github/modules.json"
MODULE = re.compile(r"(?<![\w./-])([\w-]+)[./]([\w-]+)(?![\w-])")
LUA_TOKEN = re.compile(r"--\[(=*)\[.*?\]\1\]|--[^\n]*|\[(=*)\[(.*?)\]\2\]|(\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*')", re.S)
WEB_TOKEN = re.compile(r"<!--.*?-->|/\*.*?\*/|//[^\n]*|(\"(?:\\.|[^\"\\])*\"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)", re.S)
PROVIDER_FIELD = re.compile(r"\b\w*provider(?:_id|Id|_name|Name)?\s*[:=]\s*$", re.I)
COMPARISON = re.compile(r"(?:===?|!==?|~=)\s*$")
REVERSE_COMPARISON = re.compile(r"^\s*(?:===?|!==?|~=)")
PROSE = {"title", "comment", "description", "readme", "definition"}


def normalize(value):
    return value.lower().replace("-", "_")


def packages(inventory):
    return {(item["organization"], normalize(item["module"])) for item in inventory["modules"].values()}


def references(path, source, registered):
    def qualified(value):
        for organization, module in MODULE.findall(value):
            if (organization, normalize(module)) in registered:
                yield f"{organization}/{normalize(module)}"

    def yaml_references(value, key=None):
        if isinstance(value, dict):
            for field, item in value.items():
                if field not in PROSE:
                    yield from qualified(str(field))
                    yield from yaml_references(item, field)
        elif isinstance(value, list):
            for item in value:
                yield from yaml_references(item, key)
        elif isinstance(value, str):
            yield from qualified(value)
            if key == "provider" and ("kickside", normalize(value)) in registered:
                yield f"provider {normalize(value)}"

    if path.suffix in {".yaml", ".yml"}:
        yield from yaml_references(yaml.safe_load(source))
        return

    lua = path.suffix == ".lua"
    lexer = LUA_TOKEN if lua else WEB_TOKEN
    for match in lexer.finditer(source):
        quoted = match.group(4 if lua else 1)
        value = quoted[1:-1] if quoted else match.group(3) if lua else None
        if value is None:
            continue
        yield from qualified(value)
        name = normalize(value)
        if ("kickside", name) in registered:
            left = source[max(0, match.start() - 120):match.start()]
            right = source[match.end():match.end() + 16]
            if PROVIDER_FIELD.search(left) or COMPARISON.search(left) or REVERSE_COMPARISON.match(right):
                yield f"provider {name}"


def production_source(filename):
    path = PurePosixPath(filename)
    if path.suffix not in {".lua", ".yaml", ".yml", ".ts", ".js", ".vue"}:
        return False
    if any(part in {"static", "tests", "fixtures"} or part == "test" or part.startswith("test-")
           for part in path.parts[:-1]):
        return False
    return (".test." not in path.name and ".spec." not in path.name
            and ("src" in path.parts or path.name == "wippy.yaml"))


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT, text=True)


def baseline_sources(base, filenames):
    requests = "".join(f"{base}:{name}\n" for name in filenames)
    data = subprocess.check_output(["git", "cat-file", "--batch"], input=requests.encode(), cwd=ROOT)
    cursor = 0
    for name in filenames:
        end = data.index(b"\n", cursor)
        header = data[cursor:end]
        cursor = end + 1
        if not header.endswith(b" missing"):
            size = int(header.split()[-1])
            yield name, data[cursor:cursor + size].decode("utf-8")
            cursor += size + 1


class ProviderBoundariesTest(unittest.TestCase):
    def test_detects_dependencies_bindings_imports_and_hardcoded_provider_logic(self):
        registered = packages({"modules": {"fixture": {"organization": "kickside", "module": "hubspot"}}})
        source = '''
entries:
  - kind: ns.dependency
    component: kickside/hubspot
  - kind: function.lua
    imports:
      reader: kickside.hubspot.client:reader
    binding: kickside.hubspot:connection
    meta:
      description: Works with HubSpot and kickside/hubspot.
'''
        self.assertEqual(list(references(PurePosixPath("core/src/_index.yaml"), source, registered)),
                         ["kickside/hubspot"] * 3)
        logic = '-- Example: provider == "HubSpot"\nif connection.provider == "HubSpot" then return true end'
        self.assertEqual(list(references(PurePosixPath("core/src/route.lua"), logic, registered)),
                         ["provider hubspot"])

    def test_core_and_platform_do_not_add_provider_references(self):
        inventory = os.environ.get("PROVIDERS_MODULES")
        if inventory:
            catalog = json.loads(Path(inventory).read_text())
        else:
            with urlopen(CATALOG, timeout=20) as response:
                catalog = json.load(response)
        registered = packages(catalog)
        self.assertTrue(registered, "Providers package inventory was empty")
        base = os.environ.get("PROVIDER_BOUNDARY_BASE")
        if not base or base == "0" * 40:
            base = git("merge-base", "origin/main", "HEAD").strip()
        filenames = sorted({
            name for name in git("ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", "core", "platform").split("\0")
            if name and production_source(name) and (ROOT / name).is_file()
        })
        existing = Counter((name, ref) for name, source in baseline_sources(base, filenames)
                           for ref in references(PurePosixPath(name), source, registered))
        current = Counter((name, ref) for name in filenames
                          for ref in references(PurePosixPath(name), (ROOT / name).read_text(), registered))
        violations = [f"{path}: {ref} ({count} new)" for (path, ref), count in (current - existing).items()]
        self.assertFalse(violations, "Provider references must live in their owning modules:\n" + "\n".join(violations))
