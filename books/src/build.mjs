// 知の選書ライブラリの生成。使い方: node books/src/build.mjs
// 正本は books_catalog.json だけ。アフィリエイトの番号は環境変数で渡す（無ければ番号なしの普通のリンク）:
//   PUBLIC_AMAZON_TAG=xxxx-22 PUBLIC_RAKUTEN_AFF_ID=xxxx node books/src/build.mjs
// 個人の記録（メモ・読書状況・明確度・クリック記録）はここに入れない。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const SRC = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.dirname(SRC);
const CAT = path.join(SRC, 'books_catalog.json');
execFileSync(process.execPath, [path.join(SRC, 'validate_catalog.mjs'), CAT], { stdio: 'inherit' });

const D = JSON.parse(fs.readFileSync(CAT, 'utf8'));
const TAG = (process.env.PUBLIC_AMAZON_TAG || '').trim();
const RAK = (process.env.PUBLIC_RAKUTEN_AFF_ID || '').trim();
if (TAG && !/^[\w-]+-22$/.test(TAG)) throw new Error('PUBLIC_AMAZON_TAG の形が違います');
if (RAK && !/^[\w.]+$/.test(RAK)) throw new Error('PUBLIC_RAKUTEN_AFF_ID の形が違います');

const SITE = '知の選書ライブラリ';
const BASE = 'https://kaitoinoue0921.github.io/books/';
const REL = D.affiliateDefaults.linkRelAttribute;
const books = [...D.books].sort((a, b) => a.recommendedRank - b.recommendedRank);
const byId = Object.fromEntries(books.map(b => [b.id, b]));
const layer = Object.fromEntries(D.humanHubLayers.map(l => [l.id, l]));
const cats = [...new Set(books.map(b => b.category))];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const yen = n => n.toLocaleString('ja-JP') + '円';

const amazon = b => b.affiliateUrls.amazonTemplate.replace('?tag={AMAZON_TAG}', TAG ? '?tag=' + TAG : '');
const rakuten = b => { const u = b.affiliateUrls.rakutenSearchTemplate; return RAK ? `https://hb.afl.rakuten.co.jp/hgc/${RAK}/?pc=${encodeURIComponent(u)}` : u; };
const audible = () => D.affiliateDefaults.audibleUrlPlaceholder + (TAG ? '&tag=' + TAG : '');
const shop = (url, name, sub) => `<a class="shop" href="${esc(url)}" target="_blank" rel="${REL}"><b>${name}</b><span>${sub}</span></a>`;

const PR = `<p class="pr"><b>PR</b>書店へのリンクに広告（アフィリエイト）を含む場合があります。<a href="/books/#about">くわしく</a></p>`;

function nav(cur) {
  const a = (href, t, id) => `<li><a href="${href}"${cur === id ? ' aria-current="page"' : ''}>${t}</a></li>`;
  return `<nav class="side" id="side" aria-label="選書ライブラリの目次">
<a class="brand" href="/books/">${SITE}</a>
<ul>${a('/books/', '24冊の一覧', 'list')}${a('/books/compare/', '比べる', 'compare')}${a('/books/roadmaps/', '読む順番', 'roadmaps')}</ul>
<p class="grp">分野から</p>
<ul class="sm">${cats.map(c => `<li><a data-c="${esc(c)}" href="/books/?c=${encodeURIComponent(c)}">${esc(c)}<i>${books.filter(b => b.category === c).length}</i></a></li>`).join('')}</ul>
<p class="grp">知りたい自分の面から</p>
<ul class="sm">${D.humanHubLayers.map(l => `<li><a data-l="${l.id}" href="/books/?l=${l.id}">${esc(l.short)}<i>${books.filter(b => b.humanHubLayers.includes(l.id)).length}</i></a></li>`).join('')}</ul>
</nav>`;
}

