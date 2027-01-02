"""Basic safety checks for a static-site change. Usage: site_check.py <base-ref>"""
import json, re, subprocess, sys
from pathlib import Path

base = sys.argv[1] if len(sys.argv) > 1 else 'origin/main'
changed = subprocess.run(['git', 'diff', '--name-only', '--diff-filter=AMR', base + '...HEAD'],
                         check=True, capture_output=True, text=True).stdout.split()
FORBIDDEN = re.compile(r'(^|/)(life\.html|NEXT_SESSION\.md|\.env[^/]*|[^/]*\.pem|[^/]*\.key)$')
SECRET = re.compile(r'(sk_live_[0-9A-Za-z]{10,}|rk_live_[0-9A-Za-z]{10,}|ghp_[0-9A-Za-z]{30,}|github_pat_[0-9A-Za-z_]{30,}'
                    r'|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[bpa]-[0-9A-Za-z-]{10,})')
errors = []
for name in changed:
    p = Path(name)
    if FORBIDDEN.search(name):
        errors.append(f'{name}: 公開しないファイル')
    if not p.is_file():
        continue
    if p.stat().st_size > 15 * 1024 * 1024:
        errors.append(f'{name}: 15MBを超える')
    if p.suffix not in ('.html', '.css', '.js', '.json', '.txt', '.xml', '.md', '.svg', '.csv', '.py', '.yml'):
        continue
    text = p.read_text(errors='replace')
    if SECRET.search(text):
        errors.append(f'{name}: 鍵・トークンらしき文字列')
    if re.search(r'^(<<<<<<<|>>>>>>>) ', text, re.M):
        errors.append(f'{name}: マージ衝突の印が残っている')
    if p.suffix == '.json':
        try:
            json.loads(text)
        except ValueError as e:
            errors.append(f'{name}: JSONとして読めない ({e})')
    if p.suffix == '.html' and not text.strip():
        errors.append(f'{name}: 空のHTML')
    if p.suffix == '.xml':
        import xml.dom.minidom
        try:
            xml.dom.minidom.parseString(text.encode())
        except Exception as e:
            errors.append(f'{name}: XMLとして読めない ({e})')
# スクリプトの構文（2027-01-02、末尾の } が1つ抜けて恐竜図鑑が表示されなかった）
r = subprocess.run(['node', '.github/script_syntax.cjs', *changed], capture_output=True, text=True)
if r.returncode:
    errors += r.stdout.splitlines() or ['スクリプトの構文の確認が動かなかった: ' + r.stderr.strip()[:300]]
# 広告の決まり（画面の下の帯だけ）。変更の有無に関わらず全ページを見る
for cmd in (['tests/ads/test_check.py'], ['tools/ads/check.py', 'home', '.']):
    if subprocess.run([sys.executable, *cmd]).returncode:
        errors.append(f'広告の点検で不合格（{cmd[0]}）')
print(f'checked {len(changed)} files')
for e in errors:
    print('::error::' + e)
sys.exit(1 if errors else 0)
