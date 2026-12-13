import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import worker from './index.mjs';
const origin='https://kaitoinoue0921.github.io',base='https://example.test';
const env={CLIENT_LIMIT:{limit:async()=>({success:true})},TOTAL_LIMIT:{limit:async()=>({success:true})}};
const req=(path,method='GET',body,more={})=>new Request(base+path,{method,headers:{Origin:origin,'CF-Connecting-IP':'192.0.2.1',...(body?{'Content-Type':'application/octet-stream'}:{}),...more},body});
test('ping, CORS and exact byte acknowledgement',async()=>{
  const ping=await worker.fetch(req('/ping'),env);
  assert.equal(ping.status,200);assert.deepEqual(await ping.json(),{ok:true});
  assert.equal(ping.headers.get('Access-Control-Allow-Origin'),origin);
  const pre=await worker.fetch(req('/upload','OPTIONS'),env);assert.equal(pre.status,204);
  const res=await worker.fetch(req('/upload','POST',new Uint8Array(1_000_000)),env);
  assert.deepEqual(await res.json(),{bytes:1_000_000});assert.equal(res.status,200);
});
test('reject invalid sizes, types, origins, methods, paths and rate limit',async()=>{
  for(const [r,status] of [
    [req('/upload','POST',new Uint8Array(999_999)),400],
    [req('/upload','POST',new Uint8Array(1_000_001)),413],
    [req('/upload','POST',new Uint8Array(1_000_000),{'Content-Type':'text/plain'}),415],
    [req('/upload','POST',new Uint8Array(1_000_000),{'Content-Length':'9999999'}),413],
    [req('/ping','GET',undefined,{Origin:'https://other.example'}),403],
    [req('/upload'),405],[req('/other'),404]
  ])assert.equal((await worker.fetch(r,env)).status,status);
  assert.equal((await worker.fetch(req('/ping'),{})).status,503);
  assert.equal((await worker.fetch(req('/ping'),{...env,CLIENT_LIMIT:{limit:async()=>({success:false})}})).status,429);
});
const html=readFileSync(new URL('../../study-map/index.html',import.meta.url),'utf8');
const code=html.slice(html.indexOf('const SPEED_TEST_MS='),html.indexOf('async function measureSpeed('));
const latencyContext=(fail=false,workerUrl='')=>{
  let clock=0,calls=0;const durations=[7,10,20,10,30,20];
  const ctx=vm.createContext({performance:{now:()=>clock},Date,URL,AbortController,setTimeout,clearTimeout,fetch:async(url,options)=>{
    const idx=calls++;assert.equal(options.method,workerUrl?'GET':'HEAD');clock+=durations[idx];
    if(fail&&idx===3)throw Error('network');
    return {ok:true,json:async()=>({ok:true})};
  }});
  vm.runInContext(code.replace("const SPEED_UPLOAD_URL='';","const SPEED_UPLOAD_URL="+JSON.stringify(workerUrl)+";")+'\nthis.probe=measureHttpLatency;this.summary=summarizeSpeed;',ctx);
  return ctx;
};
test('HTTP latency excludes warmup, computes median and adjacent jitter',async()=>{
  for(const url of ['',base+'/upload']){
    const c=latencyContext(false,url),r=await c.probe(new AbortController(),()=>{});
    assert.equal(r.median,20);assert.equal(r.jitter,12.5);assert.equal(r.count,5);
    assert.equal(r.target,url?'worker':'pages');
  }
});
test('failed probe gives no misleading jitter; abort propagates',async()=>{
  const c=latencyContext(true);assert.equal(await c.probe(new AbortController(),()=>{}),null);
  const ac=new AbortController();ac.abort();await assert.rejects(()=>c.probe(ac,()=>{}));
});
test('throughput remains total completed bytes / elapsed time',()=>{
  const c=latencyContext();assert.equal(c.summary(1_000_000,1000,[8]).mbps,8);
});
