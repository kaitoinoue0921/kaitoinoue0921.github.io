/* Medical error capture: no public storage, no personal notes on public origin. */
(() => {
 'use strict';
 const target='https://kaito-private-apps.kaito-inoue0921.workers.dev/medical-errors/';
 const capture=()=>{
  const selection=window.getSelection();
  const node=selection?.anchorNode?.parentElement;
  const section=node?.closest('section,article,[data-topic-id]');
  const headings=[...document.querySelectorAll('h1,h2,h3')].filter(h=>h.getClientRects().length&&h.getBoundingClientRect().top<=innerHeight/2);
  const title=(section?.querySelector('h1,h2,h3')?.textContent||headings.at(-1)?.textContent||document.title).trim().slice(0,180);
  const url=location.origin+location.pathname+location.hash.slice(0,250);
  return {title,url,quote:(selection?.toString()||'').trim().slice(0,500)};
 };
 const start=()=>{
  if(document.getElementById('medical-error-capture'))return;
  const button=document.createElement('button');
  button.id='medical-error-capture';button.type='button';button.textContent='弱点を記録';
  button.title='本人専用の弱点カルテを別タブで開く';
  Object.assign(button.style,{position:'fixed',bottom:'calc(14px + env(safe-area-inset-bottom))',left:'14px',zIndex:'99990',background:'#173b49',color:'#fff',border:'1px solid #91a8b1',borderRadius:'24px',minHeight:'44px',padding:'10px 14px',font:'600 14px system-ui',boxShadow:'0 3px 12px #0003',cursor:'pointer'});
  let captured=null;
  const open=(context)=>{const a=document.createElement('a');a.href=target+'#capture='+encodeURIComponent(JSON.stringify(context));a.target='_blank';a.rel='noopener noreferrer';document.body.append(a);a.click();a.remove();};
  button.addEventListener('pointerdown',()=>{captured=capture();});
  button.addEventListener('click',()=>{open(captured||capture());captured=null;});
  document.body.append(button);
  document.addEventListener('keydown',e=>{if(e.altKey&&e.shiftKey&&e.code==='KeyM'&&!e.repeat&&!/INPUT|TEXTAREA|SELECT/.test(e.target?.tagName)&&!e.target?.isContentEditable){e.preventDefault();open(capture());}});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();