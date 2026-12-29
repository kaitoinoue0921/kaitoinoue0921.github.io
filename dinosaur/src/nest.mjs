// 巣の図。t=0 小さい種（約50kg）〜 1 大きい種（約2トン）。ブラウザでも同じ関数を使う
export function nestSvg(t){
  const r=n=>Math.round(n*10)/10,cx=228,cy=168;
  const el=27+t*9,hole=8+t*96,rows=t<.35?3:2,step=t<.35?.72:.34;let e='';
  for(let k=0;k<rows;k++){const R=hole+el*.55+k*el*step,n=Math.max(5,Math.floor(2*Math.PI*R/(el*(t<.35?.62:.56))));for(let i=0;i<n;i++){const a=i/n*360+k*180/n,q=a*Math.PI/180;e+=`<ellipse cx="${r(cx+Math.cos(q)*R)}" cy="${r(cy+Math.sin(q)*R)}" rx="${r(el/2)}" ry="${r(el*.2)}" transform="rotate(${r(a)} ${r(cx+Math.cos(q)*R)} ${r(cy+Math.sin(q)*R)})" class="egg"/>`}}
  const out=hole+el*.55+(rows-1)*el*step+el*.5,b=(46+t*82)/100; // 体の倍率
  const P=(x,y)=>`${r(cx+x*b)} ${r(cy+y*b)}`;
  // 真上から：首と頭は右、尾は左、腕は輪に沿って前へ広げる
  const body=`<g class="ovr"><path class="tl" d="M${P(-50,-16)}C${P(-90,-14)} ${P(-120,-8)} ${P(-150,-20)}L${P(-158,-10)}L${P(-150,0)}L${P(-158,10)}L${P(-150,20)}C${P(-120,8)} ${P(-90,14)} ${P(-50,16)}Z"/><path d="M${P(-60,0)}C${P(-60,-34)} ${P(-20,-46)} ${P(22,-40)}C${P(52,-34)} ${P(64,-16)} ${P(82,-10)}C${P(104,-6)} ${P(118,-8)} ${P(134,-10)}C${P(150,-12)} ${P(164,-5)} ${P(172,0)}C${P(164,5)} ${P(150,12)} ${P(134,10)}C${P(118,8)} ${P(104,6)} ${P(82,10)}C${P(64,16)} ${P(52,34)} ${P(22,40)}C${P(-20,46)} ${P(-60,34)} ${P(-60,0)}Z"/>`+
   [-1,1].map(s=>`<path class="wg" d="M${P(48,30*s)}C${P(58,56*s)} ${P(50,86*s)} ${P(18,104*s)}L${P(20,92*s)}L${P(2,100*s)}L${P(6,86*s)}L${P(-12,90*s)}L${P(-2,74*s)}L${P(-18,72*s)}C${P(-2,60*s)} ${P(10,48*s)} ${P(12,34*s)}Z"/>`).join('')+`<path d="M${P(-44,0)}L${P(70,0)}" class="mid"/></g>`;
  const lab=t>.5?'大きい種：真ん中が広くあく':'小さい種：卵がすき間なく並ぶ';
  const no=(x,y,n)=>`<g class="no"><circle cx="${x}" cy="${y}" r="15"/><text x="${x}" y="${y+5.5}">${n}</text></g>`;
  const ea=-58*Math.PI/180,ex=cx+Math.cos(ea)*(out-el*.5),ey=cy+Math.sin(ea)*(out-el*.5),hx=cx-Math.cos(.9)*(hole*.86),hy=cy+Math.sin(.9)*(hole*.86);
  const lead=`<path d="M${r(ex)} ${r(ey)}L440 26" class="ln"/>${no(446,24,1)}`+(t>.5?`<path d="M${r(hx)} ${r(hy)}L34 306" class="ln"/>${no(30,310,2)}`:'');
  const top=`<circle cx="${cx}" cy="${cy}" r="${r(out+9)}" class="nestg"/><circle cx="${cx}" cy="${cy}" r="${r(hole)}" class="hole"/>${e}${body}${lead}`;
  // 断面
  const gx=228,gy=414,hw=hole*.95,bw=(26+t*34);
  let s=`<path d="M20 ${gy}L460 ${gy}" class="ln"/>`;
  const ne=2;for(const d of[-1,1])for(let i=0;i<ne;i++)s+=`<ellipse cx="${r(gx+d*(hw+el*.45+i*el*.9))}" cy="${gy-el*.17}" rx="${r(el*.42)}" ry="${r(el*.17)}" class="egg"/>`;
  s+=`<path d="M${gx-bw} ${gy-3-(t<.35?8:0)}C${gx-bw-6} ${gy-26} ${gx-bw*.6} ${gy-44-t*8} ${gx} ${gy-44-t*8}C${gx+bw*.6} ${gy-44-t*8} ${gx+bw+6} ${gy-26} ${gx+bw} ${gy-3-(t<.35?8:0)}Z" class="ink"/>`;
  const ay=gy-(t<.35?10:0);s+=`<path d="M${gx} ${ay-34}L${gx} ${ay-10}M${gx-7} ${ay-18}L${gx} ${ay-9}L${gx+7} ${ay-18}" class="wt"/>`+(t>.5?no(gx+bw+34,gy-44,3):"");
  return {top,side:s,lab,hole,out};
}
