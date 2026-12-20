# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""The chat's SVG allowlist names attributes the way the Host sanitizer compares them."""
from pathlib import Path
import json
import unittest

import yaml

ROOT = Path(__file__).resolve().parents[1]
DEPS = ROOT / 'app/src/app/deps/_index.yaml'

# SVG attributes whose names carry capitals. The Host sanitizer keeps attribute case
# (lowerCaseAttributeNames: false), so an allowlist entry matches only this spelling.
SVG_CAMEL_CASE = {
    'viewBox', 'preserveAspectRatio', 'gradientTransform', 'gradientUnits', 'patternUnits',
    'patternTransform', 'textLength', 'lengthAdjust', 'markerWidth', 'markerHeight', 'refX', 'refY',
    'startOffset', 'pathLength', 'clipPathUnits', 'maskUnits', 'stdDeviation',
}


def allowlist():
    entries = yaml.safe_load(DEPS.read_text())['entries']
    facade = next(entry for entry in entries if entry.get('component') == 'wippy/facade')
    value = next(p['value'] for p in facade['parameters'] if p['name'] == 'allow_additional_tags')
    return json.loads(value)


class ChatSvgAllowlistTests(unittest.TestCase):
    def test_svg_attributes_keep_their_svg_spelling(self):
        lowered = {name.lower(): name for name in SVG_CAMEL_CASE}
        for tag, attributes in allowlist().items():
            for attribute in attributes:
                if attribute in lowered:
                    self.fail(f'{tag}: "{attribute}" never matches; the SVG attribute is "{lowered[attribute]}"')

    def test_svg_keeps_its_view_box(self):
        self.assertIn('viewBox', allowlist()['svg'])


if __name__ == '__main__':
    unittest.main()
