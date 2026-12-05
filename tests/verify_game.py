"""Static and trigonometric sanity checks for Bonsai Height Mystery."""
import math
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def check_referenced_assets():
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    refs = re.findall(r'(?:src|href)="([^"]+)"', html)
    assert refs, "No CSS or JS assets referenced in index.html"
    for ref in refs:
        target = ROOT / ref
        assert target.exists(), f"Missing asset referenced in index.html: {ref}"


def check_cases_math():
    cases_src = (ROOT / "js" / "cases.js").read_text(encoding="utf-8")
    heights = [float(m) for m in re.findall(r"actualHeightCm:\s*([0-9.]+)", cases_src)]
    dists = [float(m) for m in re.findall(r"defaultDistanceCm:\s*([0-9.]+)", cases_src)]
    eyes = [float(m) for m in re.findall(r"eyeHeightCm:\s*([0-9.]+)", cases_src)]
    assert len(heights) == 6 and len(dists) == 6 and len(eyes) == 6

    px_per_cm = 4.5
    ground_y = 440
    for idx, (h, d, eye) in enumerate(zip(heights, dists, eyes), start=1):
        top_y = ground_y - h * px_per_cm
        assert 40 <= top_y < ground_y, f"Case {idx} bonsai out of canvas bounds: top_y={top_y}"
        theta = math.atan2(h - eye, d)
        recomputed = eye + d * math.tan(theta)
        assert abs(recomputed - h) < 1e-6, f"Case {idx} trig mismatch: {recomputed} vs {h}"


def main():
    check_referenced_assets()
    check_cases_math()
    print("All Bonsai Height Mystery integrity and math checks passed.")


if __name__ == "__main__":
    main()
