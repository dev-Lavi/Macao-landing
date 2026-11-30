"""Generate the MacaoAI landing-page SVG asset set from the documented palette.

The owl logo is converted from the Android vector drawable
(../MacaoAI/app/src/main/res/drawable/owl_logo.xml) so the website mark is the
exact same artwork as the app icon.

Run: python scripts/generate-assets.py
"""

from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "assets"
OUT.mkdir(parents=True, exist_ok=True)

ANDROID_NS = "{http://schemas.android.com/apk/res/android}"
OWL_XML = ROOT.parent / "MacaoAI" / "app" / "src" / "main" / "res" / "drawable" / "owl_logo.xml"

BROWN = "#5C3D2E"
BROWN_60 = "#9D887B"
ORANGE = "#E8572A"
GOLD = "#FFBF00"
SKY = "#2E86DE"
PURPLE = "#9B59B6"
CREAM = "#F1E1BE"


def write(name: str, body: str) -> None:
    (OUT / name).write_text(body.strip() + "\n", encoding="utf-8")


def svg(viewbox: str, body: str, width: int | None = None, height: int | None = None) -> str:
    size = ""
    if width and height:
        size = f' width="{width}" height="{height}"'
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}"{size} '
        f'role="img" aria-hidden="true" focusable="false">\n{body}\n</svg>'
    )


def convert_owl_logo() -> None:
    tree = ET.parse(OWL_XML)
    root = tree.getroot()
    vw = root.get(ANDROID_NS + "viewportWidth", "236")
    vh = root.get(ANDROID_NS + "viewportHeight", "196")
    paths = []
    for path in root.findall("path"):
        d = path.get(ANDROID_NS + "pathData", "")
        fill = path.get(ANDROID_NS + "fillColor", BROWN)
        if not d:
            continue
        paths.append(f'  <path d="{d}" fill="{fill}" />')
    body = "\n".join(paths)
    write(
        "logo-owl.svg",
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {vw} {vh}" '
        f'role="img" aria-label="Macao the owl, the MacaoAI mascot">\n{body}\n</svg>',
    )


def icon(name: str, body: str) -> None:
    write(name, svg("0 0 24 24", body, 24, 24))


