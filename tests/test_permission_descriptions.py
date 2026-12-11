# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

from pathlib import Path
import subprocess
import unittest

import yaml


ROOT = Path(__file__).resolve().parents[1]
ASSIGNABLE_INTENTS = {"module_access", "module_management", "tool_access"}


class PermissionDescriptionTest(unittest.TestCase):
    def test_assignable_permissions_have_descriptions(self):
        paths = subprocess.check_output(
            ["git", "ls-files", "-z", "core/**/*.yaml", "core/**/*.yml",
             "platform/**/*.yaml", "platform/**/*.yml"],
            cwd=ROOT,
        ).decode().split("\0")
        missing = []
        checked = 0
        for name in filter(None, paths):
            contents = (ROOT / name).read_text()
            if "security.policy" not in contents:
                continue
            for document in yaml.safe_load_all(contents):
                if not isinstance(document, dict):
                    continue
                for entry in document.get("entries", []):
                    if entry.get("kind") != "security.policy":
                        continue
                    meta = entry.get("meta") or {}
                    policy_id = f"{document.get('namespace', '')}:{entry['name']}"
                    title = meta.get("title")
                    # Mirrors scope_catalog.is_assignable for source declarations.
                    if (meta.get("intent") not in ASSIGNABLE_INTENTS
                            or meta.get("assignable") is False
                            or any(meta.get(key) is True for key in ("private", "internal", "service_only"))
                            or not isinstance(title, str) or not title.strip() or title == policy_id):
                        continue
                    checked += 1
                    if not any(isinstance(meta.get(key), str) and meta[key].strip()
                               for key in ("comment", "description")):
                        missing.append(f"{name}: {policy_id}")
        self.assertGreater(checked, 0, "No assignable permissions were found")
        self.assertFalse(missing, "Missing permission descriptions:\n" + "\n".join(missing))
