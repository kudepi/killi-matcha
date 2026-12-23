/* Ortak karakter çizimleri. Hepsi: (ctx, x, y, s, opt) — x,y ayak ortası; s=1 iken boy ~100px; sağa bakar. */
(function(){
const R={gece:'#1B1733',gece2:'#2C2553',matcha:'#8DB03A',matchaK:'#2F4A1E',kayisi:'#F28A2E',kopuk:'#FFF1C9',ay:'#F6E7B4',nar:'#C2273D',
 kurk:'#6B5B73',kurkK:'#3E3350',kurkA:'#A392A6',yelek:'#C98B2B',bira:'#E8A317',kahve:'#3A2016',ten:'#8A5233',tenK:'#6B3C24',altin:'#F0C24B'};
const TAU=Math.PI*2;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function el(c,x,y,rx,ry,f,rot){c.beginPath();c.ellipse(x,y,Math.max(rx,.01),Math.max(ry,.01),rot||0,0,TAU);if(f){c.fillStyle=f;c.fill()}}
function yol(c,p,f){c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();if(f){c.fillStyle=f;c.fill()}}
/* elips çevresine kıl */
function tuy(c,x,y,rx,ry,len,n,col,seed,ruz,a0,a1){const r=rng(seed);c.beginPath();a0=a0||0;a1=a1===undefined?TAU:a1;
 for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+r()*.8)/n,k=.8+r()*.22,l=len*(.6+r()*.7),px=x+Math.cos(a)*rx*k,py=y+Math.sin(a)*ry*k;
 c.moveTo(px,py);c.quadraticCurveTo(px+Math.cos(a)*l*.6,py+Math.sin(a)*l*.6,px+Math.cos(a)*l-(ruz||0),py+Math.sin(a)*l+l*.35)}
 c.strokeStyle=col;c.lineCap='round';c.stroke()}
/* iki eklemli uzuv */
function uzuv(c,x,y,a1,l1,a2,l2,w1,w2,col){const kx=x+Math.sin(a1)*l1,ky=y+Math.cos(a1)*l1,ex=kx+Math.sin(a2)*l2,ey=ky+Math.cos(a2)*l2;
 c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.lineWidth=w1;c.beginPath();c.moveTo(x,y);c.lineTo(kx,ky);c.stroke();
 c.lineWidth=w2;c.beginPath();c.moveTo(kx,ky);c.lineTo(ex,ey);c.stroke();return[ex,ey]}

