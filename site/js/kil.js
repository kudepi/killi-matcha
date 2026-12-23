/* Kıl motoru: başlıklar kıllanır (imleçle taranır) + giriş sahnesindeki dönüşüm */
(function(){
const R=K.R,rng=K.rng,TAU=Math.PI*2,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a,b)=>v<a?a:v>b?b:v,ss=(a,b,v)=>{v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)},lp=(a,b,t)=>a+(b-a)*t;
const hx=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)),mix=(a,b,t)=>{a=hx(a);b=hx(b);return'rgb('+a.map((v,i)=>Math.round(lp(v,b[i],t))).join()+')'};
const fare={x:-9999,y:-9999};addEventListener('pointermove',e=>{fare.x=e.clientX;fare.y=e.clientY},{passive:true});
document.addEventListener('pointerleave',()=>{fare.x=fare.y=-9999});

/* yazı maskesinden kenar noktaları */
function kenar(w,h,ciz,adet,seed){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.fillStyle='#000';ciz(x);
 const d=x.getImageData(0,0,w,h).data,A=(i,j)=>i<0||j<0||i>=w||j>=h?0:d[(j*w+i)*4+3],P=[],r=rng(seed||7);
 for(let j=0;j<h;j+=1)for(let i=0;i<w;i+=1){if(A(i,j)<128)continue;const q=3,gx=A(i-q,j)-A(i+q,j),gy=A(i,j-q)-A(i,j+q),m=Math.hypot(gx,gy);if(m>150)P.push([i,j,gx/m,gy/m])}
 const S=[];const n=Math.min(adet,P.length);for(let i=0;i<n;i++){const p=P[(r()*P.length)|0];S.push({x:p[0],y:p[1],nx:p[2],ny:p[3],l:.45+r()*.8,f:r()*TAU,g:r(),ax:0,ay:0})}return S}
function kilCiz(c,S,boy,t,mx,my,renk,kal){for(let b=0;b<2;b++){c.beginPath();for(let i=b;i<S.length;i+=2){const s=S[i],g=cl((boy.k*1.35-s.g*.35),0,1);if(g<=0)continue;const L=boy.L*s.l*g;
 const dx=s.x-mx,dy=s.y-my,D=Math.hypot(dx,dy),et=D<90?(1-D/90)*1.5:0;s.ax+=((dx/(D||1))*et-s.ax)*.14;s.ay+=((dy/(D||1))*et-s.ay)*.14;
 const w=Math.sin(t*1.7+s.x*.02+s.f*.4)*.22,ux=s.nx+w+s.ax,uy=s.ny*.8+.42+s.ay;c.moveTo(s.x-s.nx,s.y-s.ny);c.quadraticCurveTo(s.x+s.nx*L*.5+w*2,s.y+s.ny*L*.5,s.x+ux*L*.9,s.y+uy*L*.9)}
 c.strokeStyle=renk[b];c.lineWidth=kal;c.lineCap='round';c.stroke()}}

function baslik(el){let cv=document.createElement('canvas'),S=null,b={k:0,L:0},gor=false,raf=0,PAD=44,t0=0,W,H,dpr;cv.className='kil-tuval';cv.setAttribute('aria-hidden','true');el.prepend(cv);
 function kurul(){const r=el.getBoundingClientRect();if(!r.width)return;dpr=Math.min(devicePixelRatio||1,2);W=Math.ceil(r.width+PAD*2);H=Math.ceil(r.height+PAD*2);cv.width=W*dpr;cv.height=H*dpr;cv.style.cssText='left:'+-PAD+'px;top:'+-PAD+'px;width:'+W+'px;height:'+H+'px';
  const st=getComputedStyle(el),fs=parseFloat(st.fontSize);b.L=cl(fs*.19,6,24);
  S=kenar(W,H,x=>{x.font=st.fontWeight+' '+st.fontSize+' '+st.fontFamily;x.textBaseline='alphabetic';const tw=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n;const rg=document.createRange();
   while(n=tw.nextNode()){const T=n.data;for(let i=0;i<T.length;i++){if(!T[i].trim())continue;rg.setStart(n,i);rg.setEnd(n,i+1);const q=rg.getBoundingClientRect(),m=x.measureText(T[i]);x.fillText(T[i],q.left-r.left+PAD,q.top-r.top+PAD+m.fontBoundingBoxAscent*(q.height/((m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)||q.height)))}}},cl(W*H/70,400,2600)|0,el.textContent.length);
  if(b.k>=1)tek()}
 const renk=()=>[getComputedStyle(el).color,el.dataset.kil||R.kurk];let rk=renk();
 function tek(){const c=cv.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);const r=el.getBoundingClientRect();kilCiz(c,S,b,performance.now()/1000,fare.x-r.left+PAD,fare.y-r.top+PAD,rk,1.25)}
 function don(t){raf=0;if(!gor||document.hidden||!S)return;const dt=Math.min(.05,(t-t0)/1000||.016);t0=t;b.k=Math.min(1,b.k+dt*.42);tek();if(!(sakin&&b.k>=1))raf=requestAnimationFrame(don)}
 new IntersectionObserver(e=>{gor=e[0].isIntersecting;if(gor&&!raf){t0=performance.now();raf=requestAnimationFrame(don)}},{rootMargin:'-8% 0px'}).observe(el);
 document.addEventListener('visibilitychange',()=>{if(gor&&!raf&&!document.hidden)raf=requestAnimationFrame(don)});
 kurul();let z;addEventListener('resize',()=>{clearTimeout(z);z=setTimeout(kurul,180)})}

