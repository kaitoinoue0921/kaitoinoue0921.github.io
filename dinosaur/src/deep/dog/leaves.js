// 葉のしげみと赤い実。明るさを葉とそろえてあるので、赤と緑が分からないと実が見つけにくい
const LV=(()=>{const rg=s=>()=>(s=(s*1664525+1013904223)>>>0)/4294967296,f=v=>v.toFixed(1),R=rg(29);
 const G=[['#3f6b2c','#37602a'],['#5a8a3c','#4f7d35'],['#73a14a','#669443'],['#4c7a45','#426d3d'],['#87ad52','#7a9f4a']];
 const leaf=(x,y,l,a,g)=>`<g transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${(l/60).toFixed(3)})"><path d="M0 0C10 -17 36 -20 62 0C36 20 10 17 0 0Z" fill="${G[g][0]}"/><path d="M0 0C10 17 36 20 62 0Z" fill="${G[g][1]}"/><path d="M-6 0H56M14 0l9 -9M26 0l10 -9M38 0l8 -7M14 0l9 9M26 0l10 9M38 0l8 7" class="vn"/></g>`;
 const B=[[-560,-250],[-395,-95],[-270,-330],[-118,-160],[52,-345],[165,-70],[290,-255],[455,-120],[585,-330]];
 const M=[1,2,3,4,5,6];// せまい画面でも入る実
 const berry=([x,y],i)=>`<g class="by" data-b="${i}" transform="translate(${x} ${y})"><path d="M0 -20C2 -34 8 -42 16 -48" class="bt"/><circle r="25" fill="#c0402f"/><path d="M-22 10A25 25 0 0 0 22 10A29 29 0 0 1 -22 10Z" fill="#a83626"/><ellipse cx="-9" cy="-10" rx="5" ry="7.5" fill="#d2624f" transform="rotate(35 -9 -10)"/></g>`;
 let back='',front='';for(let i=0;i<250;i++){const x=-730+R()*1460,y=-470+R()*540;back+=leaf(x,y,62+R()*34,R()*360,Math.floor(R()*4))}
 for(let i=0;i<125;i++){const x=-720+R()*1440,y=-460+R()*520,a=R()*360,l=58+R()*30,g=Math.floor(R()*5),cx=x+Math.cos(a/57.3)*l/2,cy=y+Math.sin(a/57.3)*l/2;if(B.some(b=>Math.hypot(b[0]-cx,b[1]-cy)<34))continue;front+=leaf(x,y,l,a,g)}
 // 実を少しだけかくす葉
 B.forEach(([x,y],i)=>{const a=(i*137)%360;front+=leaf(x+Math.cos(a/57.3)*26-20,y+Math.sin(a/57.3)*26,56,a+70,i%5)});
 return{B,M,svg:`<rect x="-760" y="-500" width="1520" height="620" fill="#2f4d26"/>${back}${B.map(berry).join('')}${front}`}})();
