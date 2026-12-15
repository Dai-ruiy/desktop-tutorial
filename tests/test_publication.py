import hashlib
import json
from pathlib import Path
import runpy
import unittest

ROOT=Path(__file__).resolve().parents[1]
live=runpy.run_path(str(ROOT/'scripts/check-live.py'))
stage=runpy.run_path(str(ROOT/'scripts/stage-pages.py'))
digest=hashlib.sha256(b'expected').digest()

class VerifyRelease(unittest.TestCase):
    def test_retry_only_failed(self):
        calls=[]
        def fetch(url):
            calls.append(url)
            if url.endswith('/us/') and calls.count(url)==1:raise OSError()
            return b'expected'
        pending=live['check']({'index.html':digest,'us/index.html':digest,'assets-ui/ui.js':digest},
                              'v2',fetch,(0,0))
        self.assertEqual(pending,[])
        self.assertEqual(calls.count(live['BASE']+'us/'),2)
        self.assertEqual(calls.count(live['BASE']),1)
        self.assertEqual(calls.count(live['BASE']+'assets-ui/ui.js?v=v2'),1)
    def test_wrong_encrypted_content_is_not_a_success(self):
        self.assertEqual(live['check']({'us/portfolio.enc':digest},'v',lambda _:b'old',(0,0)),['us/portfolio.enc'])
    def test_full_publication(self):
        stage['validate']()
        self.assertIn('market-sessions.json',stage['FILES'])
        self.assertNotIn('scripts/check-live.py',stage['FILES'])
    def test_common_gap_and_bad_close(self):
        days={'2026-12-11':900,'2026-12-12':0,'2026-12-14':900,'2026-12-15':900}
        for series in [[['2026-12-11',1],['2026-12-15',2]],
                       [['2026-12-14',2],['2026-12-15',0]],
                       [['2026-12-14',2],['2026-12-15',float('nan')]]]:
            with self.assertRaises(ValueError):
                stage['check_series']([series,series],'2026-12-15',days,2)

class PrivateBoundary(unittest.TestCase):
    def test_only_wrapped_key_is_allowed(self):
        original=json.loads((ROOT/'private-access.json').read_text())
        for change in [{'password':'test'},{'iterations':1},{'wrapped':'invalid'}]:
            with self.assertRaises(ValueError):
                stage['validate_access']({**original,**change})
    def test_retired_entrypoints_do_not_handle_passwords(self):
        for file in ('pair/index.html','monitor/review.html'):
            text=(ROOT/file).read_text()
            self.assertNotRegex(text,r'<script|<form|<table')
    def test_private_content_is_rejected_on_watchlist(self):
        for change in [{'trade':42},{'note':'持仓'},{'note':{'plan':1}}]:
            meta=json.loads((ROOT/'monitor/confirmed.json').read_text())
            prices=json.loads((ROOT/'monitor/closes.json').read_text())
            prices[0].update(change)
            with self.assertRaises(ValueError):
                stage['public_rows'](meta,prices)
    def test_author_material_cannot_be_added_to_public_outlook(self):
        outlook=json.loads((ROOT/'monitor/outlook.json').read_text())
        for change in [{'authors':[]},{'source':'https://articles.zsxq.com/'},
                       {'summary':'作者原分'},{'impact':'私人记录'},
                       {'changes':[{'title':'样例','detail':'减仓操作'}]}]:
            with self.assertRaises(ValueError):
                stage['check_outlook']({**outlook,**change})
