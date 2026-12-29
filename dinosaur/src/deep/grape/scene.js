let g=0,vg=0,tm=0,tg=0,turn=0,turnTo=0,dig=0;
const an=(x,o)=>`translate(${x.toFixed(1)} 0)`;
// 種。表に2本の溝、裏に丸いふくらみ
const seedO='M0 -62C26 -62 46 -44 48 -16C50 12 34 34 20 50C14 58 10 72 6 82C3 88 -3 88 -6 82C-10 72 -14 58 -20 50C-34 34 -50 12 -48 -16C-46 -44 -26 -62 0 -62Z';
const seedF=`<path d="${seedO}" class="sd"/><path d="M0 -50C6 -30 6 20 1 74M0 -50C-6 -30 -6 20 -1 74" class="sr"/><path d="M-20 -40C-27 -20 -25 6 -16 28C-11 24 -10 6 -11 -14C-12 -28 -14 -38 -20 -40Z" class="gv"/><path d="M20 -40C27 -20 25 6 16 28C11 24 10 6 11 -14C12 -28 14 -38 20 -40Z" class="gv"/>`;
const seedB=`<path d="${seedO}" class="sd"/><ellipse cx="0" cy="-14" rx="15" ry="21" class="kn"/><ellipse cx="0" cy="-14" rx="9" ry="14" class="kn2"/><path d="M0 8C2 30 1 54 0 74M0 -36V-58" class="sr"/>`;
const seeds=()=>{const w=wide(),c=Math.cos(turn*Math.PI),k=w?2.25:1.7,xs=w?[-250,250]:[-190,190],y=w?-245:-225;$('fg').innerHTML=xs.map((x,i)=>`<g class="${i?'now':'old'}" transform="translate(${x} ${y}) scale(${(k*Math.max(.12,Math.abs(c))).toFixed(3)} ${k})">${c>0?seedF:seedB}</g>`+(c>.5&&!i?`<path d="M${x-38} ${y+10}L${x-150} ${y+50}M${x+38} ${y+10}L${x+150} ${y+50}" class="ln"/>`:'')).join('')
 +`<text x="${xs[0]}" y="-14" text-anchor="middle"><tspan class="nm">化石の種</tspan><tspan>　約6000万年前</tspan></text><text x="${xs[1]}" y="-14" text-anchor="middle"><tspan class="nm">今のブドウの種</tspan></text>`+(c>.5?`<text x="${xs[0]-158}" y="${y+58}" text-anchor="end">溝</text><text x="${xs[0]+158}" y="${y+58}">溝</text>`:'')};
// 地層の柱。下が古い
const col=()=>{const w=wide(),x=w?-690:-455,W=w?210:170,H=440;let o=`<rect x="${x}" y="-${H}" width="${W}" height="${H}" class="mud"/>`;
 const lens=(cx,y,l,h)=>`<path d="M${cx-l} ${y}Q${cx} ${y+h*2} ${cx+l} ${y}Q${cx} ${y-h*.5} ${cx-l} ${y}Z" class="sand"/>`;
 o+=[[.3,-190,70,13],[.75,-165,60,11],[.2,-128,56,14],[.62,-100,84,14],[.85,-62,50,12],[.28,-48,74,14],[.6,-20,70,8]].map(([a,y,l,h])=>lens(x+W*a,y,l,h)).join('');
 for(let i=0;i<9;i++)o+=`<path d="M${x} ${-26-i*21}q${W/4} ${i%2?5:-5} ${W/2} 0t${W/2} 0" class="bed"/>`;
 [[-262,13],[-305,18],[-352,12],[-398,20]].forEach(([y,h])=>o+=`<path d="M${x} ${y}q${W/4} -4 ${W/2} 0t${W/2} 0v${h}q${-W/4} 4 ${-W/2} 0t${-W/2} 0Z" class="coal"/>`);
 o+=`<path d="M${x} -225h${W}" class="ir"/>`;
 const y=-(10+dig*420);$('ccr').setAttribute('x',x);$('ccr').setAttribute('width',W);return`<g clip-path="url(#cc)">${o}</g><rect x="${x}" y="-${H}" width="${W}" height="${H}" class="frame"/><path d="M${x+W+6} ${y.toFixed(1)}l16 -10v20Z" class="ptr"/><path d="M${x} ${y.toFixed(1)}h${W}" class="pl"/>`};
const draw=()=>{FO.set(g,tm,vg);const o=g<.6?1:0;const b=still.matches?0:Math.sin(tm*1.3)*1.2,wk=g>.02?-Math.abs(Math.sin(g*70))*4:0;
 if(step<=1||step===3){$('dn').style.display=o<.01?'none':'';$('d1').setAttribute('transform',`translate(${(ss(g*1.9)*900).toFixed(1)} ${(b+wk).toFixed(1)})`);$('d2').setAttribute('transform',`translate(${(ss(g*1.7-.12)*1350).toFixed(1)} ${(-b+wk).toFixed(1)})`)}
 $('fall').style.opacity=cl(1-g*2.2).toFixed(2);$('lean').setAttribute('transform',`translate(232 0) rotate(${(33+(still.matches?0:Math.max(0,Math.sin(tm*1.3))*3)).toFixed(2)})`)};
