// 点の並びをなめらかな線にする。点の3つ目が1なら角として扱う。
export const r=n=>Math.round(n*10)/10;
export function smooth(pts,closed=true,t=.5){
  const n=pts.length,g=i=>closed?pts[(i+n)%n]:pts[Math.max(0,Math.min(n-1,i))];
  let d=`M${r(pts[0][0])} ${r(pts[0][1])}`;
  for(let i=0;i<(closed?n:n-1);i++){
    const p0=g(i-1),p1=g(i),p2=g(i+1),p3=g(i+2),k=t/3*2;
    const c1=p1[2]?[p1[0]+(p2[0]-p1[0])*.33,p1[1]+(p2[1]-p1[1])*.33]:[p1[0]+(p2[0]-p0[0])*k/2,p1[1]+(p2[1]-p0[1])*k/2];
    const c2=p2[2]?[p2[0]-(p2[0]-p1[0])*.33,p2[1]-(p2[1]-p1[1])*.33]:[p2[0]-(p3[0]-p1[0])*k/2,p2[1]-(p3[1]-p1[1])*k/2];
    d+=`C${r(c1[0])} ${r(c1[1])} ${r(c2[0])} ${r(c2[1])} ${r(p2[0])} ${r(p2[1])}`;
  }
  return d+(closed?'Z':'');
}
// メートル座標（x前向き, y上向き）を画面へ
export const M=(s,ox,oy,flip=1)=>pts=>pts.map(p=>[ox+p[0]*s*flip,oy-p[1]*s,p[2]]);
export const path=(d,a='')=>`<path d="${d}" ${a}/>`;
export const T=(x,y,t,c='',a='')=>`<text x="${x}" y="${y}" class="${c}" ${a}>${t}</text>`;
export const num=(x,y,n)=>`<g class="no"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y+5.5}">${n}</text></g>`;
export function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
// 骨：両端がふくらんだ棒
export function bone(a,b,w,c='bone'){
  const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],n=[-u[1],u[0]];
  const q=(t,s)=>[a[0]+u[0]*t*L+n[0]*s*w,a[1]+u[1]*t*L+n[1]*s*w];
  return path(smooth([q(-.05,.25),q(-.02,.95),q(.1,.8),q(.22,.45),q(.5,.38),q(.78,.45),q(.9,.85),q(1.02,.95),q(1.05,.2),q(1.05,-.2),q(1.02,-.95),q(.9,-.85),q(.78,-.45),q(.5,-.38),q(.22,-.45),q(.1,-.8),q(-.02,-.95),q(-.05,-.25)]),`class="${c}"`);
}
