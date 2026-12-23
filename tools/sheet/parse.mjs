// 公式一覧の原稿（src/formulas*.txt）を読む。書き方は README.md
import fs from 'node:fs';
export function parse(files){
  const chapters=[];let ch,it;const seen={};
  for(const f of files)for(const [i,raw] of fs.readFileSync(f,'utf8').split('\n').entries()){
    const line=raw.trim();if(!line)continue;const at=`${f}:${i+1}`;
    if(line.startsWith('## ')){const [id,name,group]=line.slice(3).split('|').map(s=>s.trim());ch={id,name,group,items:[]};chapters.push(ch);it=null}
    else if(line.startsWith('= ')){const [title,link]=line.slice(2).split('|').map(s=>s.trim());
      const key=(link||ch.id).replace(/^.*[:/]/,'');seen[key]=(seen[key]||0)+1;
      it={id:key+(seen[key]>1?'-'+seen[key]:''),title,link,cond:'',lines:[],notes:[],fig:'',at};ch.items.push(it)}
    else if(!it)throw Error(at+' 項目の外の行');
    else if(line.startsWith('? '))it.cond=line.slice(2);
    else if(line.startsWith('! '))it.notes.push(line.slice(2));
    else if(line.startsWith('fig: '))it.fig=line.slice(5).trim();
    else{const k=line.indexOf('@');if(k<0)throw Error(at+' @ がない: '+line);
      it.lines.push({l:line.slice(0,k).trim(),r:line.slice(k+1).trim(),at})}
  }
  return chapters;
}
