#!/usr/bin/env python3
# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

"""Check onboarding package roots, add-ons and provider choices against the anonymous public Hub."""

import json
from pathlib import Path
import re
import urllib.request

import yaml

APP_SOURCE = Path(__file__).resolve().parents[1] / "src"
HUB_MODULES = "https://hub.wippy.ai/api/v1/modules"
PROFILE_TYPE = "kickside.hub:onboarding_profile"
COMPONENT_ID = re.compile(r"[a-z0-9][a-z0-9._-]*/[a-z0-9][a-z0-9._-]*")


def packages():
    for path in sorted(APP_SOURCE.rglob("*.yaml")):
        document = yaml.safe_load(path.read_text(encoding="utf-8"))
        if not isinstance(document, dict):
            continue
        for entry in document.get("entries", []):
            # Also validate saved profile IDs that are no longer menu cards.
            name = entry["name"]
            if (entry.get("meta") or {}).get("type") == PROFILE_TYPE or name.startswith("onboarding_profile."):
                roots = list(entry.get("packages") or []) + list(entry.get("addons") or [])
                for group in entry.get("choose_one") or []:
                    roots.extend(group.get("options") or [])
                for package in roots:
                    yield name, package if isinstance(package, dict) else {"component": package}


def verify_package(component):
    if not isinstance(component, str) or not COMPONENT_ID.fullmatch(component):
        raise ValueError("Invalid package ID")
    with urllib.request.urlopen(f"{HUB_MODULES}/{component}", timeout=15) as response:
        module = json.load(response)
    if (f"{module.get('org_name')}/{module.get('name')}" != component
            or module.get("visibility") != "public"
            or module.get("status") != "published"
            or module.get("deprecated") is not False
            or not module.get("latest_version")):
        raise ValueError("Expected a public, published, non-deprecated release")
    return {requirement["name"] for requirement in module.get("requirements", [])}


def main():
    checked = {}
    failures = []
    for profile, package in packages():
        component = package["component"]
        try:
            if component not in checked:
                checked[component] = verify_package(component)
            unknown = {param["name"] for param in package.get("parameters", [])} - checked[component]
            if unknown:
                raise ValueError(f"Undeclared requirements: {', '.join(sorted(unknown))}")
        except (OSError, ValueError) as error:
            failures.append(f"{profile} / {component}: {error}")
    if failures:
        raise SystemExit("\n".join(failures))
    if not checked:
        raise SystemExit("No onboarding package roots found")
    print(f"Verified {len(checked)} public onboarding package roots")


if __name__ == "__main__":
    main()