function page({ url, title, desc, cur, body, ld = [], js = false }) {
  const html = `<!DOCTYPE html>
<html lang="ja" data-look="books">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${BASE}${url}">
<meta property="og:type" content="${cur ? 'website' : 'article'}">
<meta property="og:site_name" content="${SITE}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BASE}${url}">
<meta property="og:image" content="https://kaitoinoue0921.github.io/ogp.png">
<link rel="icon" href="/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;600&family=Zen+Kaku+Gothic+New:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/assets/look.css">
<link rel="stylesheet" href="/books/books.css">
${ld.map(o => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>\n`).join('')}</head>
<body>
<a class="skip" href="#main">本文へ</a>
<header class="mbar"><a class="brand" href="/books/">${SITE}</a><button type="button" id="menu" aria-controls="side" aria-expanded="false">目次</button></header>
${nav(cur)}
<div class="veil" id="veil" hidden></div>
<div class="wrap">
${PR}
<main id="main">
${body}
</main>
<footer class="site-footer">
<ul><li><a href="/">トップ</a></li><li><a href="/works/">作ったもの</a></li><li><a href="/about/">運営者情報</a></li><li><a href="/contact/">お問い合わせ</a></li></ul>
</footer>
</div>
<script src="/books/nav.js" defer></script>
${js ? `<script src="/books/${js}" defer></script>\n` : ''}<script data-goatcounter="https://kaitoinoue.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
`;
  const dir = path.join(OUT, url);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
}

const layers = b => b.humanHubLayers.map(l => `<a href="/books/?l=${l}">${esc(layer[l].short)}</a>`).join('、');
const names = b => b.author + (b.translator && b.translator !== '—' ? '／' + b.translator : '');

// 一覧
page({
  url: '', cur: 'list', js: 'list.js',
  title: `${SITE}｜考え方・習慣・お金・人間関係の24冊`,
  desc: '考え方、習慣、お金、人間関係、歴史の本24冊を、要点3行と原則で整理しました。分野や知りたい面から選べて、頁数と価格の比較、読む順番もあります。',
  body: `<h1>いまの自分に合う1冊を選ぶ</h1>
<form class="find" role="search" id="find">
<label class="q">書名・著者・内容<input type="search" id="q" autocomplete="off"></label>
<label>分野<select id="c"><option value="">すべて</option>${cats.map(c => `<option>${esc(c)}</option>`).join('')}</select></label>
<label>知りたい面<select id="l"><option value="">すべて</option>${D.humanHubLayers.map(l => `<option value="${l.id}">${esc(l.name)}</option>`).join('')}</select></label>
<label>並び順<select id="s"><option value="rank">おすすめ順</option><option value="pages">頁数が少ない順</option><option value="price">価格が安い順</option><option value="new">新しい順</option></select></label>
</form>
<p class="count" aria-live="polite"><span id="n">24冊</span><button type="button" id="clear" hidden>条件を消す</button></p>
<ol class="list" id="list">
${books.map(b => `<li data-id="${b.id}" data-c="${esc(b.category)}" data-l="${b.humanHubLayers.join(' ')}" data-rank="${b.recommendedRank}" data-pages="${b.pages}" data-price="${b.priceYenTaxIncluded}" data-new="${esc(b.releaseDate)}" data-t="${esc([b.title, b.subtitle, names(b), b.publisher, b.category, ...b.summary3, ...b.principles.map(p => p.name)].join(' ').normalize('NFKC').toLowerCase())}">
<h2><a href="/books/${b.id}/">${esc(b.title)}</a></h2>
<p class="by">${esc(b.author)}<span>${esc(b.category)}</span></p>
<p class="one">${esc(b.summary3[0])}</p>
<p class="num"><span>${b.pages}頁</span> <span>${yen(b.priceYenTaxIncluded)}</span></p>
</li>`).join('\n')}
</ol>
<p class="none" id="none" hidden>合う本がありません。言葉を短くするか、条件を減らしてください。</p>
<section id="about" class="about"><h2>この一覧について</h2>
<p>24冊の要点を、選ぶ前の手がかりとして短くまとめたものです。文章はAIで下書きし、ISBN・書名・著者・出版社は書誌データベースと照らし合わせました。本の全文との照合はしていないので、正確な内容は本で確かめてください。</p>
<p>価格は一覧を作ったときの参考価格（税込）で、改定されていることがあります。お金や健康の本は考え方の紹介で、個別の投資や治療をすすめるものではありません。</p>
<p>${esc(D.affiliateDefaults.disclosureText)}${TAG ? `Amazonのアソシエイトとして、${SITE}は適格販売により収入を得ています。` : ''}</p>
</section>`,
});

// 詳細
for (const b of books) {
  const same = books.filter(x => x !== b).map(x => [x, x.humanHubLayers.filter(l => b.humanHubLayers.includes(l)).length * 2 + (x.category === b.category ? 1 : 0)]).filter(x => x[1]).sort((x, y) => y[1] - x[1] || x[0].recommendedRank - y[0].recommendedRank).slice(0, 3).map(x => x[0]);
  const maps = D.roadmaps.filter(r => r.steps.some(s => s.bookId === b.id));
  const m = b.baseMechanism;
  page({
    url: b.id + '/', title: b.seo.metaTitle, desc: b.seo.metaDescription,
    ld: [
      { '@context': 'https://schema.org', '@type': 'Book', name: b.title, author: { '@type': 'Person', name: b.author }, isbn: b.isbn13, numberOfPages: b.pages, publisher: { '@type': 'Organization', name: b.publisher }, inLanguage: 'ja', url: BASE + b.id + '/' },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: b.seo.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
    ],
    body: `<article class="book">
