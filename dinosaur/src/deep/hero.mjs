// 目次の絵。動く骨格の1コマを、同じ縮尺で並べる
import {R} from './run/rig.mjs';import {O} from './nest/ovi.mjs';import {trike,person} from '../animals.mjs';
const still=(v,ph)=>{const f=R.frame(v,ph);let m=R.markup();for(const k in f.o)m=m.replace(`data-k="${k}"`,Object.entries(f.o[k]).map(([a,b])=>`${a}="${b}"`).join(' '));return m};
const T=(x,t)=>`<text x="${x}" y="30" text-anchor="middle" class="note">${t}</text>`;
export const cover=`<svg viewBox="-690 -440 1240 450" role="img" aria-label="ティラノサウルスの骨格と人" class="fig"><g class="rex" transform="scale(92 -92)">${still(1.28,.12)}</g>${person(505,0,156)}<path d="M-690 0H550" class="gr"/></svg>`;
export const parade=`<svg viewBox="-690 -205 1380 245" role="img" aria-label="ティラノサウルス、人、オヴィラプトロサウルス類、トリケラトプスを同じ縮尺で並べた図" class="fig"><g class="rex" transform="translate(-385 0) scale(42 -42)">${still(3,.3)}</g>${person(-90,0,71)}<g class="rex" transform="translate(170 0) scale(42 -42)">${O.art(0,O.Hs)}</g>${trike(42,505,0)}<path d="M-690 0H690" class="gr"/>${T(-385,'ティラノサウルス')}${T(-90,'人')}${T(170,'大型のオヴィラプトロサウルス類')}${T(505,'トリケラトプス')}</svg>`;
