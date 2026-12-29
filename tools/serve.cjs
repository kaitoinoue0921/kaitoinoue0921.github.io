// このリポジトリを本番と同じアドレスの形で配る小さなサーバー（画面の検査と撮影用）。LABS に chem-lab・physics-lab・eigo-kouryaku・eigo-tango の置き場所を渡すと、それも配る
const http=require('http'),fs=require('fs'),path=require('path'),ROOT=path.resolve(__dirname,'..'),LABS=process.env.LABS||'';
const T={html:'text/html;charset=utf-8',js:'text/javascript;charset=utf-8',css:'text/css;charset=utf-8',json:'application/json',svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',webp:'image/webp',woff2:'font/woff2',webmanifest:'application/json'};
module.exports=port=>new Promise(ok=>{const s=http.createServer((q,r)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u.includes('..')){r.writeHead(400);return r.end()}
  let f=path.join(LABS&&/^\/(chem-lab|physics-lab|eigo-kouryaku|eigo-tango)(\/|$)/.test(u)?LABS:ROOT,u);if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');
  if(!fs.existsSync(f)){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':T[f.split('.').pop()]||'application/octet-stream'});fs.createReadStream(f).pipe(r)}).listen(port,'127.0.0.1',()=>ok(s))});
if(require.main===module)module.exports(+process.argv[2]||8126).then(()=>console.log('http://127.0.0.1:'+(+process.argv[2]||8126)));
