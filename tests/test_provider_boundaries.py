# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Keep provider references out of core and platform modules."""
import collections
import hashlib
import json
import pathlib
import re
import subprocess
import unittest

ROOT = pathlib.Path(__file__).resolve().parents[1]
POLICY = json.loads((ROOT / ".github/provider-modules.json").read_text())
# Hyphens and underscores are alternative spellings in module IDs and namespaces.
MODULES = "|".join(re.escape(name).replace(r"\-", "[-_]") for name in POLICY["modules"])
NAMESPACE = re.compile(rf"(?<![\w-])kickside[./](?:{MODULES})(?![\w-])", re.IGNORECASE)
SENSITIVE = set(POLICY["case_sensitive_brands"])
BRANDS = {brand for names in POLICY["modules"].values() for brand in names}


def words(values, flags=0):
    choices = "|".join(map(re.escape, sorted(values, key=lambda word: (-len(word), word))))
    return re.compile(rf"(?<![A-Za-z0-9])(?:{choices})(?![A-Za-z0-9])", flags)


BRAND = words(BRANDS - SENSITIVE, re.IGNORECASE)
AMBIGUOUS_BRAND = words(SENSITIVE)
REPOSITORY_METADATA = re.compile(r"https://github\.com/(?=[\w.-]+/[\w.-]+)|\.github/|GitHub Release Please")


def provider_reference(line):
    # A link to a source repository does not integrate with the hosting service.
    return NAMESPACE.search(line) or BRAND.search(REPOSITORY_METADATA.sub("", line)) or AMBIGUOUS_BRAND.search(line)


def source_paths():
    paths = subprocess.check_output(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", "core", "platform"],
        cwd=ROOT,
    ).decode()
    for filename in sorted(set(paths.split("\0")) - {""}):
        path = pathlib.PurePosixPath(filename)
        if path.name != "CHANGELOG.md" and "static" not in path.parts and (ROOT / path).is_file():
            yield path


def references():
    for path in source_paths():
        raw = (ROOT / path).read_bytes()
        if b"\0" in raw:
            continue
        for number, line in enumerate(raw.decode("utf-8", errors="replace").splitlines(), 1):
            line = line.strip()
            # License wording and npm's funding metadata describe project infrastructure.
            if path.name == "LICENSE" and line.startswith("(a) resolving, installing and updating Modules"):
                continue
            if path.name == "package-lock.json" and (
                line == '"type": "github",'
                or line.startswith('"url": "https://tidelift.com/funding/github/')
            ):
                continue
            if match := provider_reference(line):
                yield path.as_posix(), number, line, match.group()


def line_hash(line):
    return hashlib.sha256(line.encode()).hexdigest()[:20]


class ProviderBoundariesTest(unittest.TestCase):
    def test_detects_namespaces_module_paths_and_brands(self):
        self.assertTrue(provider_reference("kickside.google.source:folder"))
        self.assertTrue(provider_reference("component: kickside/sso_github"))
        self.assertTrue(provider_reference("Deliver files to HubSpot"))
        self.assertFalse(provider_reference("kickside.core:delivery"))
        self.assertFalse(provider_reference("https://github.com/kicksideai/kickside/pull/1"))

    def test_core_and_platform_do_not_add_provider_references(self):
        descriptions = collections.Counter(
            (item["path"], item["text"]) for item in POLICY["description_examples"]
        )
        legacy = {
            path: collections.Counter(fingerprints)
            for path, fingerprints in POLICY["existing_references"].items()
        }
        violations = []
        for path, number, line, name in references():
            example = (path, line)
            fingerprint = line_hash(line)
            if descriptions[example]:
                descriptions[example] -= 1
            elif path in legacy and legacy[path][fingerprint]:
                legacy[path][fingerprint] -= 1
            else:
                violations.append(f"{path}:{number}: {name}")
        self.assertFalse(violations, "Provider references must live in their owning modules:\n" + "\n".join(violations))