<header class="bh"><p class="crumb"><a href="/books/">24冊の一覧</a>／<a href="/books/?c=${encodeURIComponent(b.category)}">${esc(b.category)}</a></p>
<h1>${esc(b.title)}</h1><p class="sub">${esc(b.subtitle)}</p><p class="by">${esc(names(b))}</p></header>
<div class="cols">
<div class="txt">
<section><h2>要点</h2><ol class="sum">${b.summary3.map(s => `<li>${esc(s)}</li>`).join('')}</ol></section>
${m ? `<section><h2>${esc(m.title)}</h2><dl class="mech"><dt>よい面</dt><dd>${esc(m.pros)}</dd><dt>弱い面</dt><dd>${esc(m.cons)}</dd></dl><p>${esc(m.note)}</p></section>` : ''}
<section><h2>${b.principles.length}つの原則</h2>
${b.principles.map(p => `<div class="pri"><h3>${esc(p.name)}</h3><p class="core">${esc(p.core)}</p><ul>${p.details.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="def"><b>気をつけること</b>${esc(p.defense)}</p></div>`).join('\n')}</section>
<section><h2>使いどころ</h2><ul>${b.useCases.map(u => `<li>${esc(u)}</li>`).join('')}</ul></section>
<section><h2>読む前に</h2><p>${esc(b.caution)}</p></section>
<section class="faq"><h2>よくある質問</h2>${b.seo.faq.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}</section>
</div>
<aside class="buy" aria-label="書誌と書店">
<dl><dt>向いている人</dt><dd>${esc(b.audience)}</dd><dt>出版</dt><dd>${esc(b.publisher)}、${esc(b.releaseLabel)}</dd><dt>版</dt><dd>${esc(b.editionNote)}</dd><dt>頁数</dt><dd>${b.pages}頁</dd><dt>参考価格</dt><dd>${yen(b.priceYenTaxIncluded)}（税込）</dd><dt>ISBN</dt><dd class="mono">${b.isbn13}</dd><dt>関わる面</dt><dd>${layers(b)}</dd></dl>
<p class="adl">書店で見る（広告を含む場合があります）</p>
${shop(amazon(b), 'Amazon', '本のページ')}${shop(rakuten(b), '楽天ブックス', 'ISBNで探す')}${shop(audible(), 'Audible', '聴く本の案内')}
</aside>
</div>
${maps.length ? `<section class="next"><h2>この本が入っている読む順番</h2><ul>${maps.map(r => `<li><a href="/books/roadmaps/#${r.id}">${esc(r.title)}</a></li>`).join('')}</ul></section>` : ''}
<section class="next"><h2>近い本</h2><ul>${same.map(x => `<li><a href="/books/${x.id}/">${esc(x.title)}</a><span>${esc(x.author)}</span></li>`).join('')}</ul></section>
</article>`,
  });
}

// 比べる（散布図と棒はここで描いて、動かさない）
function scatter() {
  const W = 760, H = 420, L = 58, R = 16, T = 30, B = 46;
  const x = p => L + (p / 650) * (W - L - R), y = v => H - B - (v / 3500) * (H - T - B);
  let s = '';
  for (let p = 0; p <= 600; p += 100) s += `<line x1="${x(p)}" x2="${x(p)}" y1="${T}" y2="${H - B}" class="g"/><text x="${x(p)}" y="${H - B + 20}" text-anchor="middle">${p}</text>`;
  for (let v = 0; v <= 3500; v += 500) s += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="g"/><text x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v.toLocaleString()}</text>`;
  s += `<text x="${W - R}" y="${H - 6}" text-anchor="end">頁数</text><text x="${L}" y="14" text-anchor="middle">価格（円）</text>`;
  const put = [], r = 11;
  // 重なる点は、線でつないで近くの空いた所へ番号をずらす
  for (const b of [...books].sort((a, c) => a.pages - c.pages)) {
    const X = x(b.pages), Y = y(b.priceYenTaxIncluded); let best = [X, Y];
    out: for (let d = 0; d < 90; d += 6) for (let a = 0; a < 16; a++) {
      const q = [X + d * Math.cos(a * Math.PI / 8), Y - d * Math.sin(a * Math.PI / 8)];
      if (q[0] > L + r && q[0] < W - R - r && q[1] > T + r && q[1] < H - B - r && put.every(o => Math.hypot(o[0] - q[0], o[1] - q[1]) > 2 * r + 2)) { best = q; break out; }
    }
    put.push(best);
    s += `<a href="/books/${b.id}/" data-id="${b.id}"><title>${esc(b.title)}　${b.pages}頁・${yen(b.priceYenTaxIncluded)}</title>${best[0] !== X || best[1] !== Y ? `<line x1="${X.toFixed(1)}" y1="${Y.toFixed(1)}" x2="${best[0].toFixed(1)}" y2="${best[1].toFixed(1)}" class="ld"/><circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="2.5" class="pt"/>` : ''}<circle cx="${best[0].toFixed(1)}" cy="${best[1].toFixed(1)}" r="${r}" class="n"/><text x="${best[0].toFixed(1)}" y="${(best[1] + 4).toFixed(1)}" text-anchor="middle" class="nt">${b.recommendedRank}</text></a>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" role="group" aria-label="頁数と価格の散布図。数字は下の表の番号">${s}</svg>`;
}
const maxP = Math.max(...books.map(b => b.pages));
page({
  url: 'compare/', cur: 'compare', js: 'compare.js',
  title: `24冊を頁数と価格で比べる｜${SITE}`,
  desc: '24冊の頁数と参考価格を散布図と棒グラフで並べ、分野・向いている人・出版年を表で比べられます。気になる本だけに絞ることもできます。',
  body: `<h1>頁数と価格で比べる</h1>
<p class="lead">左下ほど短くて安い本です。丸の数字は下の表の番号で、押すとその本の要点が開きます。</p>
<figure class="fig" tabindex="0" aria-label="散布図（横に動かせます）">${scatter()}</figure>
<h2>表で比べる</h2>
<p class="tools"><button type="button" id="only" aria-pressed="false" disabled>選んだ本だけにする</button><button type="button" id="reset" disabled>選択を消す</button><span id="picked" aria-live="polite">左の四角で本を選べます。</span></p>
<div class="tw" tabindex="0" role="region" aria-label="24冊の比較表（横に動かせます）"><table id="tbl"><thead><tr><th><span class="vh">選ぶ</span></th>${[['rank', '番号'], ['', '書名'], ['', '分野'], ['', '向いている人'], ['pages', '頁数'], ['price', '参考価格'], ['new', '出版']].map(([k, t]) => k ? `<th aria-sort="${k === 'rank' ? 'ascending' : 'none'}"><button type="button" data-k="${k}">${t}</button></th>` : `<th>${t}</th>`).join('')}</tr></thead><tbody>
${books.map(b => `<tr data-id="${b.id}" data-rank="${b.recommendedRank}" data-pages="${b.pages}" data-price="${b.priceYenTaxIncluded}" data-new="${esc(b.releaseDate)}"><td><label class="ck"><input type="checkbox" aria-label="${esc(b.title)}を選ぶ"></label></td><td class="r">${b.recommendedRank}</td><th scope="row"><a href="/books/${b.id}/">${esc(b.title)}</a></th><td>${esc(b.category)}</td><td>${esc(b.audience)}</td><td class="r bar"><i style="width:${(b.pages / maxP * 100).toFixed(1)}%"></i>${b.pages}</td><td class="r">${yen(b.priceYenTaxIncluded)}</td><td class="r">${esc(b.releaseDate.slice(0, 4))}</td></tr>`).join('\n')}
</tbody></table></div>
<p class="note">上下巻の本は上巻だけの頁数と価格です。頁数の欄の棒は、最も厚い${maxP}頁を端にしています。</p>`,
});

