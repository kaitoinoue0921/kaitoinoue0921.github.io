"""広告が「画面の下の小さい帯だけ」の決まりを守っているかを調べる。

  python3 tools/ads/check.py home .                 リポジトリの中の全HTML
  python3 tools/ads/check.py eigo-tango ../eigo-tango
  python3 tools/ads/check.py --live home .          公開中のページ（最大40ページ）と ads.txt

HTML を読むだけで、ブラウザでは開かない。自動で広告を表示させると、
AdSense で無効なアクセスと見なされることがあるため。
決まり（広告を置いてよい場所など）は rules.json に書く。
"""
import json, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import quote

RULES = json.loads(Path(__file__).with_name('rules.json').read_text())
LOADER = 'pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
# 帯以外の広告になる書き方
SCRIPT_BAD = [
    (re.compile(r'adsbygoogle[^;\n]{0,60}\.push\s*\('), '個別の広告枠・全画面広告を呼び出す記述（adsbygoogle.push）'),
    (re.compile(r'enable_page_level_ads'), '旧式の全画面広告の設定'),
]
OTHER_NETWORKS = re.compile(
    r'securepubads\.g\.doubleclick\.net|imobile\.co\.jp|i-mobile\.co\.jp|nend\.net|popads\.net|popcash\.net'
    r'|propellerads|adsterra|taboola\.com|outbrain\.com|microad\.(jp|net)|adingo\.jp', re.I)
MAYBE_AD = ('adsbygoogle', 'googlesyndication', 'enable_page_level_ads', 'doubleclick', 'mobile.co.jp', 'nend.net',
            'popads', 'popcash', 'propellerads', 'adsterra', 'taboola', 'outbrain', 'microad', 'adingo')


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.loaders, self.slots, self.srcs, self.code = [], 0, [], []
        self.noindex = self.in_script = False

    def handle_starttag(self, tag, attrs):
        a = {k: v or '' for k, v in attrs}
        if tag == 'script':
            self.in_script = True
            if LOADER in a.get('src', ''):
                self.loaders.append(a)
        if tag in ('script', 'iframe') and a.get('src'):
            self.srcs.append(a['src'])
        if tag == 'ins' and 'adsbygoogle' in a.get('class', '').split():
            self.slots += 1
        if tag == 'meta' and a.get('name', '').lower() == 'robots' and 'noindex' in a.get('content', '').lower():
            self.noindex = True

    def handle_endtag(self, tag):
        if tag == 'script':
            self.in_script = False

    def handle_data(self, data):
        if self.in_script:
            self.code.append(data)


def allowed(name, allow):
    return any(a == '*' or name == a or (a.endswith('/') and name.startswith(a)) for a in allow)


def check_page(name, text, allow):
    """(直すべき点, 知らせるだけの点, 広告タグがあるか) を返す"""
    # 広告に関わる文字列が1つも無いページは、構文を読むまでもない（1万ページ超でも速く終わらせる）
    low = text.lower()
    if not any(k in low for k in MAYBE_AD):
        return [], [], False
    p = Page()
    p.feed(text)
    p.close()
    bad, warn = [], []
    if p.loaders and not allowed(name, allow):
        bad.append('広告なしと決めた場所に広告タグがある')
    if len(p.loaders) > 1:
        bad.append(f'広告タグが{len(p.loaders)}つある（1つだけにする）')
    for a in p.loaders:
        if not a['src'].endswith('?client=' + RULES['client']):
            bad.append('広告タグの運営者番号が違う')
        if a.get('data-overlays') != RULES['overlays']:
            bad.append(f'下の帯に固定する指定 data-overlays="{RULES["overlays"]}" が無い')
    if p.slots:
        bad.append('本文の中に広告枠（ins.adsbygoogle）がある')
    code = '\n'.join(p.code)
    bad += [msg for rx, msg in SCRIPT_BAD if rx.search(code)]
    if any(OTHER_NETWORKS.search(s) for s in p.srcs) or OTHER_NETWORKS.search(code):
        bad.append('AdSense 以外の広告配信の読み込みがある')
    if p.loaders and p.noindex:
        warn.append('検索に出さないページ（noindex）に広告タグがある')
    return bad, warn, bool(p.loaders)


def check_ads_txt(text):
    return [] if RULES['ads_txt'] in [l.strip() for l in text.splitlines()] else ['ads.txt に正しい行が無い']


def fetch(url):
    """(本文, エラー)。Mac の Python は証明書を持たないことがあるので curl で読む"""
    r = subprocess.run(['curl', '-fsSL', '--retry', '2', '--max-time', '15', '-A', 'ads-check', url], capture_output=True)
    return r.stdout.decode('utf-8', 'replace'), r.stderr.decode('utf-8', 'replace').strip() if r.returncode else None


def main(argv):
    live = '--live' in argv
    args = [a for a in argv if a != '--live']
    if len(args) != 2 or args[0] not in RULES['sites']:
        sys.exit(__doc__)
    site, root = args[0], Path(args[1])
    conf = RULES['sites'][site]
    names = subprocess.run(['git', '-C', str(root), 'ls-files', '-z', '--', '*.html'],
                           check=True, capture_output=True, text=True).stdout.split('\0')
    names = [n for n in names if n and (root / n).is_file()]
    if not names:
        sys.exit('HTML が見つからない')
    errors, warns, tagged = [], [], []
    for n in names:
        bad, warn, has = check_page(n, (root / n).read_text(errors='replace'), conf['allow'])
        errors += [f'{n}: {m}' for m in bad]
        warns += [f'{n}: {m}' for m in warn]
        if has:
            tagged.append(n)
    if site == 'home':
        f = root / 'ads.txt'
        errors += check_ads_txt(f.read_text() if f.is_file() else '')
    print(f'{site}: {len(names)}ページを確認、広告タグあり {len(tagged)}ページ')
    if live:
        step = max(1, -(-len(tagged) // 40))
        picks = tagged[::step]
        with ThreadPoolExecutor(4) as pool:
            pages = list(pool.map(lambda n: fetch(conf['url'] + quote(n)), picks))
        for n, (text, err) in zip(picks, pages):
            if err:
                errors.append(f'公開中の {n}: 開けない（{err}）')
                continue
            bad, _, has = check_page(n, text, conf['allow'])
            errors += [f'公開中の {n}: {m}' for m in bad]
            if not has:
                errors.append(f'公開中の {n}: 広告タグが無い（配信が古い可能性）')
        text, err = fetch('https://kaitoinoue0921.github.io/ads.txt')
        errors += [f'公開中の ads.txt: 開けない（{err}）'] if err else ['公開中の ' + m for m in check_ads_txt(text)]
        print(f'公開中の{len(picks)}ページを確認')
    for m in warns:
        print('::warning::' + m)
    for m in errors[:50]:
        print('::error::' + m)
    if len(errors) > 50:
        print(f'::error::ほか{len(errors) - 50}件')
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
