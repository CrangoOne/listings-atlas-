"""Compress D:\\ boxing photos into web thumbs + full-size JPEGs."""
from __future__ import annotations

import json
import re
import unicodedata
from datetime import datetime
from pathlib import Path

from PIL import Image, ImageOps

SRC = Path(r"D:\\")
ROOT = Path(__file__).resolve().parents[1]
THUMB_DIR = ROOT / "assets" / "galerie" / "thumbs"
FULL_DIR = ROOT / "assets" / "galerie" / "full"
MANIFEST = Path(__file__).resolve().parent / "photos.json"

EXTS = {".jpg", ".jpeg", ".png", ".bmp", ".JPG", ".JPEG", ".PNG", ".BMP"}
THUMB_EDGE = 720
FULL_EDGE = 1600


def slugify(stem: str) -> str:
    nfkd = unicodedata.normalize("NFKD", stem)
    ascii_stem = nfkd.encode("ascii", "ignore").decode("ascii")
    slug = re.sub(r"[^a-zA-Z0-9]+", "-", ascii_stem).strip("-").lower()
    return slug or "foto"


def caption(stem: str) -> str:
    lower = stem.lower()
    if lower.startswith("l shooting"):
        return "Shooting Wien"
    if lower.startswith("levente 19"):
        return "Studio 2019"
    if stem.startswith("FB_IMG"):
        return "Schnappschuss"
    if stem.startswith("IMG-"):
        return "Training"
    if "Traininglager" in stem or "Trainingslager" in stem:
        if "O" in stem[stem.find("O") :]:
            return "Trainingslager Oberösterreich"
        return "Trainingslager"

    m = re.match(r"^(\d{4})[_\s-]+(.+)$", stem)
    rest = m.group(2) if m else stem
    rest = rest.replace("_", " ").replace("-", " ")
    rest = re.sub(r"\s+", " ", rest).strip()
    rest = rest.replace("PRO ", "PRO-")
    return rest or stem


def year_of(stem: str, path: Path) -> int:
    m = re.match(r"^(\d{4})", stem)
    if m:
        return int(m.group(1))
    m = re.match(r"^IMG-(\d{4})", stem)
    if m:
        return int(m.group(1))
    lower = stem.lower()
    if lower.startswith("levente 19") or lower.startswith("l shooting"):
        return 2019
    if stem.startswith("FB_IMG_151"):
        return 2017
    if stem.startswith("FB_IMG_167") or stem.startswith("FB_IMG_169"):
        return 2023
    return datetime.fromtimestamp(path.stat().st_mtime).year


def fit(img: Image.Image, edge: int) -> Image.Image:
    img = ImageOps.exif_transpose(img)
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")
    elif img.mode != "RGB":
        img = img.convert("RGB")
    w, h = img.size
    long_edge = max(w, h)
    if long_edge > edge:
        scale = edge / long_edge
        img = img.resize((max(1, int(w * scale)), max(1, int(h * scale))), Image.Resampling.LANCZOS)
    return img


def save_jpeg(img: Image.Image, dest: Path, quality: int) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, "JPEG", quality=quality, optimize=True, progressive=True)


def main() -> None:
    files = sorted(
        [p for p in SRC.iterdir() if p.is_file() and p.suffix in EXTS],
        key=lambda p: p.name.lower(),
    )
    used: dict[str, int] = {}
    photos: list[dict] = []

    for path in files:
        stem = path.stem
        slug = slugify(stem)
        n = used.get(slug, 0)
        used[slug] = n + 1
        if n:
            slug = f"{slug}-{n + 1}"

        year = year_of(stem, path)
        print(f"bake {path.name} -> {slug}")
        with Image.open(path) as raw:
            full = fit(raw, FULL_EDGE)
            thumb = fit(full, THUMB_EDGE)
            save_jpeg(full, FULL_DIR / f"{slug}.jpg", 84)
            save_jpeg(thumb, THUMB_DIR / f"{slug}.jpg", 80)
            w, h = full.size

        photos.append(
            {
                "id": slug,
                "year": year,
                "caption": caption(stem),
                "thumb": f"../assets/galerie/thumbs/{slug}.jpg",
                "full": f"../assets/galerie/full/{slug}.jpg",
                "w": w,
                "h": h,
            }
        )

    photos.sort(key=lambda p: (p["year"], p["caption"], p["id"]))
    MANIFEST.write_text(json.dumps(photos, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {len(photos)} photos -> {MANIFEST}")


if __name__ == "__main__":
    main()
