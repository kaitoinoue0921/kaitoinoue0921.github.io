// 小さな図の部品。1図は 120×84。線は .k（主）.t（細い）.d（点線）.h（注目）、面は .a
const n=v=>+v.toFixed(1);
export const P=(pts,c='k',close)=>`<path class="${c}" d="M${pts.map(p=>n(p[0])+' '+n(p[1])).join('L')}${close?'Z':''}"/>`;
export const L=(x1,y1,x2,y2,c='k')=>P([[x1,y1],[x2,y2]],c);
export const C=(x,y,r,c='k')=>`<circle class="${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
export const E=(x,y,a,b,c='k')=>`<ellipse class="${c}" cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}"/>`;
export const D=(x,y,c='p')=>C(x,y,2.1,c);
export const X=(x,y,s,a='m',c='')=>`<text class="${('x '+c).trim()}" x="${n(x)}" y="${n(y)}" text-anchor="${{s:'start',m:'middle',e:'end'}[a]}">${s}</text>`;
export const R=(x,y,w,h,c='k')=>`<rect class="${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/>`;
export const I=s=>`<tspan class="i">${s}</tspan>`;
// 座標系：原点(ox,oy)、1目盛り u。軸つき
export const plane=(ox,oy,ux,uy=ux)=>{const m=(x,y)=>[ox+x*ux,oy-y*uy];
  return {m,axes:()=>L(4,oy,116,oy,'t')+P([[112.5,oy-2],[116,oy],[112.5,oy+2]],'t')+L(ox,80,ox,4,'t')+P([[ox-2,7.5],[ox,4],[ox+2,7.5]],'t'),
    f:(fn,a,b,c='k',N=48)=>P(Array.from({length:N+1},(_,i)=>{const x=a+(b-a)*i/N;return m(x,fn(x))}),c),
    p:(fx,fy,a,b,c='k',N=60,z)=>P(Array.from({length:N+1},(_,i)=>{const t=a+(b-a)*i/N;return m(fx(t),fy(t))}),c,z),
    fill:(f,g,a,b,c='a',N=36)=>{const u=[],v=[];for(let i=0;i<=N;i++){const x=a+(b-a)*i/N;u.push(m(x,f(x)));v.unshift(m(x,g(x)))}return P([...u,...v],c,1)},
    dot:(x,y,c)=>D(...m(x,y),c),l:(a,b,c,d,k)=>L(...m(a,b),...m(c,d),k)}};
export const right=(x,y,s,dx=1,dy=-1)=>P([[x+s*dx,y],[x+s*dx,y+s*dy],[x,y+s*dy]],'t');
export const arc=(x,y,r,a,b,c='t')=>P(Array.from({length:17},(_,i)=>{const t=(a+(b-a)*i/16)*Math.PI/180;return[x+r*Math.cos(t),y-r*Math.sin(t)]}),c);
export const arrow=(x1,y1,x2,y2,c='k')=>{const a=Math.atan2(y2-y1,x2-x1),h=q=>[x2-5*Math.cos(a+q),y2-5*Math.sin(a+q)];return L(x1,y1,x2,y2,c)+P([h(.42),[x2,y2],h(-.42)],c)};
export const svg=(body,title='')=>`<svg viewBox="0 0 120 84" aria-hidden="true">${body}</svg>`;
