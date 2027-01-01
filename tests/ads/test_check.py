"""python3 tests/ads/test_check.py"""
import sys, unittest
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'tools/ads'))
from check import RULES, check_ads_txt, check_page

SRC = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + RULES['client']
GOOD = f'<script async src="{SRC}"\n crossorigin="anonymous" data-overlays="collapsed-bottom"></script>'
ALLOW = ['index.html', 'dinosaur/']


class T(unittest.TestCase):
    def bad(self, html, name='index.html'):
        return check_page(name, html, ALLOW)[0]

    def test_ok(self):
        self.assertEqual(self.bad(GOOD), [])
        self.assertEqual(self.bad(GOOD, 'dinosaur/run/index.html'), [])
        self.assertEqual(self.bad('<p>広告なし</p>', 'juken/guide/index.html'), [])
        self.assertEqual(self.bad('<style>ins.adsbygoogle{display:none}</style>'), [])

    def test_bad(self):
        cases = {
            '場所': (GOOD, 'juken/guide/index.html'),
            '似た名前の場所': (GOOD, 'works/index.html'),
            '固定なし': (GOOD.replace(' data-overlays="collapsed-bottom"', ''), 'index.html'),
            '上にも出る': (GOOD.replace('collapsed-bottom', 'top'), 'index.html'),
            '2つ': (GOOD * 2, 'index.html'),
            '番号違い': (GOOD.replace('1744436882685241', '1'), 'index.html'),
            '本文の枠': ('<ins class="adsbygoogle" data-ad-slot="1"></ins>', 'index.html'),
            '呼び出し': ('<script>(adsbygoogle = window.adsbygoogle || []).push({});</script>', 'index.html'),
            '他社': ('<script src="https://cdn.taboola.com/x.js"></script>', 'index.html'),
        }
        for k, (html, name) in cases.items():
            with self.subTest(k):
                self.assertEqual(len(self.bad(html, name)), 1)

    def test_noindex_is_warning(self):
        bad, warn, has = check_page('index.html', '<meta name="robots" content="noindex">' + GOOD, ALLOW)
        self.assertEqual((bad, len(warn), has), ([], 1, True))

    def test_ads_txt(self):
        self.assertEqual(check_ads_txt(RULES['ads_txt'] + '\n'), [])
        self.assertEqual(len(check_ads_txt('')), 1)


if __name__ == '__main__':
    unittest.main()