/* KURT: opt{t:saniye, kos:0..1 hız, hava:bool, boost:0..1, uluma:0..1} */
function kurt(c,x,y,s,o){o=o||{};const t=o.t||0,k=o.kos===undefined?1:o.kos,b=o.boost||0,f=t*(9+b*7),sw=o.hava?.9:Math.sin(f)*k,ul=o.uluma||0;
 c.save();c.translate(x,y);c.scale(s,s);const zip=o.hava?0:-Math.abs(Math.sin(f))*4*k;c.translate(0,zip);const eg=.28*k;
 const ruz=3*k+5*b;c.lineWidth=1.6;
 // arka uzuvlar
 const hy=-40,hx=-4;
 let a=uzuv(c,hx,hy,-sw*.9,20,-sw*.9-.5-Math.max(0,sw)*.8*k,20,12,8,R.kurkK);el(c,a[0]+4,a[1],8,4,R.kurkK);
 c.save();c.translate(hx,hy);c.rotate(eg);
 let g=uzuv(c,3,-34,sw*1.0-.1,17,sw*1.0+.9,16,9,7,R.kurkK);el(c,g[0],g[1],5,5,R.kurkK);
 // kuyruk
 const kw=Math.sin(t*6)*.2;c.save();c.translate(-7,-2);c.rotate(-1.15+kw);el(c,0,-20,7,22,R.kurk);c.lineWidth=1.6;tuy(c,0,-20,7,22,8,46,R.kurk,5,0);tuy(c,0,-36,5,8,6,18,R.kurkA,6,0);c.restore();
 // gövde
 c.lineWidth=1.6;el(c,1,-20,14,24,R.kurk);tuy(c,1,-20,14,24,7,60,R.kurk,1,ruz);
 // yelek (patlamış)
 c.beginPath();c.moveTo(-11,-37);c.quadraticCurveTo(-15,-18,-11,-1);c.lineTo(4,1);c.lineTo(1,-6);c.lineTo(6,-14);c.lineTo(2,-22);c.lineTo(8,-38);c.closePath();c.fillStyle=R.yelek;c.fill();
 c.strokeStyle='#8E5E18';c.lineWidth=1;c.beginPath();c.moveTo(-8,-13);c.lineTo(-1,-12);c.stroke();el(c,1,-29,1.1,1.1,R.kopuk);el(c,3,-18,1.1,1.1,R.kopuk);
 // göğüs kılı
 c.lineWidth=1.3;tuy(c,8,-27,4,9,7,20,R.kurkA,9,ruz);
 // kafa
 c.save();c.translate(8,-49);c.rotate(-eg*.8-ul*.9+Math.sin(f*.5)*.04*k);
 yol(c,[-7,-8,-13,-28,0,-14],R.kurkK);
 el(c,0,-3,13,12,R.kurk);c.lineWidth=1.6;tuy(c,-2,-2,13,12,9,46,R.kurk,2,ruz,1.0,5.2);
 yol(c,[-2,-11,-3,-30,8,-11],R.kurk);yol(c,[0,-13,-1,-24,5,-12],'#B8798A');
 // burun/çene
 const ag=.18+ul*.5+b*.2;c.save();c.translate(8,2);c.rotate(ag);c.beginPath();c.moveTo(-3,-1);c.lineTo(17,0);c.quadraticCurveTo(18,5,8,6);c.lineTo(-4,6);c.fillStyle=R.kurkK;c.fill();
 c.fillStyle=R.nar;c.beginPath();c.moveTo(0,1);c.lineTo(15,1);c.lineTo(12,3);c.lineTo(0,4);c.fill();c.restore();
 c.beginPath();c.moveTo(4,-9);c.quadraticCurveTo(22,-7,26,-1);c.quadraticCurveTo(27,4,20,4);c.lineTo(4,5);c.closePath();c.fillStyle=R.kurkA;c.fill();
 el(c,25,-1.5,3.4,2.7,'#17121f');c.fillStyle='#fff';for(const q of[10,15,19])yol(c,[q,3.6,q+3,3.6,q+1.5,8],'#fff');
 el(c,7,-6,3.8,3.4,b>.1?R.matcha:R.altin);el(c,8.2,-6,1.4,2.4,'#17121f');c.strokeStyle='#241b30';c.lineWidth=2;c.beginPath();c.moveTo(2,-11);c.lineTo(11,-8.4);c.stroke();
 // sarı perçem: insan halinden miras
 c.strokeStyle='#E9C15A';for(let i=0;i<7;i++){c.lineWidth=2.6-i*.12;c.strokeStyle=i%2?'#E9C15A':'#C99A35';c.beginPath();c.moveTo(5-i*1.7,-13.5);c.bezierCurveTo(6-i*2.4,-22+i*.6,-2-i*2.2-ruz*.5,-23+i*1.3,-6-i*2-ruz,-15+i*2.1);c.stroke()}
 c.restore();
 // ön kol
 g=uzuv(c,-1,-33,-sw*1.05,18,-sw*1.05+1,16,10,8,R.kurk);el(c,g[0],g[1],5.5,5.5,R.kurk);c.lineWidth=1.3;tuy(c,g[0],g[1],5,5,4,12,R.kurkA,12,ruz);
 c.restore();
 a=uzuv(c,hx+3,hy,sw*.9,20,sw*.9-.5-Math.max(0,-sw)*.8*k,20,13,9,'#4C4468');el(c,a[0]+5,a[1],9,4.2,R.kurk);
 c.restore()}