/* Kıl endeksi çubukları */
function cubuk(cv){let gor=false,raf=0,k=0,t0=0,son='',V=[];
 function kur(){const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;cv.width=w*d;cv.height=h*d;V=[[.16,60],[.5,190],[1,430]].map((q,i)=>{const r=rng(i+3),a=[];const n=Math.round(q[1]*cl(w/700,.55,1.2)*2.4);for(let j=0;j<n;j++)a.push([r(),r(),r(),r()]);return[q[0],a]});son=w}
 function don(t){raf=0;if(!gor||document.hidden)return;const dt=Math.min(.05,(t-t0)/1000||.016);t0=t;k=Math.min(1,k+dt*.5);if(son!==cv.clientWidth)kur();const c=cv.getContext('2d'),d=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight;c.setTransform(d,0,0,d,0,0);c.clearRect(0,0,W,H);
  const e=1-Math.pow(1-k,3),r=cv.getBoundingClientRect(),mx=fare.x-r.left,my=fare.y-r.top,sat=H/3;
  V.forEach((v,i)=>{const y=i*sat+sat*.34,bh=sat*.42,bw=Math.max(8,(W-70)*v[0]*e),L=[7,18,38][i];c.lineCap='round';for(let b=0;b<3;b++){c.beginPath();for(let j=b;j<v[1].length;j+=3){const s=v[1][j],px=s[0]*bw,ust=s[1]<.5,uc=s[2]<.12,x=uc?bw:px,yy=uc?y+s[1]*bh:(ust?y+2:y+bh-2),l=L*(.5+s[3]*.8)*e,w=Math.sin(t/600+x*.03+s[2]*3)*.3;let ux=uc?1:.45+w,uy=uc?.35+w:(ust?-1:1);const D=Math.hypot(x-mx,yy-my);if(D<80){ux+=(x-mx)/D*(1-D/80)*1.6;uy+=(yy-my)/D*(1-D/80)*1.6}c.moveTo(x,yy);c.quadraticCurveTo(x+ux*l*.3,yy+uy*l*.7,x+ux*l,yy+uy*l+l*.3)}c.strokeStyle=[R.gece,R.kurkK,R.kurkA][b];c.lineWidth=1.7;c.stroke()}
   c.fillStyle=R.gece;c.fillRect(0,y,bw,bh);if(W<600){c.fillStyle=R.kopuk;c.font="400 20px 'Dela Gothic One'";c.textBaseline='middle';const m=['%30,08','%94','%340'][i];c.fillText(m,i?12:bw+22,y+bh/2+1)}});
  if(!(sakin&&k>=1))raf=requestAnimationFrame(don)}
 new IntersectionObserver(e=>{gor=e[0].isIntersecting;if(gor&&!raf){t0=performance.now();raf=requestAnimationFrame(don)}},{threshold:.2}).observe(cv)}

