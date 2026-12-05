"""Prepare website copies; keep original photographs and posters untouched.

Run with a Python environment containing Pillow. This is an optional maintenance
tool, not a required build step: site/ contains the complete deployable website.
"""
from pathlib import Path
from shutil import copyfile
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
ORIGINALS = ROOT / "originals"
DEST = ROOT / "site/assets/projects"


def web_image(source, target, width=1600, crop=None):
    with Image.open(ORIGINALS / source) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        if crop:
            image = image.crop(crop)
        image.thumbnail((width, width * 2))
        path = DEST / target
        path.parent.mkdir(parents=True, exist_ok=True)
        image.save(path, "WEBP", quality=88, method=6)


web_image("llnl/lattice_panel_verified.png", "llnl/lattice.webp")
web_image("llnl/lattice_panel_verified.png", "llnl/lattice-hero.webp", crop=(65, 220, 1270, 1250))
web_image("llnl/Agentic Atoms DSC Poster.png", "llnl/poster.webp", 1920)
web_image("llnl/IMG_1675.jpeg", "llnl/team.webp")
web_image("llnl/IMG_1632.jpeg", "llnl/workspace.webp")
web_image("cv-path/CVpath poster.jpg", "cv-path/presentation.webp", 1200)
web_image("sure/1.png", "sure/poster-overview.webp", 2400)
web_image("sure/3.png", "sure/poster-sparsity.webp", 2400)
# Extract an existing chart, including its axes and legend. Do not redraw data.
web_image("sure/1.png", "sure/benchmark.webp", 1600, crop=(3020, 900, 4550, 1990))
copyfile(ORIGINALS / "llnl/Agentic Atoms DSC Poster.pdf", DEST / "llnl/poster.pdf")
print("Prepared project images and LLNL poster in site/assets/projects/.")

portrait_source = ORIGINALS / "profile/Portraits_08.jpg"
if portrait_source.exists():
    with Image.open(portrait_source) as image:
        portrait = ImageOps.exif_transpose(image).convert("RGB")
        portrait.thumbnail((960, 1440))
        portrait_path = ROOT / "site/assets/images/profile/portrait.webp"
        portrait_path.parent.mkdir(parents=True, exist_ok=True)
        portrait.save(portrait_path, "WEBP", quality=86, method=6)
    print("Prepared profile portrait.")