/* ASKER: opt{tip, t, islak:0..1 (nem alınca çöker), yuru:0..1} sola bakar */
const MEYVE={kayisi:['#F28A2E','#B8560F','Kayısı'],incir:['#A8824E','#6A4A22','İncir'],uzum:['#5A2F52','#33172F','Üzüm'],muz:['#F1D56B','#A98321','Muz'],cilek:['#DD3B47','#8E1525','Çilek'],mango:['#FFB52E','#C06A08','Mango'],erik:['#4A2A4F','#241026','Erik']};
function asker(c,x,y,s,o){o=o||{};const m=MEYVE[o.tip]||MEYVE.kayisi,t=o.t||0,w=o.islak||0,yu=o.yuru===undefined?1:o.yuru,sw=Math.sin(t*8)*yu*(1-w);
 c.save();c.translate(x,y);c.scale(s,s);c.scale(1+w*.45,1-w*.6);
 for(const d of[-1,1]){const a=uzuv(c,d*8,-24,d*sw*.6,12,d*sw*.6,10,7,7,'#3d4526');c.fillStyle='#1d1f14';c.beginPath();c.ellipse(a[0]-3,a[1]+1,8,4,0,0,TAU);c.fill()}
 c.save();c.translate(0,-50+Math.abs(sw)*-2);c.rotate(sw*.05);
 // gövde
 c.fillStyle=m[0];c.beginPath();
 if(o.tip==='muz'){c.moveTo(-16,-30);c.quadraticCurveTo(20,-34,22,2);c.quadraticCurveTo(22,32,-14,34);c.quadraticCurveTo(-6,26,-14,12);c.quadraticCurveTo(-24,0,-20,-20);c.closePath()}
 else if(o.tip==='incir'){c.moveTo(0,-34);c.quadraticCurveTo(6,-20,22,-6);c.quadraticCurveTo(34,26,0,28);c.quadraticCurveTo(-34,26,-22,-6);c.quadraticCurveTo(-6,-20,0,-34)}
 else if(o.tip==='cilek'){c.moveTo(0,30);c.quadraticCurveTo(-34,2,-20,-20);c.quadraticCurveTo(0,-30,20,-20);c.quadraticCurveTo(34,2,0,30)}
 else if(o.tip==='uzum'||o.tip==='erik'){for(let i=0;i<=14;i++){const a=i/14*TAU,r=24+((i%2)?3:-2);c[i?'lineTo':'moveTo'](Math.cos(a)*r*.95,Math.sin(a)*r*1.12)}}
 else{c.moveTo(-26,2);c.bezierCurveTo(-28,-26,-6,-30,3,-25);c.bezierCurveTo(26,-30,30,-4,25,8);c.bezierCurveTo(22,30,-24,34,-26,2)}
 c.fill();c.save();c.clip();c.strokeStyle=m[1];c.globalAlpha=.6;c.lineWidth=2;c.lineCap='round';
 const r=rng((o.tip||'k').charCodeAt(0));for(let i=0;i<9;i++){const px=r()*44-22,py=r()*50-26;c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(px+6,py+3-r()*8,px+13,py+r()*5);c.stroke()}
 c.globalAlpha=1;
 // palaska
 c.fillStyle='#3d4526';c.fillRect(-34,14,68,7);c.fillStyle=R.altin;c.fillRect(-5,13,9,9);c.restore();
 // yüz
 el(c,-11,-5,4.6,5.2,'#fff');el(c,3,-5,4.6,5.2,'#fff');el(c,-12.4,-4,2,2.6,'#17121f');el(c,1.6,-4,2,2.6,'#17121f');
 c.strokeStyle='#17121f';c.lineWidth=2.6;c.beginPath();if(w>.3){c.moveTo(-17,-12);c.lineTo(-8,-15);c.moveTo(0,-15);c.lineTo(8,-12)}else{c.moveTo(-17,-14);c.lineTo(-7,-10);c.moveTo(-1,-10);c.lineTo(8,-14)}c.stroke();
 c.lineWidth=2.2;c.beginPath();if(w>.3)c.arc(-4,10,4,Math.PI,0);else{c.moveTo(-10,6);c.lineTo(3,6)}c.stroke();
 // pos bıyık
 c.fillStyle='#17121f';c.beginPath();c.moveTo(-4,1);c.quadraticCurveTo(-14,-1,-18,5);c.quadraticCurveTo(-9,6,-4,3.5);c.quadraticCurveTo(2,6,10,5);c.quadraticCurveTo(6,-1,-4,1);c.fill();
 // miğfer
 const my=o.tip==='incir'||o.tip==='muz'?-18:-17;c.save();c.translate(o.tip==='muz'?-2:0,my-w*4);c.rotate(w*.4);c.fillStyle='#55602f';c.beginPath();c.moveTo(-26,2);c.bezierCurveTo(-25,-24,25,-24,25,2);c.closePath();c.fill();c.fillStyle='#3d4526';c.beginPath();c.ellipse(-1,2,30,4.4,0,0,TAU);c.fill();
 c.fillStyle=R.kopuk;c.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?2.1:5;c.lineTo(-6+Math.cos(a)*q,-9+Math.sin(a)*q)}c.fill();c.restore();
 // kol + kürdan mızrak
 c.strokeStyle='#D9B777';c.lineWidth=3;c.beginPath();c.moveTo(-30,-44);c.lineTo(-27,34);c.stroke();yol(c,[-33,-44,-27,-44,-30.6,-56],'#D9B777');
 c.strokeStyle=m[1];c.lineWidth=6;c.beginPath();c.moveTo(-20,6);c.lineTo(-29,4+sw*2);c.stroke();
 c.restore();c.restore()}