// 読む順番
page({
  url: 'roadmaps/', cur: 'roadmaps',
  title: `目的別の読む順番 5つ｜${SITE}`,
  desc: '対人関係、意思決定、習慣とお金、教養、短く読める入門の5つの目的ごとに、3〜4冊をどの順で読むかと、その理由をまとめました。',
  body: `<h1>目的から読む順番を選ぶ</h1>
<ul class="jump">${D.roadmaps.map(r => `<li><a href="#${r.id}">${esc(r.title)}</a></li>`).join('')}</ul>
${D.roadmaps.map(r => `<section class="road" id="${r.id}"><div><h2>${esc(r.title)}</h2><p>${esc(r.desc)}</p><p class="num">${r.steps.length}冊、計${r.steps.reduce((s, x) => s + byId[x.bookId].pages, 0).toLocaleString()}頁</p></div><ol>${r.steps.map(s => `<li><a href="/books/${s.bookId}/">${esc(byId[s.bookId].title)}</a><p>${esc(s.reason)}</p></li>`).join('')}</ol></section>`).join('\n')}`,
});

// sitemap に足りない分だけ足す
const SM = path.join(OUT, '..', 'sitemap.xml');
let sm = fs.readFileSync(SM, 'utf8');
for (const u of ['', 'compare/', 'roadmaps/', ...books.map(b => b.id + '/')]) {
  const loc = `<loc>${BASE}${u}</loc>`;
  if (!sm.includes(loc)) sm = sm.replace('</urlset>', `  <url>\n    ${loc}\n    <lastmod>${D.updatedAt.slice(0, 10)}</lastmod>\n  </url>\n</urlset>`);
}
fs.writeFileSync(SM, sm);
console.log(`BUILD OK: ${books.length + 3} pages / Amazonタグ${TAG ? 'あり' : 'なし'} / 楽天ID${RAK ? 'あり' : 'なし'}`);
