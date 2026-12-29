/* QRコード（バージョン4・誤り訂正L・バイト、78文字まで）を SVG の path にする。外部の部品は使わない */
window.QR=function(text){
  var N=33,DC=80,EC=20,by=[].slice.call(new TextEncoder().encode(text));if(by.length>78)throw new Error('long');
  var bits=[];function add(v,n){for(var i=n-1;i>=0;i--)bits.push(v>>i&1)}
  add(4,4);add(by.length,8);by.forEach(function(b){add(b,8)});add(0,Math.min(4,DC*8-bits.length));while(bits.length%8)bits.push(0);
  var d=[];for(var i=0;i<bits.length;i+=8)d.push(parseInt(bits.slice(i,i+8).join(''),2));for(var p=0;d.length<DC;p++)d.push(p%2?17:236);
  var ex=[],lg=[],x=1;for(i=0;i<255;i++){ex[i]=x;lg[x]=i;x<<=1;if(x>255)x^=285}
  function mul(a,b){return a&&b?ex[(lg[a]+lg[b])%255]:0}
  var g=[1];for(i=0;i<EC;i++){var h=g.concat(0);g.forEach(function(c,j){h[j+1]^=mul(c,ex[i])});g=h}
  var r=d.concat(Array(EC).fill(0));for(i=0;i<DC;i++){var c=r[i];if(c)for(var j=0;j<g.length;j++)r[i+j]^=mul(g[j],c)}
  var all=d.concat(r.slice(DC)),m=[],f=[];for(i=0;i<N;i++){m.push(Array(N).fill(0));f.push(Array(N).fill(0))}
  function set(y,x,v){if(y<0||x<0||y>=N||x>=N)return;m[y][x]=v?1:0;f[y][x]=1}
  [[0,0],[0,N-7],[N-7,0]].forEach(function(o){for(var y=-1;y<8;y++)for(var x=-1;x<8;x++){var e=Math.max(Math.abs(y-3),Math.abs(x-3));set(o[0]+y,o[1]+x,e<4&&e!==2)}});
  for(var y=-2;y<3;y++)for(x=-2;x<3;x++)set(26+y,26+x,Math.max(Math.abs(y),Math.abs(x))!==1);
  for(i=8;i<N-8;i++){set(6,i,i%2===0);set(i,6,i%2===0)}
  function fmt(k){var v=(1<<3|k),q=v<<10;for(var i=14;i>=10;i--)if(q>>i&1)q^=1335<<(i-10);q=(v<<10|q)^21522;var b=function(i){return q>>i&1};
    for(i=0;i<6;i++)set(i,8,b(i));set(7,8,b(6));set(8,8,b(7));set(8,7,b(8));for(i=9;i<15;i++)set(8,14-i,b(i));
    for(i=0;i<8;i++)set(8,N-1-i,b(i));for(i=8;i<15;i++)set(N-15+i,8,b(i));set(N-8,8,1)}
  fmt(0);var n=0,up=true,W=[];
  for(x=N-1;x>0;x-=2){if(x===6)x--;for(i=0;i<N;i++){y=up?N-1-i:i;for(j=0;j<2;j++)if(!f[y][x-j]){m[y][x-j]=n<all.length*8?all[n>>3]>>(7-n%8)&1:0;n++;W.push([y,x-j])}}up=!up}
  var MK=[function(y,x){return(y+x)%2},function(y){return y%2},function(y,x){return x%3},function(y,x){return(y+x)%3},function(y,x){return((y>>1)+Math.floor(x/3))%2},function(y,x){return y*x%2+y*x%3},function(y,x){return(y*x%2+y*x%3)%2},function(y,x){return((y+x)%2+y*x%3)%2}];
  function score(){var s=0,k=0;for(var t=0;t<2;t++)for(var a=0;a<N;a++){var run=0,last=-1,str='';for(var b=0;b<N;b++){var v=t?m[b][a]:m[a][b];str+=v;if(v===last){run++;if(run===5)s+=3;else if(run>5)s++}else{run=1;last=v}if(!t)k+=v}s+=40*((str.match(/(?=10111010000)/g)||[]).length+(str.match(/(?=00001011101)/g)||[]).length)}
    for(a=1;a<N;a++)for(b=1;b<N;b++){v=m[a][b];if(v===m[a-1][b]&&v===m[a][b-1]&&v===m[a-1][b-1])s+=3}return s+10*Math.floor(Math.abs(k*20-N*N*10)/(N*N))}
  var best=0,low=1e9;function flip(k){W.forEach(function(w){if(!MK[k](w[0],w[1]))m[w[0]][w[1]]^=1})}
  for(var k=0;k<8;k++){flip(k);fmt(k);var s=score();if(s<low){low=s;best=k}flip(k)}flip(best);fmt(best);
  var o='';for(y=0;y<N;y++)for(x=0;x<N;x++)if(m[y][x])o+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';return {path:o,size:N+8,rows:m};
};
