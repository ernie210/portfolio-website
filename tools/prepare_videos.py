"""Create compact, browser-compatible JetRacer demos from local original clips.

Usage: python tools/prepare_videos.py --ffmpeg /path/to/ffmpeg
Requires FFmpeg with libx264; originals and tooling are not deployed.
"""
import argparse
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("--ffmpeg", default="ffmpeg")
args = parser.parse_args()
destination = ROOT / "site/assets/projects/cv-path"
destination.mkdir(parents=True, exist_ok=True)

for source, name in [
    ("20250626_144003.mp4", "jetracer-demo-1"),
    ("20250626_151233.mp4", "jetracer-demo-2"),
]:
    original = ROOT / "originals/cv-path" / source
    subprocess.run([
        args.ffmpeg, "-hide_banner", "-loglevel", "error", "-y",
        "-i", str(original), "-map", "0:v:0", "-an",
        "-vf", "scale=1280:1280:force_original_aspect_ratio=decrease:force_divisible_by=2,fps=30",
        "-c:v", "libx264", "-preset", "medium", "-crf", "27",
        "-maxrate", "2500k", "-bufsize", "5000k", "-pix_fmt", "yuv420p",
        "-map_metadata", "-1", "-movflags", "+faststart",
        str(destination / f"{name}.mp4"),
    ], check=True)
    subprocess.run([
        args.ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-ss", "3",
        "-i", str(destination / f"{name}.mp4"),
        "-frames:v", "1", "-c:v", "libwebp", "-quality", "85",
        str(destination / f"{name}.webp"),
    ], check=True)
    print(f"Prepared {name}: {(destination / f'{name}.mp4').stat().st_size:,} bytes", flush=True)
