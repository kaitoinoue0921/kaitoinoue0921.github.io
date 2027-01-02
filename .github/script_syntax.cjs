// 変わった HTML の中のスクリプトと JS ファイルが、構文として読めるかを見る。実行はしない。
// 使い方: node .github/script_syntax.cjs ファイル…   （だめなファイルがあれば1行ずつ出して終了コード1）
// src/ の中は、組み立てる前の部品やひな型なので見ない
const fs = require('fs'), os = require('os'), path = require('path'), vm = require('vm');
const { spawnSync } = require('child_process');

const classic = (code, name, line = 0) => {
  try { new vm.Script(code, { filename: name, lineOffset: line }); return null; }
  catch (e) {
    const at = (String(e.stack).match(/:(\d+)\n/) || [])[1];
    return `${e.message}${at ? `（${at}行目の付近）` : ''}`;
  }
};
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'syntax-'));
const asModule = code => {
  const f = path.join(dir, 'm.mjs');
  fs.writeFileSync(f, code);
  const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' });
  return r.status === 0 ? null : (r.stderr.match(/^\w*Error: .*$/m) || ['構文エラー'])[0];
};
const JS_TYPE = /^(|text\/javascript|application\/javascript|text\/ecmascript|application\/ecmascript)$/i;

const check = file => {
  const text = fs.readFileSync(file, 'utf8'), out = [];
  if (/\.html?$/.test(file)) {
    for (const m of text.matchAll(/<script\b((?:"[^"]*"|'[^']*'|[^>"'])*)>([\s\S]*?)<\/script\s*>/gi)) {
      const attr = m[1], t = attr.match(/\btype\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const type = t ? (t[1] ?? t[2] ?? t[3]).trim() : '';
      if (/(^|\s)src\s*=/i.test(attr)) continue;
      const line = text.slice(0, m.index + m[0].indexOf('>', attr.length)).split('\n').length - 1;
      const err = type.toLowerCase() === 'module' ? asModule(m[2]) : JS_TYPE.test(type) ? classic(m[2], file, line) : null;
      if (err) out.push(`${line + 1}行目から始まるスクリプトが読めない: ${err}`);
    }
  } else if (/\.mjs$/.test(file)) {
    const err = asModule(text); if (err) out.push(err);
  } else if (/\.c?js$/.test(file)) {
    const code = text.replace(/^#!.*/, ''), err = classic(/\.cjs$/.test(file) ? `(function(){${code}\n})` : code, file);
    if (err && (/\.cjs$/.test(file) || asModule(text))) out.push(err);
  }
  return out;
};

let bad = 0;
for (const f of process.argv.slice(2)) {
  if (/(^|\/)src\//.test(f) || !/\.(html?|m?js|cjs)$/.test(f) || !fs.existsSync(f)) continue;
  for (const e of check(f)) { bad++; console.log(`${f}: ${e}`); }
}
fs.rmSync(dir, { recursive: true, force: true });
process.exit(bad ? 1 : 0);