const place=()=>{const w=wide();$('sv').setAttribute('viewBox',step===3?(w?'-690 -440 1380 490':'-455 -440 910 490'):w?'-690 -440 1380 490':'-400 -440 800 490');$('forest').setAttribute('transform',step===3?`translate(${w?120:90} 0)`:'');$('fall').setAttribute('transform',$('forest').getAttribute('transform'));$('scene').setAttribute('clip-path',step===3?'url(#c4)':'');$('c4r').setAttribute('x',w?-440:-250)};
const caps=(l)=>$('cap').innerHTML=l.map(a=>`<text x="${a[0]}" y="36" text-anchor="middle"><tspan class="nm">${a[1]}</tspan>${a[2]?`<tspan dx="10">${a[2]}</tspan>`:''}</text>`).join('');
$('forest').innerHTML=FO.markup();$('fall').innerHTML=`<g id="lean">${FO.tree(9,185,8,2)}</g><g transform="translate(-40 -20) rotate(-84) scale(.7 .75)">${FO.tree(23,170,7,2)}</g>`;$('mid').append($('dn'),$('el'));FO.bind($('forest'));
start({enter(){g=tg=0;vg=0;place();$('fg').innerHTML='';$('cap').innerHTML='';$('col').innerHTML='';$('dn').style.display=step===4?'none':'';$('el').style.display=step===4?'':'none';$('fall').style.display=step===4?'none':'';$('scene').style.display=step===2?'none':'';
 if(step===0)caps(wide()?[[-330,'カモノハシ竜の仲間'],[110,'トリケラトプス']]:[[60,'トリケラトプス']]);
 if(step===1){const s=$('v'),set=x=>{s.value=x;g=vg=x/100;s.setAttribute('aria-valuetext',g<.2?'たくさん':g<.8?'少し':'いない');$('lit').style.width=(100-g*88)+'%';$('say').textContent=g<.12?'体の大きい恐竜が木を倒し、ふみつける。森に、明るいすき間ができる。':g<.55?'倒す者がへると、若い木が育ちはじめる。':g<.9?'枝が空をおおい、地面が暗くなっていく。':'地面は暗い。木に登れるつる植物なら、上の光にとどく。';$('say2').textContent=g<.9?mine():'紫の実が見つかったら、次へ。';draw()};s.oninput=()=>set(+s.value);$$('.tick button').forEach(b=>b.onclick=()=>glide(s,+b.dataset.v,set));set(0)}
 if(step===2){$('fb').textContent=['予想どおり。','リンゴは、自分で立つ木。','バナナは、つるにならない大きな草。'][choice]||'';$('fb').hidden=choice<0;turn=turnTo=0;$$('[data-f]').forEach((b,i)=>{b.onclick=()=>{turnTo=i;if(still.matches)turn=i;$$('[data-f]').forEach((e,j)=>e.setAttribute('aria-pressed',j===i));seeds()};b.setAttribute('aria-pressed',i===0)});seeds()}
 if(step===3){const s=$('k'),set=x=>{s.value=x;dig=x/100;g=vg=ss((dig-.47)/.22);$('col').innerHTML=col();$('ks').textContent=dig<.46?'恐竜がいたころの層：泥と砂。川がよくあふれ、流れる場所を変えていた。':dig<.56?'隕石のちりが積もった、うすい層。ここを境に、大きな恐竜の化石が消える。':'恐竜が消えたあとの層：黒い石炭。森の湿地にたまった植物からできた。';draw()};s.oninput=()=>set(+s.value);$$('.tick button').forEach(b=>b.onclick=()=>glide(s,+b.dataset.v,set));set(0)}
 if(step===4){$$('[data-e]').forEach((b,i)=>b.onclick=()=>{tg=i?.8:0;if(still.matches){g=tg;elp();draw()}$$('[data-e]').forEach((e,j)=>e.setAttribute('aria-pressed',j===i))});elp()}
 draw()},
 resize(){place();if(step===2)seeds();if(step===3)$('col').innerHTML=col();if(step===0)this.enter()},
 tick(dt){tm+=dt;if(step===2){if(Math.abs(turn-turnTo)>.001){turn+=cl(turnTo-turn,-dt*1.6,dt*1.6);seeds()}return}if(step===4&&g!==tg){g+=cl(tg-g,-dt*.45,dt*.45);elp()}draw()}});
function elp(){if(step!==4)return;$('el').style.opacity=cl(1-g*2.4).toFixed(2);$('el').setAttribute('transform',`translate(${(-g*400).toFixed(1)} 0)`)}