/* örgü: kontrol noktaları boyunca üç tutam. pts:[[x,y]..] w:kalınlık. Bilezik=altın halka */
function orgu(c,pts,w,o){o=o||{};let L=[0];for(let i=1;i<pts.length;i++)L[i]=L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);const T=L[L.length-1],adim=w*.5;let j=1,n=0;
 for(let d=0;d<T;d+=adim){while(j<pts.length-1&&L[j]<d)j++;const u=(d-L[j-1])/((L[j]-L[j-1])||1),x=pts[j-1][0]+(pts[j][0]-pts[j-1][0])*u,y=pts[j-1][1]+(pts[j][1]-pts[j-1][1])*u,a=Math.atan2(pts[j][1]-pts[j-1][1],pts[j][0]-pts[j-1][0]),k=1-(d/T)*.45,sd=n%2?1:-1;
 c.save();c.translate(x,y);c.rotate(a);c.fillStyle=o.renk||(n%2?'#241A2B':'#342539');c.beginPath();c.ellipse(0,sd*w*.17*k,w*.62*k,w*.4*k,sd*.5,0,TAU);c.fill();
 c.strokeStyle=o.isik||'rgba(246,231,180,.22)';c.lineWidth=w*.06;c.beginPath();c.moveTo(-w*.3*k,sd*w*.08*k);c.quadraticCurveTo(0,sd*w*.3*k,w*.3*k,sd*w*.3*k);c.stroke();
 if(o.altin&&n%o.altin===o.altin-1){c.fillStyle=R.altin;c.beginPath();c.ellipse(0,0,w*.17,w*.5*k,0,0,TAU);c.fill()}c.restore();n++}}