def build_icons() -> None:
    common = 'fill="none" stroke="%s" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"' % BROWN

    icon(
        "icon-mic.svg",
        f'  <g {common}>\n'
        f'    <rect x="9" y="2.6" width="6" height="10.4" rx="3" stroke="{ORANGE}" />\n'
        f'    <path d="M5.6 11.2a6.4 6.4 0 0 0 12.8 0" />\n'
        f'    <path d="M12 17.6v3.2M8.6 20.8h6.8" />\n'
        f'  </g>',
    )
    icon(
        "icon-globe.svg",
        f'  <g {common}>\n'
        f'    <circle cx="12" cy="12" r="9" />\n'
        f'    <path d="M3 12h18" />\n'
        f'    <path d="M12 3c2.5 2.7 3.8 5.7 3.8 9S14.5 18.3 12 21c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />\n'
        f'    <circle cx="16.4" cy="8" r="1.3" fill="{GOLD}" stroke="none" />\n'
        f'  </g>',
    )
    icon(
        "icon-map.svg",
        f'  <g {common}>\n'
        f'    <path d="M4 18.4c3.4-.6 3.2-5.2 6.2-5.2 2.9 0 2.6 3.6 5.2 3.6 1.7 0 2.4-1.4 4.4-2" stroke-dasharray="2.6 3.2" />\n'
        f'    <circle cx="4" cy="18.4" r="1.9" fill="{CREAM}" />\n'
        f'    <path d="M18.6 3.4c2.1 0 3.5 1.5 3.5 3.4 0 2.5-3.5 5.4-3.5 5.4s-3.5-2.9-3.5-5.4c0-1.9 1.4-3.4 3.5-3.4Z" fill="{ORANGE}" stroke="{ORANGE}" />\n'
        f'    <circle cx="18.6" cy="6.8" r="1.2" fill="#FFF7EC" stroke="none" />\n'
        f'  </g>',
    )
    icon(
        "icon-trophy.svg",
        f'  <g {common}>\n'
        f'    <path d="M8 3.5h8v5.2a4 4 0 0 1-8 0V3.5Z" fill="{GOLD}" stroke="{BROWN}" />\n'
        f'    <path d="M8 4.8H5.2v1.6A3.2 3.2 0 0 0 8.3 9.6M16 4.8h2.8v1.6a3.2 3.2 0 0 1-3.1 3.2" />\n'
        f'    <path d="M12 12.8v3.6M8.4 20.4h7.2l-.8-3.4H9.2l-.8 3.4Z" />\n'
        f'  </g>',
    )
    icon(
        "icon-fire.svg",
        f'  <g {common}>\n'
        f'    <path d="M12.6 2.6c.6 3.1-1.7 4.2-2.9 6.1-1.3 2-1 3.2-.2 4 .5-1.3 1.4-2 2.6-2.9 1.4 1.2 2.1 2.7 1.8 4.5-.1.7-.4 1.3-.8 1.8 2.4-.8 4-2.9 4-5.5 0-3.4-2.6-6.2-4.5-8Z" fill="{ORANGE}" stroke="{ORANGE}" />\n'
        f'    <path d="M8.1 8.1C5.4 10.2 4 12.3 4 14.7A7.6 7.6 0 0 0 12 22a7.6 7.6 0 0 0 7.6-7.4c0-1.5-.4-2.9-1.2-4.2" stroke="{BROWN_60}" />\n'
        f'    <path d="M12 18.4c1.7 0 2.9-1.2 2.9-2.8 0-1.5-1.2-2.6-2.9-4-1.7 1.4-2.9 2.5-2.9 4 0 1.6 1.2 2.8 2.9 2.8Z" fill="{GOLD}" stroke="{BROWN}" />\n'
        f'  </g>',
    )
    icon(
        "icon-chart.svg",
        f'  <g {common}>\n'
        f'    <path d="M3.6 20.4h16.8" />\n'
        f'    <rect x="4.8" y="12.6" width="3.6" height="5.2" rx="1.2" fill="{CREAM}" />\n'
        f'    <rect x="10.2" y="8.6" width="3.6" height="9.2" rx="1.2" fill="{ORANGE}" stroke="{ORANGE}" />\n'
        f'    <rect x="15.6" y="4.4" width="3.6" height="13.4" rx="1.2" fill="{GOLD}" stroke="{BROWN}" />\n'
        f'  </g>',
    )
    icon(
        "icon-sparkle.svg",
        f'  <g {common}>\n'
        f'    <path d="M11 2.8c.5 3.4 1.9 4.8 5.3 5.3-3.4.5-4.8 1.9-5.3 5.3-.5-3.4-1.9-4.8-5.3-5.3 3.4-.5 4.8-1.9 5.3-5.3Z" fill="{GOLD}" stroke="{GOLD}" />\n'
        f'    <path d="M17.6 13.4c.3 2 1.1 2.8 3.1 3.1-2 .3-2.8 1.1-3.1 3.1-.3-2-1.1-2.8-3.1-3.1 2-.3 2.8-1.1 3.1-3.1Z" fill="{ORANGE}" stroke="{ORANGE}" />\n'
        f'    <circle cx="5.4" cy="17.2" r="1.8" fill="{CREAM}" />\n'
        f'  </g>',
    )
    icon(
        "icon-check.svg",
        f'  <g {common}><circle cx="12" cy="12" r="8.6" fill="{CREAM}" stroke="none" />'
        f'<path d="m7.8 12.3 2.8 2.8 5.6-5.9" stroke-width="2" /></g>',
    )
    icon(
        "icon-arrow-right.svg",
        f'  <g {common}><path d="M4 12h15" /><path d="m13.2 6.2 5.8 5.8-5.8 5.8" /></g>',
    )
    icon(
        "icon-plane.svg",
        f'  <g {common}>\n'
        f'    <path d="M2.8 13.2 20.6 5.4c.9-.4 1.7.4 1.3 1.3l-4.2 9.4c-.3.7-1.2.9-1.8.4l-3.4-2.9-2.6 2.3c-.4.4-1.1.2-1.1-.4v-3.1l6.9-4.4-8.6 4.2-4.2-.9Z" fill="{CREAM}" />\n'
        f'    <path d="M2.8 13.2 20.6 5.4c.9-.4 1.7.4 1.3 1.3l-4.2 9.4c-.3.7-1.2.9-1.8.4l-3.4-2.9-2.6 2.3c-.4.4-1.1.2-1.1-.4v-3.1l6.9-4.4-8.6 4.2-4.2-.9Z" stroke="{ORANGE}" stroke-width="1.4" />\n'
        f'    <circle cx="11.6" cy="9.6" r=".9" fill="{ORANGE}" stroke="none" />\n'
        f'  </g>',
    )
    icon(
        "icon-key.svg",
        f'  <g {common}>\n'
        f'    <circle cx="7.6" cy="7.6" r="4" fill="{GOLD}" stroke="{BROWN}" />\n'
        f'    <circle cx="7.6" cy="7.6" r="1.5" fill="#FFF7EC" stroke="none" />\n'
        f'    <path d="m10.6 10.6 8.4 8.4M15.2 15.2l2-2M17.6 17.6l2-2" />\n'
        f'  </g>',
    )
    icon(
        "icon-pharmacy.svg",
        f'  <g {common}>\n'
        f'    <rect x="3.4" y="4" width="13.2" height="16.4" rx="3" fill="{CREAM}" />\n'
        f'    <path d="M10 8.4v7.6M6.2 12.2h7.6" stroke="{ORANGE}" stroke-width="2" />\n'
        f'    <path d="M17.6 9.6h3v8.2a2.6 2.6 0 0 1-2.6 2.6h-.4V9.6Z" fill="{GOLD}" />\n'
        f'    <path d="M19 14.6h1.6" />\n'
        f'  </g>',
    )


