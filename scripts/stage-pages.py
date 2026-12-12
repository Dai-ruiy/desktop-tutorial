"""Build GitHub Pages from explicitly reviewed public files only."""
from pathlib import Path
import shutil
import sys
ROOT = Path(__file__).resolve().parents[1]
FILES = """
index.html mobile-holdings.html h/index.html
assets-ui/ui.css assets-ui/ui.js
monitor/index.html monitor/review.html monitor/research-summary.js
monitor/hub.enc monitor/strategies.enc monitor/closes.json monitor/confirmed.json monitor/outlook.json
us/index.html us/holdings/index.html us/industry-data.json us/portfolio.enc
925ad6f2bd04abfbba21b0bc5489d9cb.txt
""".split()
def stage(out):
    out.mkdir(parents=True, exist_ok=False)
    for name in FILES:
        src = ROOT / name
        if src.resolve() != src or not src.is_file():
            raise ValueError(f"Missing or linked public file: {name}")
        dest = out / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dest)
    assert {p.relative_to(out).as_posix() for p in out.rglob('*') if p.is_file()} == set(FILES)
if __name__ == '__main__':
    stage(Path(sys.argv[1]))
