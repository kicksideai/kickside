# SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
"""Text takes a severity's ink (--p-<severity>-700), never one of its fill steps.

The ink reads at 4.5:1 in both schemes on the page, on the surface ladder and on the severity's own wash
(kx-tokens.css; measured by facadeDarkInk.test.ts). The 400, 500 and 600 steps are fills: as text they fall
below it in one scheme or the other. A graphic needs 3:1 and may take a fill step: a rule whose last selector
part is an svg or a class ending in "-ico" or "-icon".
"""
from pathlib import Path
import re
import subprocess
import unittest


ROOT = Path(__file__).resolve().parents[1]
SOURCES = (
    ":(glob)platform/*/ui/src/**", "platform/ui-kit/package", "app/frontend/applications/main/src",
    "app/facade-src", "app/templates/plugin/ui/src", "app/src/app/login",
)
STYLED = {".css", ".vue", ".html", ".jet"}
COMMENT = re.compile(r"/\*.*?\*/|<!--.*?-->", re.S)
FILL = r"--p-(?:danger|success|warn|info|help)(?:-(?:400|500|600|color|hover-color|active-color))?"
INK = re.compile(r"(?<![\w-])color\s*:\s*var\(\s*(--[\w-]+)\s*[,)]")
MIX = re.compile(r"(?<![\w-])color\s*:\s*color-mix\([^;{}]*?(" + FILL + r")\)[^;{}]*?var\(--p-text-color\)")
ALIAS = re.compile(r"(?<![\w-])(--(?!p-)[\w-]+)\s*:\s*var\(\s*" + FILL + r"\s*[,)]")
GRAPHIC = re.compile(r"(?:^|[\s>+~])svg$|\.[\w-]*-(?:ico|icon)(?:\.[\w-]+)*$")


def selector_of(source, at):
    """The selectors of the rule around a declaration, or an empty list for an inline style."""
    opened = source.rfind("{", 0, at)
    if source.rfind('style="', 0, at) > opened:
        return []
    start = max(source.rfind(mark, 0, opened) for mark in "{};")
    return [part.strip() for part in source[start + 1:opened].rsplit(">\n", 1)[-1].split(",")]


def aliases_of_fills(source):
    """A module's own names for a fill step; text that reads one is coloured with the fill."""
    return set(ALIAS.findall(COMMENT.sub("", source)))


def fills_as_text(source, aliases=frozenset()):
    source = COMMENT.sub(lambda match: re.sub(r"[^\n]", " ", match[0]), source).replace("<style", "}style")
    for match in sorted([*INK.finditer(source), *MIX.finditer(source)], key=lambda found: found.start()):
        if match[1] not in aliases and not re.fullmatch(FILL, match[1]):
            continue
        selectors = selector_of(source, match.start())
        if selectors and all(GRAPHIC.search(selector) for selector in selectors):
            continue
        yield source.count("\n", 0, match.start()) + 1, match[1]


class TextInkTest(unittest.TestCase):
    def test_no_fill_step_colours_text(self):
        listed = subprocess.run(["git", "ls-files", "--", *SOURCES], cwd=ROOT, check=True, capture_output=True, text=True)
        modules = {}
        for name in listed.stdout.splitlines():
            path = ROOT / name
            if path.suffix in STYLED and path.is_file():
                modules.setdefault(tuple(Path(name).parts[:2]), []).append((name, path.read_text(encoding="utf-8")))
        found = []
        for files in modules.values():
            aliases = set().union(*(aliases_of_fills(source) for _, source in files))
            found += [f"{name}:{line} colours text with {token}" for name, source in files for line, token in fills_as_text(source, aliases)]
        self.assertEqual([], found, "use --p-<severity>-700 for text:\n" + "\n".join(found))

    def test_the_check_names_a_fill_and_passes_an_ink_or_a_graphic(self):
        for text in (".err { color: var(--p-danger-600, var(--p-danger-500)); }", ".a svg, .a strong { color: var(--p-warn-500) }",
                     '<p class="x" style="color: var(--p-danger-500)">', ".ok:hover { color: var(--p-success-hover-color); }",
                     ".ok { color: var(--p-success); }",
                     ".ok { color: color-mix(in srgb, var(--p-success-500) 50%, var(--p-text-color)); }"):
            self.assertEqual(1, len(list(fills_as_text(text))), text)
        for text in (".err { color: var(--p-danger-700); }", ".a > svg { color: var(--p-warn-500); }", ".km-ico.error { color: var(--p-danger-500); }",
                     ".b { background-color: var(--p-danger-500); border-color: var(--p-danger-600); }",
                     ".b { color: var(--p-danger-contrast-color); }", "/* color: var(--p-danger-500) */"):
            self.assertEqual([], list(fills_as_text(text)), text)

    def test_the_check_sees_a_fill_behind_a_module_alias(self):
        source = ":host { --rd: var(--p-danger-600, var(--p-danger-500)); --ink: var(--p-danger-700); } .a { color: var(--rd); } .b { color: var(--ink); }"
        self.assertEqual({"--rd"}, aliases_of_fills(source))
        self.assertEqual([(1, "--rd")], list(fills_as_text(source, aliases_of_fills(source))))


if __name__ == "__main__":
    unittest.main()