/* ---------- GİRİŞ: Patrik Cemal → kurt ---------- */
function giris(sec,cv){
 const FUR=[],r=rng(42),B=[R.kurkK,'#574A66',R.kurk,'#857589',R.kurkA];
 // yüz: insan ve kurt maskesinde nokta; yön: burundan dışa+aşağı
 for(let i=0;i<2700;i++){const a=r()*TAU,q=Math.sqrt(r()),x=Math.cos(a)*q,y=Math.sin(a)*q;const dk=Math.hypot(x*.95,(y-.32)*1.15);
  const goz=Math.hypot(Math.abs(x)-.38,(y+.1)*1.3)<.17;if(goz)continue;const ortada=dk<.36;
  let ux=x*1.1,uy=(y-.1)*.8+(y>-.3?.45:-.35);const m=Math.hypot(ux,uy)||1;
  FUR.push({b:'yuz',x,y,ux:ux/m,uy:uy/m,l:(ortada?9:20+q*q*44)*(.6+r()*.7),g:cl(1-q+.12*r()+(ortada?.12:0)-(y>.3?.15:0),0,1)*.75,c:ortada?3+(r()*2|0):(q>.9?(r()*2|0):(r()*4|0)),f:r()*TAU})}
 for(let i=0;i<900;i++){const x=(r()-.5)*2,y=r();FUR.push({b:'boyun',x,y,ux:x*.5,uy:.9,l:(24+r()*26),g:.15+r()*.35,c:r()*4|0,f:r()*TAU})}
 for(let i=0;i<420;i++){const a=r()*TAU,q=Math.sqrt(r());FUR.push({b:'el',x:Math.cos(a)*q,y:Math.sin(a)*q,ux:Math.cos(a)*.7-.3,uy:Math.sin(a)*.5+.6,l:14+r()*20,g:r()*.45,c:r()*4|0,f:r()*TAU})}
 const yildiz=[];for(let i=0;i<90;i++)yildiz.push([r(),r()*.6,r()*1.6+.6,r()*TAU]);
 let W,H,d,c=cv.getContext('2d'),p=0,hp=0,raf=0,gor=true,gx=0,gy=0,blink=0,yazi={},ulu=0,uludu=false;
 function kur(){d=Math.min(devicePixelRatio||1,innerWidth<700?1.6:1.75);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;yazi={}}
 function maskYazi(ad,fs){const k=ad+fs;if(yazi[k])return yazi[k];const L=ad.split('|'),f="400 "+fs+"px 'Dela Gothic One'",x=document.createElement('canvas').getContext('2d');x.font=f;const w=Math.ceil(Math.max(...L.map(q=>x.measureText(q).width)))+120,h=Math.ceil(fs*1.08*L.length+120);
  const ciz=q=>{q.font=f;q.textBaseline='alphabetic';L.forEach((s,i)=>q.fillText(s,60,60+fs*.86+i*fs*1.08))};return yazi[k]={S:kenar(w,h,ciz,Math.min(4200,w*h/42|0),3),ciz,w,h}}
 const eg=(pts)=>{c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++){const q=pts[i];q.length===6?c.bezierCurveTo(...q):q.length===4?c.quadraticCurveTo(...q):c.lineTo(q[0],q[1])}c.closePath()};
 const lpp=(a,b,t)=>a.map((q,i)=>q.map((v,j)=>lp(v,b[i][j],t)));
 const INS=[[-104,-60],[-108,20,-96,96,-50,132],[-24,152,24,152,50,132],[96,96,108,20,104,-60],[100,-150,-100,-150,-104,-60]];
 const KRT=[[-138,-52],[-168,30,-150,70,-92,112],[-56,150,56,150,92,112],[150,70,168,30,138,-52],[110,-158,-110,-158,-138,-52]];
 function adam(cx,cy,s,k,t,ul){c.save();c.translate(cx,cy);c.scale(s,s);const nef=Math.sin(t*1.6)*3,kk=ss(.25,.9,k),ten=mix('#EBBB96',R.kurk,ss(.2,.75,k)),tenK=mix('#CF9470',R.kurkK,ss(.2,.75,k)),om=lp(1,1.2,kk);
  const tit=(k>.25&&k<.93&&!sakin)?Math.sin(t*47)*2.2*Math.sin((k-.25)/.68*Math.PI):0;c.translate(tit,0);
  // omuzlar + gömlek
  c.save();c.translate(0,nef*.6);
  eg([[-250*om,470],[-262*om,250,-190*om,190,-66,168],[0,190,0,190,66,168],[190*om,190,262*om,250,250*om,470]]);c.fillStyle=mix('#C9DDE0','#8FA3AE',kk);c.fill();
  // gömlek yırtıkları → kürk
  if(kk>.02)for(const q of[[-196,268,-.5],[204,286,.4],[-150,350,.2],[172,372,-.3]]){c.save();c.translate(q[0]*om,q[1]);c.rotate(q[2]);c.scale(kk,kk);K.yol(c,[-30,-8,-12,-26,2,-12,20,-24,34,2,14,8,8,24,-10,10],R.kurkK);c.lineWidth=2.4;K.tuy(c,0,0,18,12,24,26,R.kurk,q[0]&7,0);c.restore()}
  // yelek
  c.fillStyle=R.yelek;eg([[-128*om,470],[-150*om,330,-140*om,250,-104,184],[-60,260],[0,330],[60,260],[104,184],[140*om,250,150*om,330,128*om,470]]);c.fill();
  c.strokeStyle='#8E5E18';c.lineWidth=5;c.beginPath();c.moveTo(-104,184);c.lineTo(-60,260);c.lineTo(0,330);c.lineTo(60,260);c.lineTo(104,184);c.moveTo(0,330);c.lineTo(0,470);c.stroke();
  for(let i=0;i<3;i++){const u=ss(.45+i*.1,.62+i*.1,k);if(u<1)K.el(c,14+u*(120+i*60),352+i*42-u*(150-i*30)+u*u*260,7,7,'#6A4410')}
  // yaka
  c.fillStyle=ten;eg([[-44,96],[-46,190],[0,268],[46,190],[44,96]]);c.fill();c.fillStyle=tenK;eg([[-44,118],[-20,160,20,160,44,118],[45,140],[0,176,0,176,-45,140]]);c.globalAlpha=.55;c.fill();c.globalAlpha=1;
  c.fillStyle=mix('#E3EFEF','#A9BAC2',kk);for(const q of[-1,1])K.yol(c,[q*44,132,q*112,176,q*64,232,q*8,262],c.fillStyle);
  c.restore();
  kurk('boyun',k,t,f=>[f.x*66,150+f.y*118+nef*.6]);
  // kafa
  c.save();c.translate(0,nef);c.rotate(Math.sin(t*.7)*.018-(1-kk)*.03);c.translate(0,-ul*22);
  // arka saç
  const sac=(x,y,q,cc)=>K.el(c,x,y,q,q*.92,cc);const S1=mix('#B98A2E','#8D6B3A',kk),S2='#D9A941',S3='#EFCB6B';
  for(const q of[[-96,-84,40],[96,-84,40],[-112,-30,27],[112,-30,27],[-60,-134,46],[60,-134,46],[0,-148,50]])sac(q[0],q[1],q[2],S1);
  // kulak
  for(const q of[-1,1]){const A=lpp([[q*100,-20],[q*126,-34],[q*122,14],[q*102,26]],[[q*62,-118],[q*128,-252],[q*146,-140],[q*138,-70]],kk);K.yol(c,A.flat(),kk>.3?R.kurkK:ten);const ic=lpp([[q*106,-14],[q*118,-22],[q*116,8],[q*106,14]],[[q*84,-128],[q*122,-214],[q*130,-140],[q*122,-96]],kk);K.yol(c,ic.flat(),mix('#CF9470','#B8798A',kk))}
  eg(lpp(INS,KRT,kk));c.fillStyle=ten;c.fill();
  // yanak gölgesi
  if(kk<.6){c.globalAlpha=(1-kk/.6)*.5;c.fillStyle='#E29F82';K.el(c,-62,38,22,13,'#E8A083');K.el(c,62,38,22,13,'#E8A083');c.globalAlpha=1}
  kurk('yuz',k,t,f=>[f.x*lp(100,146,kk),f.y*lp(132,140,kk)-8],1);
  // burun/ağız insan
  const ia=1-ss(.35,.6,k);if(ia>0){c.globalAlpha=ia;c.strokeStyle='#B97752';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(6,-22);c.quadraticCurveTo(20,26,8,34);c.quadraticCurveTo(-4,40,-12,32);c.stroke();
   c.strokeStyle='#8C3F35';c.lineWidth=6;c.beginPath();c.moveTo(-34,70);c.quadraticCurveTo(6,90,46,58);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(48,50);c.quadraticCurveTo(56,58,50,68);c.stroke();c.globalAlpha=1}
  // kurt burnu
  const kb=ss(.38,.85,k);if(kb>0){c.save();c.translate(0,46);c.scale(kb,kb);const ag=8+ul*46;
   eg([[-58,20],[-50,60+ag,50,60+ag,58,20]]);c.fillStyle='#5E1522';c.fill();if(ul>.1)K.el(c,0,44+ag*.4,24,10+ag*.24,R.nar);
   c.fillStyle='#fff';for(const q of[[-40,1.2],[-22,.8],[22,.8],[40,1.2]])K.yol(c,[q[0]-8,20,q[0]+8,20,q[0],20+24*q[1]],'#FFF8E2');
   eg([[-62,22],[-74,-30,-34,-54,0,-54],[34,-54,74,-30,62,22],[30,40,14,30,0,18],[-14,30,-30,40,-62,22]]);c.fillStyle=R.kurkA;c.fill();
   c.strokeStyle=R.kurkK;c.lineWidth=4;c.beginPath();c.moveTo(0,-14);c.lineTo(0,18);c.stroke();eg([[-30,-44],[-20,-58,20,-58,30,-44],[26,-20,8,-10,0,-10],[-8,-10,-26,-20,-30,-44]]);c.fillStyle='#17121F';c.fill();K.el(c,-10,-46,8,4,'#6a6078');
   c.fillStyle=R.kurkK;for(const q of[-1,1])for(let i=0;i<3;i++)K.el(c,q*(28+i*10),-6+((i*7)%11),2.4,2.4,R.kurkK);c.restore()}
  // gözler
  const kap=blink>0?1-Math.abs(blink-.5)*2:0,ey=lp(-22,-30,kk),ex=lp(40,54,kk);for(const q of[-1,1]){c.save();c.translate(q*ex,ey);c.rotate(q*lp(0,-.28*-1,kk));c.scale(1,1-kap*.92);eg([[-23,2],[-12,-15,12,-15,23,1],[12,13,-12,13,-23,2]]);c.fillStyle=mix('#FFFFFF','#FFD84A',ss(.3,.6,k));c.fill();c.save();c.clip();
   K.el(c,gx*7,gy*5-1,10.5,10.5,mix('#3E7F8C','#E07B12',ss(.3,.6,k)));K.el(c,gx*7,gy*5-1,lp(5.2,3.2,kk),lp(5.2,10,kk),'#17121F');K.el(c,gx*7-3,gy*5-5,2.4,2.4,'#fff');
   if(kk<.8){c.fillStyle=ten;c.globalAlpha=1-kk;c.fillRect(-26,-20,52,q>0?10:13);c.globalAlpha=1}c.restore();c.strokeStyle='#2A1B25';c.lineWidth=4;c.beginPath();c.moveTo(-24,3);c.quadraticCurveTo(0,-19,24,1);c.stroke();c.restore();
   // kaş
   c.strokeStyle=mix('#A87A2C','#241B30',kk);c.lineWidth=lp(8,17,kk);c.lineCap='round';c.beginPath();const kal=q>0?(1-kk)*-14:0;c.moveTo(q*lp(18,20,kk),lp(-50,-46,kk));c.quadraticCurveTo(q*lp(44,52,kk),lp(-64,-66,kk)+kal,q*lp(66,88,kk),lp(-48,-72,kk)+kal*.4);c.stroke()}
  // ön bukleler
  const bk=[[-86,-100,30],[-58,-122,32],[-24,-132,33],[14,-134,33],[50,-124,32],[82,-102,30],[-100,-64,20],[100,-66,20],[-38,-104,20],[30,-106,19]];
  bk.forEach((q,i)=>{const x=q[0]*lp(1,1.1,kk),y=q[1]*lp(1,1.06,kk)-ss(.4,1,k)*8,z=q[2];sac(x,y,z,i%3?S2:S3);c.strokeStyle=i%3?'#B98A2E':'#D9A941';c.lineWidth=3.4;c.beginPath();c.arc(x+2,y+1,z*.58,.3+i,4.3+i);c.stroke();c.beginPath();c.arc(x,y,z*.27,1+i,4.6+i);c.stroke()});
  c.restore();
  // el + fincan
  const dok=ss(.55,.85,k);c.save();c.translate(-176,300+nef*1.6+dok*22);c.rotate(-.06-dok*.75);
  c.save();c.translate(22,-8);K.el(c,0,40,78,12,'#2C7F86');K.el(c,0,37,60,8,'#3FA0A6');c.fillStyle='#3FA0A6';eg([[-50,-34],[-48,26,-26,36,0,36],[26,36,48,26,50,-34]]);c.fill();c.strokeStyle='#3FA0A6';c.lineWidth=9;c.beginPath();c.arc(56,-6,17,-1.4,1.7);c.stroke();K.el(c,0,-34,50,11,'#2C7F86');K.el(c,0,-33,43,8,dok>.6?'#2C7F86':R.matcha);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-36,-16,7,34);
  c.restore();
  c.restore();
  if(dok>.05&&dok<1){c.fillStyle=R.matcha;for(let i=0;i<14;i++){const u=(dok*1.4+i*.071)%1;K.el(c,-214-u*40-i*2,290+u*u*280,9*(1-u*.6),13*(1-u*.5),R.matcha)}}
  // parmaklar
  c.save();c.translate(-196,322+nef*1.6);for(let i=0;i<4;i++){c.save();c.translate(i*7,i*17-12);c.rotate(-.12);c.fillStyle=ten;c.beginPath();c.roundRect(-26,-9,64,18,9);c.fill();if(kk>.1)K.yol(c,[36,-7,36+30*kk,1,36,7],'#EDE3D0');c.restore()}c.fillStyle=ten;c.beginPath();c.roundRect(-50,-22,48,86,20);c.fill();c.restore();
  kurk('el',k,t,f=>[-216+f.x*30,332+f.y*48+nef*1.6]);
  c.restore()}
 function kurk(b,k,t,yer,yuz){const kk=ss(.12,1,k);if(kk<=0)return;c.lineCap='round';for(let ci=0;ci<5;ci++){c.beginPath();for(const f of FUR){if(f.b!==b||f.c!==ci)continue;const g=cl((kk*1.5-f.g)/.55,0,1);if(g<=0)continue;const q=yer(f),L=f.l*g*(2-g),w=Math.sin(t*2.1+q[0]*.018+f.f*.5)*.16;let ux=f.ux+w,uy=f.uy;
   const dx=q[0]-hmx,dy=q[1]-hmy,D=dx*dx+dy*dy;if(D<9000){const e=(1-D/9000)*1.3,m=Math.sqrt(D)||1;ux+=dx/m*e;uy+=dy/m*e}
   c.moveTo(q[0],q[1]);c.quadraticCurveTo(q[0]+ux*L*.55,q[1]+uy*L*.4,q[0]+ux*L,q[1]+uy*L)}c.strokeStyle=B[ci];c.lineWidth=yuz?3:3.4;c.stroke()}}
 let hmx=-1e5,hmy=0,flas=0,once=true;
 const DAG=[[.62,.05,5,.9],[.76,.07,9,1.6],[.88,.05,14,2.6]].map((q,i)=>{const n=[];const z=rng(i*9+4);for(let j=0;j<=40;j++)n.push(z());return[q,n]});
 function dag(i,renk,kay){const[q,n]=DAG[i],mb=W<760,N=Math.round(cl(W/(i===0?52:i===1?64:88),7,40)),ta=i===2?(mb?.76:.93):q[0];c.fillStyle=renk;c.beginPath();c.moveTo(0,H);for(let j=0;j<=N;j++){const z=n[(j*7)%41],x=(j+(z-.5)*.7)/N*(W+220)-20-kay,y=H*(ta-(j%2?q[1]:q[1]*.12)*(.35+z*1.1)*(mb?.8:1)-(i===0?Math.exp(-Math.pow((j/N-.74)/.15,2))*(mb?.2:.27):0));c.lineTo(x,y)}c.lineTo(W+260,H);c.fill()}
 function ciz(t){const mob=W<760,k=ss(.24,.86,p),gc=ss(.08,.34,p),fl=flas;
  c.setTransform(d,0,0,d,0,0);
  // gök bantları
  const G=['#DCE8B8','#CFE0A4','#C2D68F'],N=['#171330',R.gece,R.gece2];for(let i=0;i<3;i++){c.fillStyle=mix(G[i],N[i],gc);c.fillRect(0,H*i*.26,W,H)}
  if(gc>.4){c.fillStyle=R.ay;for(const y of yildiz){c.globalAlpha=(gc-.4)*1.5*(.5+.5*Math.sin(t*1.3+y[3]));c.fillRect(y[0]*W,y[1]*H,y[2],y[2])}c.globalAlpha=1}
  const cx=mob?W*.5:W*.7,s=mob?Math.min(W/560,H/1250):Math.min(H/860,W/1350),cy=mob?H*.51:H*.47;
  // ay
  const ar=(mob?W*.46:Math.min(H*.42,W*.3)),ay=lp(H*1.25,mob?H*.44:H*.44,ss(.1,.5,p)),ax=cx+(mob?0:30);c.fillStyle=mix('#F3F6DC',R.ay,gc);c.beginPath();c.arc(ax,ay,ar,0,TAU);c.fill();c.fillStyle='rgba(214,190,120,.42)';for(const q of[[-.4,-.5,.16],[.55,-.42,.1],[.66,.2,.17],[-.7,.12,.12],[.1,-.78,.08]]){c.beginPath();c.arc(ax+q[0]*ar,ay+q[1]*ar,q[2]*ar,0,TAU);c.fill()}
  dag(0,mix('#A9C46F','#3A2F66',gc),p*30);K.pompa(c,W*(mob?.13:.46),H*(mob?.62:.79),H/(mob?1200:900),t,mix('#7D9A48','#241D48',gc));K.pompa(c,W*.94,H*(mob?.6:.76),H/1300,t+2,mix('#7D9A48','#241D48',gc));
  dag(1,mix('#8FB04C','#2A2352',gc),p*70);
  adam(cx,cy,s,k,t,ulu);
  dag(2,mix('#6F9136','#120F26',gc),p*140);
  // başlık (kıllanır)
  const fs=mob?Math.min(W*.15,70):Math.min(W*.082,H*.155,132),ilk=p<.63,ad=ilk?'Patrik|Cemal':'Kurt|adam',M=maskYazi(ad,fs),tx=(mob?W*.055:W*.06)-60,ty=(mob?H*.1:H*.2)-60,ren=mix(R.matchaK,R.ay,gc);
  c.save();c.translate(tx,ty);if(!ilk){const z=1+.12*(1-ss(.63,.68,p));c.scale(z,z)}const bk=ss(.2,.9,p);
  if(bk>0)kilCiz(c,M.S,{k:bk,L:fs*(ilk?.24:.36)},t,fare.x-tx,fare.y-ty,[ilk?ren:R.kurkA,R.kurk],mob?1.1:1.6);c.fillStyle=ren;M.ciz(c);c.restore();
  if(fl>0){c.fillStyle='rgba(246,231,180,'+fl*.85+')';c.fillRect(0,0,W,H)}}
 function don(ms){raf=0;if(!gor||document.hidden)return;const t=ms/1000,q=sec.getBoundingClientRect();hp=cl(-q.top/(q.height-innerHeight),0,1);p+=(hp-p)*(sakin?1:.12);
  const mob=W<760,cx=mob?W*.5:W*.7,cy=mob?H*.51:H*.47,s=mob?Math.min(W/560,H/1250):Math.min(H/860,W/1350);if(fare.x>-999){gx+=(cl((fare.x-cx)/300,-1,1)-gx)*.1;gy+=(cl((fare.y-cy)/300,-1,1)-gy)*.1}hmx=(fare.x-cx)/s;hmy=(fare.y-cy)/s;
  if(blink>0)blink=Math.max(0,blink-.07);else if(Math.random()<.006)blink=1;
  if(p>.9&&!uludu){uludu=true;ulu=.01;window.Ses&&Ses.cal('uluma')}if(p<.8)uludu=false;const hedef=p>.9?.55+.45*Math.max(0,Math.sin(t*1.1)):0;ulu+=(hedef-ulu)*.06;
  {const il=p<.63;if(il!==once){once=il;if(!sakin)flas=1}flas=Math.max(0,flas-.045)}sec.style.setProperty('--p',p.toFixed(4));sec.dataset.ev=p<.13?0:p<.34?1:p<.63?2:p<.86?3:4;ciz(t);raf=requestAnimationFrame(don)}
 new IntersectionObserver(e=>{gor=e[0].isIntersecting;if(gor&&!raf)raf=requestAnimationFrame(don)}).observe(sec);document.addEventListener('visibilitychange',()=>{if(gor&&!raf&&!document.hidden)raf=requestAnimationFrame(don)});
 kur();let z;addEventListener('resize',()=>{clearTimeout(z);z=setTimeout(kur,120)})}
window.Kil={baslik,cubuk,giris};
})();
