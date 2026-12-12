"""Verify checked-in JS/CSS against the reviewed build, without loading any private data."""
import base64
import hashlib
import json
from pathlib import Path
import re
import runpy
import sys

ROOT = Path(__file__).resolve().parents[1]
LOCK = ROOT / 'scripts/ui-build.json'
stage = runpy.run_path(str(ROOT/'scripts/stage-pages.py'))
sources = ['package.json','package-lock.json','tsconfig.json','vite.config.ts']
sources += sorted(p.relative_to(ROOT).as_posix() for p in (ROOT/'src').rglob('*')
                  if p.is_file() and p.suffix in {'.ts','.tsx','.html','.css'})
assets = sorted(f for f in stage['FILES'] if f.startswith('assets-ui/'))

def fingerprint(names):
    h=hashlib.sha256()
    for f in names:
        h.update(f.encode() + b'\0')
        h.update(hashlib.sha256((ROOT/f).read_bytes()).digest())
    return h.hexdigest()

value = {'source':fingerprint(sources), 'build':fingerprint(assets)}
if sys.argv[1:] == ['--record']:
    LOCK.write_text(json.dumps(value,indent=2)+'\n')
    print('Recorded UI build fingerprint')
    sys.exit(0)
if json.loads(LOCK.read_text()) != value:
    raise ValueError('Stale UI build. Check, rebuild, and test before publishing.')
stage['validate']()
versions=set()
for page in ['index.html','pair/index.html','h/index.html','mobile-holdings.html','monitor/index.html','us/index.html','us/holdings/index.html']:
    doc=(ROOT/page).read_text()
    for ext in ['js','css']:
        hits=re.findall(r'assets-ui/ui\.'+ext+r'\?v=([\w-]+)',doc)
        if len(hits)!=1:
            raise ValueError('Missing or duplicated UI entry on '+page)
        versions.update(hits)
    if page in ['h/index.html','mobile-holdings.html']:
        scripts=[s for s in re.findall(r'<script(?:\s[^>]*)?>([\s\S]*?)</script>',doc) if 'window.renderHoldings =' in s]
        if len(scripts)!=1 or 'sha256-'+base64.b64encode(hashlib.sha256(scripts[0].encode()).digest()).decode() not in doc:
            raise ValueError('Unexpected embedded script on '+page)
if len(versions)!=1:
    raise ValueError('Inconsistent UI entry versions')
print('UI and snapshot checks passed')
