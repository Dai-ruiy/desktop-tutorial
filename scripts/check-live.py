"""Verify static public Pages responses, without tokens, decryption or private paths."""
import concurrent.futures
import hashlib
from pathlib import Path
import re
import runpy
import subprocess
import time

ROOT = Path(__file__).resolve().parents[1]
BASE = 'https://konnor-ai.github.io/desktop-tutorial/'

def get_bytes(url):
    proc=subprocess.run(['curl','-fsS','--proto','=https','--max-time','18',
                         '--connect-timeout','7','--compressed',url],
                        stdout=subprocess.PIPE,stderr=subprocess.DEVNULL,timeout=21)
    if proc.returncode:
        raise OSError('download failed')
    return proc.stdout

def check(expected, version, get=get_bytes, delays=(0,8,20,40), pause=time.sleep):
    todo=set(expected)
    def compare(name):
        rel=name[:-10] if name.endswith('index.html') else name
        if name in ('assets-ui/ui.js','assets-ui/ui.css'):
            rel+='?v='+version
        try:
            return hashlib.sha256(get(BASE+rel)).digest()==expected[name]
        except (OSError, subprocess.TimeoutExpired):
            return False
    for delay in delays:
        if not todo:break
        if delay:pause(delay)
        files=sorted(todo)
        with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
            todo={name for name,ok in zip(files,pool.map(compare,files)) if not ok}
        print('Matched',len(expected)-len(todo),'of',len(expected),flush=True)
    return sorted(todo)

def main():
    stage=runpy.run_path(str(ROOT/'scripts/stage-pages.py'))
    stage['validate']()
    version=re.search(r'assets-ui/ui\.js\?v=([\w-]+)',(ROOT/'index.html').read_text())[1]
    expected={}
    for name in stage['FILES']:
        p=ROOT/name
        if p.resolve()!=p or not p.is_file():raise ValueError('Invalid release asset')
        expected[name]=hashlib.sha256(p.read_bytes()).digest()
    pending=check(expected,version)
    if pending:raise SystemExit('Pages verification incomplete: '+', '.join(pending))
    print('Public files and encrypted bytes verified; account coverage must be checked separately.')

if __name__=='__main__':
    main()