def build_decorations() -> None:
    write(
        "deco-blob.svg",
        svg(
            "0 0 520 520",
            '  <path fill="#5C3D2E" fill-opacity=".07" d="M258 12c96 0 214 44 240 136 25 90-52 161-111 225-62 68-141 131-228 106C68 454 14 366 22 276 30 184 82 100 156 55 188 35 222 12 258 12Z" />',
        ),
    )
    write(
        "deco-rings.svg",
        svg(
            "0 0 420 420",
            '  <g fill="none" stroke="#5C3D2E" stroke-opacity=".12">\n'
            '    <circle cx="210" cy="210" r="70" stroke-width="1.5" />\n'
            '    <circle cx="210" cy="210" r="130" stroke-width="1.5" />\n'
            '    <circle cx="210" cy="210" r="195" stroke-width="1.5" />\n'
            "  </g>",
        ),
    )
    write(
        "deco-squiggle.svg",
        svg(
            "0 0 220 24",
            '  <path d="M4 17C25 4 43 4 60 14s35 10 52 0 35-10 52 0 35 10 52 0" fill="none" stroke="#E8572A" stroke-width="5" stroke-linecap="round" />',
        ),
    )
    write(
        "deco-stars.svg",
        svg(
            "0 0 220 160",
            '  <g fill="#FFBF00">\n'
            '    <path d="M54 14c3.4 11.7 6.9 15.2 18.6 18.6C61 36 57.4 39.4 54 51c-3.4-11.6-6.9-15-18.6-18.4C47.1 29.2 50.6 25.7 54 14Z" />\n'
            '    <path d="M158 54c2.4 8.4 5 11 13.4 13.4-8.4 2.4-11 5-13.4 13.4-2.4-8.4-5-11-13.4-13.4 8.4-2.4 11-5 13.4-13.4Z" fill="#E8572A" />\n'
            '    <path d="M78 106c1.8 6.2 3.7 8.1 9.9 9.9-6.2 1.8-8.1 3.7-9.9 9.9-1.8-6.2-3.7-8.1-9.9-9.9 6.2-1.8 8.1-3.7 9.9-9.9Z" />\n'
            "  </g>",
        ),
    )
    write(
        "deco-grid.svg",
        svg(
            "0 0 120 120",
            '  <defs><pattern id="d" width="24" height="24" patternUnits="userSpaceOnUse">'
            '<circle cx="2" cy="2" r="1.6" fill="#5C3D2E" fill-opacity=".16" /></pattern></defs>'
            '<rect width="120" height="120" fill="url(#d)" />',
        ),
    )
    write(
        "deco-wave.svg",
        svg(
            "0 0 1440 120",
            '  <path fill="#F5F0E8" d="M0 48c140 0 219 46 373 46 154 0 214-58 371-58 157 0 232 62 383 62 118 0 208-32 313-46v68H0V48Z" />',
        ),
    )
    write(
        "deco-dots-arc.svg",
        svg(
            "0 0 240 120",
            '  <g fill="#9D887B" fill-opacity=".55">\n'
            + "".join(
                f'    <circle cx="{8 + (i % 12) * 20}" cy="{14 + (i // 12) * 22}" r="2" />\n'
                for i in range(60)
            )
            + "  </g>",
        ),
    )


if __name__ == "__main__":
    convert_owl_logo()
    build_icons()
    build_decorations()
    print("Wrote", len(list(OUT.glob("*.svg"))), "SVG assets to", OUT)
