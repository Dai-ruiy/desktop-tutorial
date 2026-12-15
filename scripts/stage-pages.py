"""Build GitHub Pages from explicitly reviewed public files only."""
from pathlib import Path
import math
import shutil
import sys
import re
import json
from datetime import date
from urllib.parse import urlsplit, parse_qsl
ROOT = Path(__file__).resolve().parents[1]
FILES = """
market-sessions.json index.html pair/index.html pair/licenses.txt industry-data.json mobile-holdings.html h/index.html
assets-ui/ui.css assets-ui/ui.js
monitor/index.html monitor/review.html monitor/research-summary.js
monitor/hub.enc monitor/strategies.enc monitor/closes.json monitor/confirmed.json monitor/outlook.json
us/index.html us/holdings/index.html us/industry-data.json us/portfolio.enc
925ad6f2bd04abfbba21b0bc5489d9cb.txt
""".split()
# Each chunk must have an approved role, a Vite content hash and a reference
# reachable from the entry point. Never deploy an entire work directory.
CHUNKS = set("""FreshnessPanel chevron-up chevron-down check jsQR pairing rolldown-runtime shield-check client createLucideIcon holdings-app industry-view refresh-cw
plot-theme clock-3 smartphone monitor nav research review sectors select us-app""".split())
def ui_files():
    found = set()
    todo = ['ui.js']
    seen = set()
    while todo:
        name = todo.pop()
        if name in seen:
            continue
        if name != 'ui.js':
            match = re.fullmatch(r'(clock-3|[A-Za-z.-]+)-[a-zA-Z0-9_-]{8}\.js', name)
            if not match or match[1] not in CHUNKS or match[1] in found:
                raise ValueError('Unapproved UI dependency')
            found.add(match[1])
        src = ROOT/'assets-ui'/name
        if src.resolve() != src or not src.is_file():
            raise ValueError('Missing or linked UI dependency')
        seen.add(name)
        todo.extend(re.findall(r"""(?:from\s*|import\s*\(?\s*)["']\./([^"']+)["']""", src.read_text()))
    if found != CHUNKS:
        raise ValueError('UI dependency list changed; review before deploying')
    return ['assets-ui/'+name for name in sorted(seen-{'ui.js'})]
FILES += ui_files()

def check_outlook(data):
    groups = {'authors','scenarios','changes','industries','checks'}
    fields = {'source','date','validThrough'}
    def clean(row, allowed):
        if not isinstance(row, dict) or set(row)-allowed:
            raise ValueError('Unexpected public outlook fields')
        for key, value in row.items():
            if not isinstance(value, str) or len(value)>420:
                raise ValueError('Unexpected outlook content')
            if key in ('date','rankingDate','validThrough'):
                if date.fromisoformat(value).isoformat()!=value:
                    raise ValueError('Invalid date')
            elif key=='source':
                u=urlsplit(value)
                if (u.scheme!='https' or not u.hostname or u.username or u.password or
                    re.search('(?i)notion[.]|localhost|127[.]0[.]0[.]1',u.hostname) or
                    re.search('(?i)token|auth|secret|cookie|key|signature|session|ticket',u.fragment) or
                    any(re.search('(?i)token|auth|secret|cookie|key|signature|session|ticket',k)
                        for k,_ in parse_qsl(u.query,keep_blank_values=True))):
                    raise ValueError('Private or unsafe outlook link')
            elif re.search(r'(?i)/Users/|holdings_private|[.]codex/|11\*\*\*|\d+\*{2,}\d+|账户号|可用股数|持仓|我的账户|可卖数量|密钥|bearer |cookie=|https?://',value):
                raise ValueError('Review private content in public outlook')
    clean({k:v for k,v in data.items() if k not in groups},fields|{'rankingDate','summary','impact','sourceLabel'})
    if not data.get('date') or not data.get('summary','').strip():raise ValueError('Incomplete outlook')
    for group in groups.intersection(data):
        if not isinstance(data[group],list) or len(data[group])>30:raise ValueError('Invalid group')
        for row in data[group]:
            clean(row,fields|{'title','detail','label'})
            if not row.get('title') or not row.get('detail'):raise ValueError('Incomplete outlook item')

