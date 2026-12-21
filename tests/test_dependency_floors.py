# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""A module that uses an entry of another module declares at least the version that brought the entry.

An installation keeps the version of a dependency it has until a declaration asks for more, so an update to a module
with a missing floor is refused there.
"""
from pathlib import Path
import re
import unittest

import yaml


ROOT = Path(__file__).resolve().parents[1]
SOURCES = [*ROOT.glob("core/*/src"), *ROOT.glob("platform/*/src")]

# Entry of another repository's module: the module and the first version whose entry does what the callers rely on.
FLOORS = {
    # Without a deadline the wait lasts as long as the migrations do.
    "wippy.migration:await": ("wippy/migration", (0, 3, 29)),
    "wippy.migration:await_caller": ("wippy/migration", (0, 3, 29)),
}


def entries(source):
    for index in sorted(source.rglob("_index.yaml")):
        yield from (yaml.safe_load(index.read_text()) or {}).get("entries") or []


def floor(version):
    match = re.fullmatch(r">=\s*v?(\d+)\.(\d+)\.(\d+)", str(version or "").strip())
    return tuple(map(int, match.groups())) if match else (0, 0, 0)


class DependencyFloorTest(unittest.TestCase):
    def test_modules_declare_the_version_of_the_entries_they_use(self):
        used = 0
        for source in SOURCES:
            declared, needed = {}, {}
            for entry in entries(source):
                if entry.get("kind") == "ns.dependency":
                    declared[entry.get("component")] = floor(entry.get("version"))
                text = yaml.safe_dump(entry)
                for reference, (component, version) in FLOORS.items():
                    if re.search(re.escape(reference) + r"(?![\w.-])", text):
                        needed[component] = max(needed.get(component, version), version)
            for component, version in needed.items():
                used += 1
                with self.subTest(module=str(source.parent.relative_to(ROOT)), component=component):
                    self.assertGreaterEqual(declared.get(component, (0, 0, 0)), version)
        self.assertGreater(used, 0)


if __name__ == "__main__":
    unittest.main()
