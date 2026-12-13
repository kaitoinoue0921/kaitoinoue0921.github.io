const ORIGIN='https://kaitoinoue0921.github.io';
const SIZE=1_000_000;
const cors={'Access-Control-Allow-Origin':ORIGIN,'Vary':'Origin','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
const reply=(status,data,extra={})=>new Response(data===null?null:JSON.stringify(data),{status,headers:{...cors,'Content-Type':'application/json',...extra}});
export default {
  async fetch(req,env){
    const url=new URL(req.url);
    if(req.headers.get('Origin')!==ORIGIN)return reply(403,{error:'origin'});
    if(url.pathname!=='/upload'&&url.pathname!=='/ping')return reply(404,{error:'path'});
    if(req.method==='OPTIONS')return reply(204,null,{'Access-Control-Allow-Methods':url.pathname==='/upload'?'POST':'GET','Access-Control-Allow-Headers':'Content-Type','Access-Control-Max-Age':'600'});
    if((url.pathname==='/upload'&&req.method!=='POST')||(url.pathname==='/ping'&&req.method!=='GET'))return reply(405,{error:'method'});
    const ip=req.headers.get('CF-Connecting-IP');
    // Native, approximate per-location limits, fail closed when unavailable. No persistent client data.
    if(!ip||!env.CLIENT_LIMIT||!env.TOTAL_LIMIT)return reply(503,{error:'limiter unavailable'});
    try{
      const a=await env.CLIENT_LIMIT.limit({key:ip});
      const b=await env.TOTAL_LIMIT.limit({key:'all'});
      if(!a.success||!b.success)return reply(429,{error:'rate limit'},{'Retry-After':'60'});
    }catch{return reply(503,{error:'limiter unavailable'});}
    if(url.pathname==='/ping')return reply(200,{ok:true});
    if(req.headers.get('Content-Type')?.split(';')[0]!=='application/octet-stream')return reply(415,{error:'type'});
    const length=req.headers.get('Content-Length');
    if(length!==null&&Number(length)!==SIZE)return reply(Number(length)>SIZE?413:400,{error:'length'});
    if(!req.body)return reply(400,{error:'body'});
    let bytes=0;
    const reader=req.body.getReader();
    const timer=setTimeout(()=>{reader.cancel('timeout').catch(()=>{});},15000);
    try{
      while(true){
        const {done,value}=await reader.read();
        if(done)break;
        bytes+=value.byteLength;
        if(bytes>SIZE){await reader.cancel('size');return reply(413,{error:'size'});}
      }
      return bytes===SIZE?reply(200,{bytes}):reply(400,{error:'size'});
    }catch{return reply(400,{error:'body'});}
    finally{clearTimeout(timer);reader.releaseLock();}
  }
};