/* PRENSES (karşıdan): opt{t, ruzgar:0..1, uzun:örgü boyu(birim, varsayılan 60), mutlu} s=1 iken boy ~100 */
function prenses(c,x,y,s,o){o=o||{};const t=o.t||0,rz=o.ruzgar===undefined?.4:o.ruzgar,U=o.uzun||58;c.save();c.translate(x,y);c.scale(s,s);
 const br=(i,sx,sy,len,faz)=>{const p=[];for(let q=0;q<=10;q++){const u=q/10;p.push([sx+i*(3+u*9)+Math.sin(t*1.7+u*3+faz)*7*u*(.4+rz)+rz*u*u*16,sy+u*len])}return p};
 // arka örgüler
 for(const q of[[-1,-10,-88,U,0],[1,9,-88,U*.95,1.2],[-1,-5,-90,U*.9,2],[1,5,-90,U,.7]])orgu(c,br(...q),5.2,{altin:7});
 // elbise
 c.beginPath();c.moveTo(-9,-66);c.quadraticCurveTo(-13,-44,-26,0);c.quadraticCurveTo(0,6,26,0);c.quadraticCurveTo(13,-44,9,-66);c.closePath();c.fillStyle=R.nar;c.fill();
 c.save();c.clip();c.strokeStyle=R.altin;c.lineWidth=1.6;for(let k=0;k<3;k++){c.beginPath();for(let i=-30;i<=30;i+=5)c.lineTo(i,-7-k*6+((i/5)&1?3:0));c.stroke()}c.fillStyle=R.altin;c.fillRect(-20,-47,40,3);c.restore();
 // boyun, kollar
 c.fillStyle=R.tenK;c.fillRect(-3.6,-74,7.2,10);
 uzuv(c,-9,-63,-.5,15,.9,13,5.4,4.6,R.ten);uzuv(c,9,-63,.5,15,-.9,13,5.4,4.6,R.ten);
 for(let i=0;i<3;i++){c.strokeStyle=R.altin;c.lineWidth=1.5;c.beginPath();c.ellipse(0,-68+i*2,6+i*1.4,2.2,0,0,Math.PI);c.stroke()}
 // baş
 el(c,0,-86,14,14,'#241A2B');el(c,0,-83,10.6,12.6,R.ten);
 // saç çizgileri (cornrow)
 c.fillStyle='#2B1E31';c.beginPath();c.moveTo(-11.5,-85);c.quadraticCurveTo(-13,-101,0,-101);c.quadraticCurveTo(13,-101,11.5,-85);c.quadraticCurveTo(7,-93,0,-93.5);c.quadraticCurveTo(-7,-93,-11.5,-85);c.fill();
 c.strokeStyle=R.tenK;c.lineWidth=.8;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*2.6,-93+Math.abs(i)*.8);c.quadraticCurveTo(i*2.9,-98,i*1.7,-100.5);c.stroke()}
 // yüz
 for(const d of[-1,1]){el(c,d*4.3,-83,2.1,1.7,'#fff');el(c,d*4.3+.3,-83,1.15,1.35,'#17121f');c.strokeStyle='#17121f';c.lineWidth=.9;c.beginPath();c.moveTo(d*2,-84.3);c.quadraticCurveTo(d*4.6,-86,d*7,-84.2);c.stroke();c.lineWidth=1.1;c.beginPath();c.moveTo(d*2,-87.6+(d>0&&!o.mutlu?-1.4:0));c.quadraticCurveTo(d*5,-89.6,d*7.4,-87.4);c.stroke();el(c,d*11,-78,1.6,2.6,R.altin)}
 c.strokeStyle=R.tenK;c.lineWidth=1;c.beginPath();c.moveTo(-1.4,-79);c.quadraticCurveTo(0,-78,1.4,-79);c.stroke();
 c.fillStyle=R.nar;c.beginPath();if(o.mutlu){c.moveTo(-4,-76);c.quadraticCurveTo(0,-71,4,-76);c.quadraticCurveTo(0,-75,-4,-76)}else{c.moveTo(-3,-75);c.quadraticCurveTo(0,-77,3.4,-75.6);c.quadraticCurveTo(0,-73,-3,-75)}c.fill();
 // taç
 yol(c,[-9,-97,-10,-106,-4.5,-101,0,-110,4.5,-101,10,-106,9,-97],R.altin);el(c,0,-101,1.6,1.6,R.nar);
 // ön örgüler
 orgu(c,br(-1,-11,-86,U*.85,3),5,{altin:6});orgu(c,br(1,11,-86,U*.8,4),5,{altin:6});
 c.restore()}

/* petrol pompası */
function pompa(c,x,y,s,t,col){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=c.strokeStyle=col||'#120f22';c.lineWidth=5;c.beginPath();c.moveTo(-14,0);c.lineTo(0,-48);c.lineTo(14,0);c.stroke();c.fillRect(-50,-3,100,6);c.save();c.translate(0,-50);const a=Math.sin(t*1.6)*.28;c.rotate(a);c.lineWidth=7;c.beginPath();c.moveTo(-42,0);c.lineTo(40,0);c.stroke();c.beginPath();c.arc(36,2,15,-1.2,1.3);c.lineTo(36,2);c.fill();c.fillRect(-52,-8,16,20);c.restore();c.lineWidth=2;c.beginPath();c.moveTo(48,-46+Math.sin(a)*46);c.lineTo(48,0);c.stroke();c.restore()}
window.K={R,rng,el,yol,tuy,uzuv,kurt,asker,MEYVE,orgu,prenses,pompa};
})();