def calendars():
    data=json.loads((ROOT/'market-sessions.json').read_text())
    allowed={'A':{0,900},'HK':{0,720,960},'US':{0,780,960}}
    if set(data)!=set(allowed):
        raise ValueError('Missing calendar')
    for market, days in data.items():
        keys=sorted(days)
        if len(keys)<365 or (date.fromisoformat(keys[-1])-date.fromisoformat(keys[0])).days+1!=len(keys):
            raise ValueError('Calendar coverage gap')
        for day, close in days.items():
            d=date.fromisoformat(day)
            if day!=d.isoformat() or type(close)!=int or close not in allowed[market] or (close and d.weekday()>=5):
                raise ValueError('Invalid session')
    return data

def check_series(lines, expected, calendar, minimum):
    dates=[d for d,_ in lines[0]]
    if len(dates)<minimum or dates!=sorted(set(dates)) or dates[-1]!=expected:
        raise ValueError('Invalid historical dates')
    for line in lines:
        if [d for d,_ in line]!=dates or not all(type(p) in (int,float) and math.isfinite(p) and p>0 for _,p in line):
            raise ValueError('Mixed dates or invalid close')
    seen=set(dates)
    for day, minutes in calendar.items():
        if dates[0]<=day<=expected and bool(minutes)!=(day in seen):
            raise ValueError('Inconsistent trading day '+day)
    if any(date.fromisoformat(d).isoformat()!=d for d in dates):
        raise ValueError('Malformed date')

def validate():
    sessions=calendars()
    us=json.loads((ROOT/'us/industry-data.json').read_text())
    symbols='SPY QQQ XLK XLC XLY XLP XLF XLV XLI XLE XLB XLU XLRE SMH IGV'.split()
    if set(us)!={'series','date','source'} or set(us['series'])!=set(symbols) or not us['source']:
        raise ValueError('Invalid US industry data')
    check_series([us['series'][k] for k in symbols],us['date'],sessions['US'],250)
    check_outlook(json.loads((ROOT/'monitor/outlook.json').read_text()))
    meta=json.loads((ROOT/'monitor/confirmed.json').read_text())
    prices=json.loads((ROOT/'monitor/closes.json').read_text())
    for m in ['A','HK']:
        for dt,minutes in meta['sessions'][m].items():
            if dt in sessions[m] and sessions[m][dt]!=minutes:
                raise ValueError('Conflicting calendars')
    symbols=sorted(meta['symbols'])
    if not symbols or not meta['version'] or symbols!=sorted(set(symbols)):
        raise ValueError('Empty or duplicate approved list')
    for rows in (prices,meta['stocks']):
        if sorted(r['symbol'] for r in rows)!=symbols:
            raise ValueError('Mismatched public lists')
    stocks={r['symbol']:r for r in meta['stocks']}
    for r in prices:
        if r['version']!=meta['version'] or not r['close']>0 or not r['tradeDate']:
            raise ValueError('Incomplete or mixed snapshots')
        if any(r[k]!=stocks[r['symbol']][k] for k in ('low','high','entryLow','entryHigh')):
            raise ValueError('Inconsistent boundaries')
    snap=json.loads((ROOT/'industry-data.json').read_text())
    if len(snap['series'])!=21 or len({r['code'] for r in snap['series']})!=21:
        raise ValueError('Incomplete sector list')
    check_series([r['daily'] for r in snap['series']],snap['asOf'],sessions['A'],200)
    dates=[d for d,_ in snap['series'][0]['daily']]
    for r in snap['series']:
        if [d for d,_ in r['daily']]!=dates or r['end']!=dates[-1] or r['current']!=r['daily'][-1][1]:
            raise ValueError('Mixed sector snapshots')
def stage(out):
    validate()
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
