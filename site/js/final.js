/* FİNAL: Gabar'ın zirvesi. window.Final.kur(kap,{oyunKazandi}) */
(function(){
'use strict';
const K=window.K,R=K.R,TAU=Math.PI*2;
const BAS="'Dela Gothic One','Arial Black',sans-serif",GOV="'Instrument Sans Variable','Instrument Sans',system-ui,sans-serif";
const ses=a=>{try{window.Ses&&Ses.cal(a)}catch(e){}};
const AZ=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
const lerp=(a,b,u)=>a+(b-a)*u,kis=(v,a,b)=>v<a?a:v>b?b:v,yum=u=>u*u*(3-2*u);
const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const kar=(a,b,u)=>{if(u<=0)return a;const p=hex(a),q=hex(b);return'rgb('+p.map((v,i)=>Math.round(lerp(v,q[i],u))).join(',')+')'};

/* ————— metin ————— c:[cevap, sonraki] ; sonraki '!x' ise son */
const D={
 giris:{s:'Kurtarmaya mı geldin, kiraya zam yapmaya mı?',c:[['Seni kurtarmaya geldim.','kurtar'],['Zam mı? Ben kiracı bile değilim.','ecri'],['Yanlış dağa çıktım galiba.','yanlis']]},
 yine:{s:'Yine mi sen? Randevu aldın mı?',c:[['Kurtarma için gelmiştim.','kurtar'],['Kiralık yer soracaktım.','ecri'],['Sistem randevu vermiyor.','sistem']]},
 sistem:{s:'Vermez. Randevuları gece üçte bir yazılım topluyor. O yazılım da benim.',c:[['Bu dağ gerçekten senin mi?','tapu'],['Tamam, evrakla geldim.','evrak']]},
 torpil:{s:'Oyunu geçmeden aşağı kaydırıp gelmişsin. Torpil mi var?',c:[['Var. Dayım yukarıda tanıdık.','dayi'],['Yok, mülakatla geldim.','mulakat'],['Kaydırdım, yasak mı?','garanti']]},
 dayi:{s:'Yukarısı burası. Dayını tanımıyorum.',c:[['O zaman seni kurtarmaya geldim.','kurtar'],['Dayım başka dağdaymış.','yanlis']]},
 mulakat:{s:'Yazılıdan kaç aldın? Doksan sekizse geçmiş olsun. Altmış birler aşağıda nöbet tutuyor.',c:[['Kuru meyveler mi?','ordu'],['Ben prenses kurtaracaktım.','kurtar']]},
 garanti:{s:'Değil. Geçiş garantisi vermişler. Oyunu geçmesen de parası senden kesildi.',c:[['Bari prensesi kurtarayım.','kurtar'],['İtiraz ediyorum.','itiraz']]},
 kurtar:{s:'Kimden? Dağın tapusu bende.',tapu:1,c:[['Aşağıdaki ordu seni tutmuyor mu?','ordu'],['Petrol de mi senin?','petrol'],['Tapuyu bir göreyim.','tapu']]},
 yanlis:{s:'Dağ doğru, masal yanlış. Bu kulede tutsak yok, malik var.',tapu:1,c:[['Malik derken?','tapu'],['O zaman o ordu kimin?','ordu']]},
 ecri:{s:'Dağda durana ecrimisil işler. Dört dakikadır kiracısın.',tapu:1,c:[['Kaç para bu kira?','kira'],['Belgen var mı?','tapu'],['İtiraz ediyorum.','itiraz']]},
 tapu:{s:'Cinsi: kayalık, manzaralı, kaçak. Üç imar affı gördü, dördüncüye gün sayıyor.',tapu:1,c:[['Petrol de tapuya dâhil mi?','petrol'],['Bu tapu şaibeli. İtiraz ediyorum.','itiraz'],['Boş yerin var mı?','kira']]},
 ordu:{s:'O ordu benim. Özel güvenlik. Üç aylık sözleşmeli, hepsi mülakatla.',c:[['Kayısıya mülakatta ne sordun?','kayisi'],['Ben onların yarısını ıslattım.','islak'],['Ordun varsa niye bana kapı açtın?','evrak']]},
 kayisi:{s:'“Kaç yıldır kurusun?” dedim. Yazılı birincisi üzümdü. Mülakatta buruşuk bulundu.',c:[['Liyakat bu mu?','petrol'],['Beni de al.','evrak']]},
 islak:{s:'Gördüm. Tazminatlarını sana fatura ettim. Nem kalemi ayrıca.',c:[['Asgari ücretliyim, ödeyemem.','asgari'],['Bu faturaya itiraz ediyorum.','itiraz']]},
 asgari:{s:'36.521 lira. Bugün açıklandı, yarın eridi. Bende o paraya ancak gölge tutulur.',c:[['Gölge kaç metrekare?','kira'],['Taksit yapsak?','koal'],['Kurtarayım, sayışalım.','evrak']]},
 petrol:{s:'Günde seksen beş bin varil çıkıyor. Payıma müjde düştü.',c:[['Hiç mi para vermediler?','pay'],['Pompada niye ucuzlamadı?','vergi']]},
 pay:{s:'Pay vermediler, kira aldım. Yüz seksen dört kuyu. Sallandıkça yazıyor.',c:[['Bana da bir köşe kirala.','kira'],['Yine de kurtarayım seni.','evrak'],['Bu düzene ortak olayım.','koal']]},
 vergi:{s:'Petrol yerli, fiyatı yabancı, vergisi aile yadigârı.',c:[['Kaçalım buradan, kurtarayım seni.','evrak'],['Bunu birlikte düzeltelim.','koal'],['Seni şikâyet edeceğim.','sikayet']]},
 evrak:{s:'Kurtarma evrakı: e-imza, ikametgâh, sabıka kaydı, kurtarma ehliyeti. Eksiksiz.',c:[['E-imzam var, sürücüsü kurulmuyor.','eimza'],['Sabıkam temiz. Ayın on dördüne kadar.','sabika'],['Kurtarma ehliyeti ne ya?','ehliyet']]},
 eimza:{s:'Kimseninki kurulmuyor. Güvenliği oradan geliyor. İkametgâh?',c:[['Kovuk. Kira kontratım yok.','kira'],['Bu evrakı kim uydurdu? Şikâyetçiyim.','sikayet'],['Onu geç, ehliyete bakalım.','ehliyet']]},
 sabika:{s:'On beşinde kıllanıyorsun, biliyorum. Bu memlekette maaş günü herkes kıllanıyor.',c:[['Yani suç değil mi?','karar'],['O zaman ehliyete geçelim.','ehliyet']]},
 ehliyet:{s:'B sınıfı kedi kurtarır. Prenses, dağ ve ekonomi ayrı sınıf. Sende hangisi var?',c:[['Bende yelek var.','karar'],['Kursu nerede bunun?','kurs']]},
 kurs:{s:'Dört yıl, örgün. Örgün benim, kontenjanım dolu. Seni açığa yazarım.',c:[['Yaz. Diplomam olsun.','!acik'],['Mezun olunca iş var mı?','is'],['Okumadan halletsek?','koal']]},
 is:{s:'Yapay zekâ kurtarmaya başladı. Ama diploman duvarda güzel durur.',c:[['Duvarım da yok. Yaz gitsin.','!acik'],['Duvarı kiralasak?','kira']]},
 karar:{s:'Evrakın eksik, tüyün her yerde. Açık konuş, ne istiyorsun?',c:[['Kalacak yer. Aşağıda kiralar uçtu.','kira'],['Dağı birlikte yönetelim.','koal'],['Seni üst makama bildireceğim.','sikayet']]},
 kira:{s:'Kovuk, 1+0, rüzgâr dâhil. Kirası bir asgari ücret. Açgözlü değilim, endeksliyim.',c:[['Tuttum.','!kiraci'],['Bu fahiş! Şikâyet ederim.','sikayet'],['Kira yerine ittifak versem?','koal']]},
 itiraz:{s:'Mahkeme üç günde karar verir. Beğenmezsen üç yıl sonra aynısını bir daha verir.',c:[['Versin. Bu tırmanış baştan usulsüz.','!butlan'],['Vazgeçtim, evraka bakalım.','evrak']]},
 sikayet:{s:'Kime? Yukarıya mı? Yukarısı benim. Rakıma bak.',c:[['Daha da yukarısı var.','!kayyum'],['Haklısın. Ortak olalım.','koal'],['O zaman mahkemeye giderim.','itiraz']]},
 koal:{s:'İttifak diyorsun. Masaya ne getiriyorsun?',c:[['Matbirano. Formülü bende.','matb'],['Diş, tırnak, bir de yelek.','bakan'],['Yüzde üç oy.','uc']]},
 matb:{s:'Matcha, americano, bira. O üçü bir bardakta durduysa biz de dururuz.',c:[['Protokolü imzalayalım.','!koalisyon'],['Önce bakanlığımı söyle.','bakan']]},
 uc:{s:'Yüzde üçle kimse seçilmez. Ama herkesi seçtirmezsin. Değerlisin.',c:[['O zaman imza.','!koalisyon'],['Bakanlık da isterim.','bakan']]},
 bakan:{s:'Nem ve Kıl İşleri Bakanı ol. Bütçen yok. Makam araban üç tane.',c:[['İtibardan tasarruf olmaz. Kabul.','!koalisyon'],['Araba istemem, ev isterim.','kira']]}
};
const SON={
 kiraci:{b:'Kiracı oldun',m:'Prensesi kurtarmaya çıktın, 1+0 kovuk tuttun. Depozito üç kira, komisyonu kayısı aldı. Zam günü ayın 15’i, sen zaten kıllanıyorsun.',f:'Çamaşırını örgüme asma.'},
 kayyum:{b:'Kayyum atandı',m:'Tahta takım elbiseli bir kuru incir oturdu. İlk icraatı koltuğu değiştirmek, ikincisi pompaları bacanağına vermek oldu. Seni şikâyetin için tebrik edip dağdan attı.',f:'Dert etme. Bir nemli güne bakar.'},
 butlan:{b:'Mutlak butlan',m:'Tırmanışın yok hükmünde. Zirveye hiç çıkmadın, bu konuşma hiç olmadı. Dizlerin yine de ağrıyacak.',f:'Seni tanımıyorum. Hukuken.'},
 acik:{b:'Açığa yazıldın',m:'Kurtarma ve Kurtarılma Ön Lisans Programı, uzaktan. Harcı yattı, kitabı gelmedi, sınav yerin ülkenin öbür ucu. İlk soru şu: “Kurtarılmak istiyor mu diye sordunuz mu?”',f:'Kopya çekme. O da bende.'},
 koalisyon:{b:'Koalisyon',m:'Masaya oturdunuz, kayısı gözlemci. İlk toplantıdan tarihî karar çıktı: ikinci toplantı. Muhalefet hemen bölünüp yeni parti kurdu, adını da Yeni koydu.',f:'Masadan kalkan örgüme basmasın.'},
 dokuz:{b:'Dokuz saat',gizli:1,m:'Üç kere çektin, örgü çözüldü. Geçtin başına, baştan örüyorsun. Yedinci saatte canı sıkıldı, o da seni ördü.',f:'Sıkı tut. Gevşek iş istemem.'}
};
const SIRA=['kiraci','kayyum','butlan','acik','koalisyon','dokuz'];
const LAF=['Örgüye dokunma. Dokuz saat sürdü.','Çekme. Zil değil o.','Dokuz saat oturdum ben buna. Sen bir diziyi bitiremiyorsun.','O masal başka kulede. Burası asansörlü.','İşçiliği yeniden değerlendi: yüzde 27,83. Elini ona göre uzat.','Ustam vize randevusundan zor bulunuyor. Çek elini.','Yeleğini sen mi ördün? Hazır aldın. Belli.','Müzede de böyle misin sen?','Tek tel oynarsa dokuz saati sen oturursun.','Halat değil, emek. İkisini de tanımıyorsun.','Bunun sigortası var. Seninki var mı?'];
const IKINCI='İki etti. Üçüncüde eline tarak veririm.';

const CSS=`
.fn{position:relative;width:100%;height:100vh;min-height:660px;max-height:1100px;overflow:hidden;background:${R.gece2};color:${R.gece};font-family:${GOV};isolation:isolate}
.fn *{box-sizing:border-box}
.fn canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fn-d{position:absolute;left:4vw;top:50%;transform:translateY(-50%);width:min(39vw,600px);z-index:2;pointer-events:none}
.fn-d>*{pointer-events:auto}
.fn-kim{display:inline-block;margin:0;background:${R.altin};color:${R.gece};font-weight:700;font-size:15px;line-height:1;padding:8px 12px}
.fn-s{margin:0 0 26px;font-family:${BAS};font-weight:400;font-size:clamp(25px,2.65vw,42px);line-height:1.47;outline:none;text-wrap:balance}
.fn-s span{background:${R.kopuk};padding:0 .36em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.fn-c{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
.fn-c li{margin:0;padding:0;max-width:100%}
.fn button{font:600 18px/1.3 ${GOV};border:0;border-radius:0;margin:0;cursor:pointer;text-align:left}
.fn-b{display:flex;align-items:stretch;background:${R.gece};color:${R.kopuk};padding:0;min-height:50px;transition:transform .16s,background .16s,color .16s}
.fn-b i{font:400 18px/1 ${BAS};background:${R.matcha};color:${R.gece};width:44px;flex:none;display:grid;place-items:center}
.fn-b b{font-weight:600;padding:12px 18px;align-self:center}
.fn-b:hover,.fn-b:focus-visible{background:${R.kayisi};color:${R.gece};transform:translateX(12px)}
.fn-b:active{transform:translateX(20px)}
.fn button:focus-visible{outline:4px solid ${R.kopuk};outline-offset:2px}
.fn-h{margin:0 0 14px;font-family:${BAS};font-weight:400;font-size:clamp(38px,5vw,80px);line-height:1.46;outline:none}
.fn-h span{background:${R.nar};color:${R.kopuk};padding:0 .22em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.fn-m{margin:0;background:${R.kopuk};padding:16px 20px;font-size:19px;line-height:1.45;font-weight:500;max-width:32em}
.fn-f{margin:0 0 16px;background:${R.altin};padding:11px 20px;font-size:17px;line-height:1.35;font-weight:700;max-width:32em;width:fit-content}
.fn-alt{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center}
.fn-say{background:${R.gece};color:${R.kopuk};padding:10px 14px;font-weight:600;font-size:16px;display:flex;gap:12px;align-items:center;min-height:50px;margin:0}
.fn-b[data-g="*"]{background:${R.matcha};color:${R.gece}}.fn-b[data-g="*"]:hover,.fn-b[data-g="*"]:focus-visible{background:${R.kayisi}}
.fn-hal{display:flex;gap:5px}
.fn-hal u{width:11px;height:20px;border:3px solid #6A5F92;border-radius:50%;display:block}
.fn-hal u.v{border-color:${R.altin};background:${R.altin}}
.fn-laf{position:absolute;z-index:3;margin:0;background:${R.nar};color:${R.kopuk};font:400 clamp(16px,1.5vw,23px)/1.3 ${BAS};padding:12px 16px;max-width:290px;visibility:hidden;pointer-events:none}
.fn-laf.a{visibility:visible;animation:fnlaf .24s cubic-bezier(.2,1.6,.4,1)}
.fn-giz{position:absolute;right:16px;bottom:16px;z-index:4;background:${R.altin};color:${R.gece};padding:12px 16px;opacity:0;pointer-events:none}
.fn-giz:focus{opacity:1}
.fn-gir>*{animation:fngir .38s cubic-bezier(.2,.8,.2,1) both}
.fn-gir .fn-c li{animation:fngir .32s cubic-bezier(.2,.8,.2,1) both}
.fn-gir .fn-c li:nth-child(1){animation-delay:.16s}.fn-gir .fn-c li:nth-child(2){animation-delay:.23s}.fn-gir .fn-c li:nth-child(3){animation-delay:.3s}
@keyframes fngir{from{clip-path:inset(-10% 100% -10% -10%);transform:translateX(-26px)}to{clip-path:inset(-10% -10% -10% -10%);transform:none}}
@keyframes fnlaf{from{transform:scale(.6) rotate(-4deg)}to{transform:none}}
@media (max-width:819px){
 .fn{height:92vh;min-height:680px;max-height:900px}
 .fn-d{left:14px;right:14px;width:auto;top:auto;bottom:16px;transform:none}
 .fn-kim{font-size:14px;padding:6px 10px}
 .fn-s{font-size:clamp(20px,5.7vw,30px);line-height:1.47;margin-bottom:14px}
 .fn button{font-size:16px}.fn-c{gap:6px}.fn-b{min-height:46px}.fn-b i{width:38px;font-size:16px}.fn-b b{padding:10px 13px}
 .fn-h{font-size:clamp(31px,9.6vw,54px);margin-bottom:8px}
 .fn-m{font-size:15.5px;line-height:1.4;padding:12px 14px}.fn-f{font-size:15px;padding:9px 14px;margin-bottom:10px}
 .fn-alt{gap:6px}.fn-say{font-size:14px;min-height:46px;padding:8px 11px;gap:8px}.fn-hal u{width:9px;height:16px;border-width:2.5px}.fn-hal{gap:3px}
 .fn-laf{font-size:16px;padding:9px 12px;max-width:none}
}
@media (prefers-reduced-motion:reduce){.fn *{animation:none!important;transition:none!important}}
`;

function kur(kap,ops){
 ops=ops||{};const kazandi=()=>{try{return ops.oyunKazandi?!!ops.oyunKazandi():true}catch(e){return true}};
 if(!document.getElementById('fn-css')){const s=document.createElement('style');s.id='fn-css';s.textContent=CSS;document.head.appendChild(s)}
 const kok=document.createElement('div');kok.className='fn';kok.setAttribute('role','group');kok.setAttribute('aria-label','Gabar zirvesi: Prenses Örgün ile konuşma');
 kok.innerHTML='<canvas aria-hidden="true"></canvas><div class="fn-d"></div><p class="fn-laf" role="status"></p><button type="button" class="fn-giz">Örgüyü çek (tavsiye edilmez)</button>';
 kap.appendChild(kok);
 const cv=kok.querySelector('canvas'),c=cv.getContext('2d'),dv=kok.querySelector('.fn-d'),lafEl=kok.querySelector('.fn-laf'),giz=kok.querySelector('.fn-giz');
 let az=AZ();

 /* ————— durum ————— */
 let dprUst=2,yavas=0,W=0,H=0,mob=false,S=3,px=0,ly=0,L=0,wx=0,wy=0,ws=1.8,gx=0,gy=0,sr=0;
 let t=20,dugum=null,son=null,sonT=0,tapu=0,cekis=0,lafI=0,lafT=0,kizgin=0,kurtT=0,basladi=false,tur=0;
 let gorulen=[];try{gorulen=(JSON.parse(localStorage.getItem('gabar_sonlar')||'[]')||[]).filter(k=>SON[k])}catch(e){}
 const P={x:0,y:0,s:1,otur:1};          /* prensesin anlık yeri */

 function boyut(){const r=kok.getBoundingClientRect();if(!r.width)return;const d=Math.min(window.devicePixelRatio||1,dprUst);W=r.width;H=r.height;mob=W<820;
  cv.width=Math.round(W*d);cv.height=Math.round(H*d);c.setTransform(d,0,0,d,0,0);
  if(mob){S=kis(H*.00255,1.65,2.25);px=W*.57;ly=H*.385;L=Math.min(W*.37,210);wx=W*.14;wy=H*.475;ws=S*.56}
  else{S=kis(Math.min(H*.0032,W*.0024),2,3.4);px=W*.715;ly=H*.49;L=Math.min(W*.15,H*.26);wx=W*.505;wy=H*.87;ws=S*.72}
  gx=px;gy=ly-S*62;sr=mob?Math.min(W*.42,S*92):Math.min(S*112,H*.4);
  P.x=px;P.y=ly-16*S;P.s=S;P.otur=1;orguKur()}

 /* ————— örgü fiziği (verlet) ————— */
 let OR=[];const DUG=24;
 const hedefP=()=>son==='kayyum'?{x:px+L*(mob?.86:1.02),y:ly,s:S*.84,otur:0}:{x:px,y:ly-16*S,s:S,otur:1};
 function orguKur(){OR=[];const r=K.rng(11);
  /* [baş x, baş y, kaya üstü x (L cinsinden), sarkma, ön mü] */
  const T=[[-9,-90,-1.0,.62,0],[-4,-95,-.68,.96,0],[4,-95,.7,.88,0],[9,-90,1.02,.7,0],[-11,-88,-.4,.8,1],[-12,-84,-.86,.8,1],[12,-84,.88,1,1],[11,-88,.42,.72,1]];
  const alt=(mob?H*.2:H*.45);
  for(let i=0;i<T.length;i++){const q=T[i],ax=P.x+q[0]*P.s,ay=P.y+q[1]*P.s,hx=px+q[2]*L,hy=ly+2*S,ilk=Math.hypot(hx-ax,hy-ay)*1.025,sark=alt*(q[3]+.12),sg=(ilk+sark)/(DUG-1),g=kis(Math.round(ilk/sg),3,DUG-6),n=[];
   for(let k=0;k<DUG;k++){let x,y;if(k<=g){const u=k/g;x=lerp(ax,hx,Math.pow(u,.8));y=lerp(ay,hy,Math.pow(u,1.15))}else{x=hx;y=hy+(k-g)*sg}n.push({x,y,ox:x,oy:y})}
   OR.push({bx:q[0],by:q[1],kx:q[2],on:q[4],g,sg,n,faz:r()*6,w:(6+r()*1.3)*S,tut:-1})}
  if(az)for(let k=0;k<200;k++)adim(1/60)}
 let fx=-999,fy=-999,fvx=0,fvy=0,tutan=null,cekildi=false,tutX=0,tutY=0,sarsX=0;
 function adim(dt){const sak=az?.15:1,es=(.55+.45*Math.sin(t*.37)+.35*Math.sin(t*.91+1))*sak,h=dt*dt;
  const bg=son==='kayyum'?0:1;
  for(let i=0;i<OR.length;i++){const o=OR[i],n=o.n,ax=P.x+o.bx*P.s+sarsX,ay=P.y+o.by*P.s;
   for(let k=1;k<DUG;k++){const p=n[k],u=k/(DUG-1),vx=(p.x-p.ox)*.982,vy=(p.y-p.oy)*.982;p.ox=p.x;p.oy=p.y;
    const s=k>o.g?1:.15,ru=(es*260+Math.sin(t*1.9+o.faz-u*6.5)*430*sak+Math.sin(t*3.7+o.faz*2-u*9)*70*sak)*s*(.35+u);
    p.x+=vx+ru*h*(H/900);p.y+=vy+(1500+Math.sin(t*2.3+o.faz-u*6)*180*sak*s)*h*(H/900);
    /* fare itişi */
    if(!tutan&&fx>-900){const dx=p.x-fx,dy=p.y-fy,m=Math.hypot(dx,dy),Y=mob?46:74;if(m<Y&&m>.1){const kv=(1-m/Y);p.x+=dx/m*kv*2.6+fvx*kv*.05;p.y+=dy/m*kv*1.2+fvy*kv*.03}}}
   const hx=px+o.kx*L,hy=ly+2*S;
   for(let it=0;it<14;it++){n[0].x=ax;n[0].y=ay;
    if(bg){const q=n[o.g],y=o===tutan?.05:.35;q.x+=(hx-q.x)*y;q.y+=(hy-q.y)*y}
    if(o===tutan){const q=n[o.tut];q.x=tutX;q.y=tutY}
    for(let k=1;k<DUG;k++){const a=n[k-1],b=n[k],dx=b.x-a.x,dy=b.y-a.y,m=Math.hypot(dx,dy)||.01,f=(m-o.sg)/m;
     if(k===1){b.x-=dx*f;b.y-=dy*f}else{a.x+=dx*f*.5;a.y+=dy*f*.5;b.x-=dx*f*.5;b.y-=dy*f*.5}}}
   n[0].x=ax;n[0].y=ay}
  fvx*=.86;fvy*=.86}
 function yakin(x,y,e){let en=e,s=null;for(const o of OR)for(let k=3;k<DUG;k++){const p=o.n[k],m=Math.hypot(p.x-x,p.y-y);if(m<en){en=m;s=[o,k]}}return s}
 function tutHedef(x,y){const o=tutan,ax=o.n[0].x,ay=o.n[0].y,m=Math.hypot(x-ax,y-ay),mx=o.tut*o.sg*1.12;const u=m>mx?mx/m:1;tutX=ax+(x-ax)*u;tutY=ay+(y-ay)*u}
 function laf(m){lafEl.textContent=m;lafEl.classList.remove('a');void lafEl.offsetWidth;lafEl.classList.add('a');lafT=3.6;kizgin=1;
  if(mob){lafEl.style.cssText='left:14px;bottom:'+(dv.offsetHeight+24)+'px;max-width:'+(W-28)+'px'}
  else{const gen=Math.min(290,W-(px+S*30)-16);if(gen>190)lafEl.style.cssText='left:'+(px+S*30)+'px;top:'+Math.max(16,P.y-S*118)+'px;max-width:'+gen+'px';else lafEl.style.cssText='right:16px;top:14px'}}
 const sonrakiLaf=()=>LAF[lafI++%LAF.length];
 function cek(){if(son){laf(sonrakiLaf());return}if(!dugum)return;cekis++;ses('ez');if(cekis>=3)bitir('dokuz');else laf(cekis===2?IKINCI:sonrakiLaf())}

 const yer=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.addEventListener('pointermove',e=>{const q=yer(e);if(fx>-900){fvx=kis(fvx+(q[0]-fx),-60,60);fvy=kis(fvy+(q[1]-fy),-60,60)}fx=q[0];fy=q[1];
  if(tutan){tutHedef(fx,fy);if(!cekildi&&Math.hypot(fx-tutan.bx0,fy-tutan.by0)>46){cekildi=true;cek()}}
  else if(e.pointerType==='mouse')cv.style.cursor=yakin(fx,fy,26)?'grab':''});
 cv.addEventListener('pointerdown',e=>{if(son==='butlan')return;const q=yer(e);fx=q[0];fy=q[1];const y=yakin(fx,fy,e.pointerType==='mouse'?28:22);if(!y)return;
  tutan=y[0];tutan.tut=y[1];tutan.bx0=fx;tutan.by0=fy;cekildi=false;tutHedef(fx,fy);try{cv.setPointerCapture(e.pointerId)}catch(x){}cv.style.cursor='grabbing'});
 const birak=e=>{if(tutan){if(!cekildi&&e.type==='pointerup')laf(sonrakiLaf());tutan.tut=-1;tutan=null;cv.style.cursor=''}if(e.pointerType!=='mouse'||e.type==='pointerleave')fx=fy=-999};
 cv.addEventListener('pointerup',birak);cv.addEventListener('pointercancel',birak);cv.addEventListener('pointerleave',e=>{if(!tutan)birak(e)});
 /* yalnız örgüye basılınca kaydırmayı tut */
 cv.addEventListener('touchstart',e=>{const q=yer(e.touches[0]);if(son!=='butlan'&&yakin(q[0],q[1],22)&&e.cancelable)e.preventDefault()},{passive:false});
 giz.addEventListener('click',()=>{const o=OR[5];for(let k=o.g;k<DUG;k++)o.n[k].ox+=26;cek()});

 /* ————— diyalog ————— */
 const kac=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 function odak(kl,q){if(!kl)return;const b=dv.querySelector(q);if(b)b.focus({preventScroll:true})}
 function goster(html){dv.innerHTML=html;dv.classList.remove('fn-gir');void dv.offsetWidth;dv.classList.add('fn-gir')}
 function git(k,kl){if(k[0]==='!'){bitir(k.slice(1),kl);return}dugum=k;const d=D[k];if(az)tapu=d.tapu?1:0;dv.dataset.dugum=k;delete dv.dataset.son;
  goster('<p class="fn-kim">Prenses Örgün</p><p class="fn-s" tabindex="-1" aria-live="polite"><span>'+kac(d.s)+'</span></p><ul class="fn-c">'+d.c.map((q,i)=>'<li><button type="button" class="fn-b" data-g="'+q[1]+'"><i aria-hidden="true">'+(i+1)+'</i><b>'+kac(q[0])+'</b></button></li>').join('')+'</ul>');
  odak(kl,'.fn-b')}
 function bitir(k,kl){if(kl===undefined)kl=document.activeElement===giz;son=k;sonT=0;tapu=0;dugum=null;lafT=0;lafEl.classList.remove('a');if(!gorulen.includes(k)){gorulen.push(k);try{localStorage.setItem('gabar_sonlar',JSON.stringify(gorulen))}catch(e){}}
  const s=SON[k],n=gorulen.length,hep=n===SIRA.length;delete dv.dataset.dugum;dv.dataset.son=k;
  goster('<h3 class="fn-h" tabindex="-1" aria-live="polite"><span>'+s.b+'</span></h3><p class="fn-m">'+kac(s.m)+'</p><p class="fn-f">Prenses: '+kac(hep?'Altı sonu da gördün. Dağ yine bende.':s.f)+'</p><div class="fn-alt"><button type="button" class="fn-b" data-g="*"><b>'+(hep?'Bir daha tırman':'Başka son dene')+'</b></button><p class="fn-say"><span class="fn-hal" aria-hidden="true">'+SIRA.map(q=>'<u'+(gorulen.includes(q)?' class="v"':'')+'></u>').join('')+'</span>'+n+'/'+SIRA.length+' son görüldü</p></div>');
  odak(kl,'.fn-b');ses(k==='kiraci'?'para':k==='kayyum'?'kase':k==='butlan'?'kaybet':k==='koalisyon'?'kazan':k==='dokuz'?'uluma':'kase');if(tutan){tutan.tut=-1;tutan=null}ciz1()}
 function bastan(kl){tur++;son=null;sonT=0;cekis=0;kurtT=0;P.x=px;P.y=ly-16*S;P.s=S;P.otur=1;orguKur();git(tur&&kazandi()?'yine':kazandi()?'giris':'torpil',kl)}
 dv.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const kl=e.detail===0;if(b.dataset.g==='*'){ses('zipla');bastan(kl)}else{ses(b.dataset.g[0]==='!'?'kase':'tik');git(b.dataset.g,kl)}ciz1()});
 kok.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const i='123'.indexOf(e.key);if(i>=0&&dugum){const b=dv.querySelectorAll('.fn-b')[i];if(b){e.preventDefault();b.click()}}
  else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&dv.contains(document.activeElement)){const l=[...dv.querySelectorAll('.fn-b')],j=l.indexOf(document.activeElement);if(j>=0&&l.length>1){e.preventDefault();l[(j+(e.key==='ArrowDown'?1:l.length-1))%l.length].focus()}}});
 function basla(){const ilk=kazandi()?'giris':'torpil';if(!basladi){basladi=true;git(ilk)}else if((dugum==='giris'||dugum==='torpil')&&dugum!==ilk)git(ilk)}

 /* ————— çizim ————— */
 /* tepesi dalgalı kâğıt bant */
 function dalga(y,g,d,f,renk,alt,gol){const n=Math.ceil(W/12)+2;const b=(oy,r)=>{c.beginPath();c.moveTo(-14,alt);for(let i=-1;i<=n;i++){const x=i*12;c.lineTo(x,y+oy+Math.sin(x/g+f)*d+Math.sin(x/g*2.3+f*1.7)*d*.35)}c.lineTo(W+24,alt);c.closePath();c.fillStyle=r;c.fill()};if(gol)b(-5,gol);b(0,renk)}
 /* tombul bulut sırası */
 function bulut(y,r,f,renk,alt,toh){const q=K.rng(toh),ad=r*1.22,n=Math.ceil(W/ad)+4,kay=((f%(ad*n))+ad*n)%(ad*n);c.fillStyle=renk;c.beginPath();c.rect(-2,y,W+4,Math.max(alt-y,1));
  for(let i=0;i<n;i++){const rr=r*(.62+q()*.6),oy=q()*r*.35,x=((i*ad+kay)%(ad*n))-ad*1.5;c.moveTo(x+rr,y+oy);c.arc(x,y+oy,rr,0,TAU)}c.fill()}
 const GOK=[[-.02,R.gece,'#0F0C20'],[.10,R.gece2,'#141029'],[.19,'#4A2559','#191433'],[.275,'#7C2450','#1D173B'],[.355,R.nar,'#221B43'],[.425,'#DC5433','#27204C'],[.49,R.kayisi,'#2C2553'],[.55,'#F7B656','#332B5E'],[.6,R.ay,'#3A3168']];
 function gok(gece,cam){c.fillStyle=kar(R.gece,'#0F0C20',gece);c.fillRect(0,0,W,H);
  const q=K.rng(4);for(let i=0;i<46;i++){const x=q()*W,y=q()*H*.24,s=1+q()*1.7,p=.5+.5*Math.sin(t*1.3+i*2.1);c.fillStyle=i%4?'#8D7FB8':R.ay;const b=s*(az?1:.55+p*.6);c.beginPath();c.moveTo(x,y-b*2);c.lineTo(x+b*.6,y);c.lineTo(x,y+b*2);c.lineTo(x-b*.6,y);c.fill()}
  for(let i=1;i<GOK.length;i++){const g=GOK[i];
   if(i===6)gunes(gece,cam);
   dalga(H*g[0]-cam*.12,(mob?70:150)+i*17,H*.011+(i%3)*3,i*1.9+t*.05*(i%2?1:-1),kar(g[1],g[2],gece),i<GOK.length-1?H*GOK[i+1][0]-cam*.12+H*.045:H,i>1?kar(GOK[i-1][1],'#120E26',.32+.4*gece):null)}}
 function gunes(gece,cam){const y=gy-cam*.12;
  K.el(c,gx,y,sr*1.32,sr*1.32,kar('#D8452F','#2A2350',gece));K.el(c,gx,y,sr*1.15,sr*1.15,kar('#EE7A2C','#352C62',gece));K.el(c,gx,y,sr,sr,kar(R.ay,'#C9C0E0',gece))
 }
 function saat(e){c.save();c.translate(gx,gy);const r=sr;c.strokeStyle=R.gece;c.lineCap='butt';for(let i=0;i<12;i++){c.save();c.rotate(i*TAU/12);c.lineWidth=i%3?4:9;c.beginPath();c.moveTo(0,-r*.96);c.lineTo(0,-r*(i%3?.88:.82));c.stroke();c.restore()}
  const a=e*9*TAU;c.lineCap='round';c.save();c.rotate(a);c.lineWidth=6;c.beginPath();c.moveTo(0,0);c.lineTo(0,-r*.86);c.stroke();c.restore();c.save();c.rotate(a/12);c.lineWidth=11;c.strokeStyle=R.nar;c.beginPath();c.moveTo(0,0);c.lineTo(0,-r*.74);c.stroke();c.restore();c.restore()}

 function uzak(gece){/* uzak sırt + pompalar */
  const y=H*.615;const s1=kar('#A33A45','#2A2350',gece),s2=kar('#6A2850','#211B42',gece);
  K.yol(c,[-10,y+90,-10,y-6,W*.07,y-34,W*.15,y-12,W*.24,y-52,W*.33,y-14,W*.42,y-38,W*.52,y-8,W*.62,y-44,W*.74,y-12,W*.86,y-60,W*.95,y-22,W+10,y-40,W+10,y+90],s1);
  const o=mob?.36:.62,q=mob?[.07,.3,.9]:[.05,.15,.27,.385,.52,.9,.97],yy=mob?[8,2,-4]:[4,12,0,10,6,-2,10];
  K.yol(c,[-10,y+90,-10,y+4,W*.1,y+14,W*.27,y+2,W*.45,y+14,W*.6,y+4,W*.8,y+12,W*.9,y-2,W+10,y+12,W+10,y+90],s2);
  q.forEach((u,i)=>K.pompa(c,W*u,y+yy[i]+6,o*(1-(i%3)*.13),(az?i:t*(.8+(i%3)*.17)+i*1.3),kar('#2B1440','#0F0C20',gece)))}

 const KY={a:'#5A3F7C',b:'#6F4E92',k:'#452F66',d:'#352450',i:'#F28A2E',i2:'#D8553A'};
 function kaya(){const y=ly,x=px,l=L,g=u=>x+u*l,B=H*1.08,h=B-y;
  /* kurdun çıkıntısı */
  const wl=mob?wx-W*.2:wx-W*.058,wr=x-l*.3;
  K.yol(c,[wl,wy,wr,wy-4,wr,B,wl+(wr-wl)*.34,B,wl+(wr-wl)*.2,wy+h*.2],KY.k);
  K.yol(c,[wl,wy,wr,wy-4,wr-l*.1,wy+S*7,wl+(wr-wl)*.12,wy+S*6],KY.b);
  K.yol(c,[wl+(wr-wl)*.2,wy+h*.2,wl+(wr-wl)*.5,wy+S*6,wl+(wr-wl)*.62,B,wl+(wr-wl)*.34,B],KY.d);
  /* ana kütle */
  K.yol(c,[g(-1.22),y,g(1.24),y-3,g(1.1),y+h*.1,g(.72),y+h*.3,g(.66),y+h*.52,g(1.12),B,g(-1.02),B,g(-.6),y+h*.56,g(-.7),y+h*.33,g(-1.06),y+h*.12],KY.a);
  K.yol(c,[g(-1.06),y+h*.12,g(-.42),y+h*.07,g(-.3),y+h*.36,g(-.7),y+h*.33],KY.k);
  K.yol(c,[g(-.7),y+h*.33,g(-.3),y+h*.36,g(-.2),y+h*.66,g(-.6),y+h*.56],KY.d);
  K.yol(c,[g(-.6),y+h*.56,g(-.2),y+h*.66,g(-.34),B,g(-1.02),B],KY.k);
  K.yol(c,[g(-.42),y+h*.07,g(.3),y+h*.09,g(.14),y+h*.42,g(-.3),y+h*.36],KY.b);
  K.yol(c,[g(.14),y+h*.42,g(.66),y+h*.52,g(.4),y+h*.8,g(-.2),y+h*.66],KY.k);
  K.yol(c,[g(.3),y+h*.09,g(1.1),y+h*.1,g(.72),y+h*.3,g(.14),y+h*.42],KY.a);
  K.yol(c,[g(1.1),y+h*.1,g(.72),y+h*.3,g(.66),y+h*.52,g(.86),y+h*.24],KY.i2);
  K.yol(c,[g(.66),y+h*.52,g(1.12),B,g(.8),B,g(.4),y+h*.8],KY.i2);
  /* üst düzlük, güneş gören kenar */
  K.yol(c,[g(-1.22),y,g(-1.0),y-S*7,g(1.02),y-S*7,g(1.24),y-3,g(1.1),y+S*5,g(.3),y+S*7,g(-.42),y+S*5,g(-1.1),y+S*5],'#8A64A8');
  K.yol(c,[g(.62),y-S*7,g(1.02),y-S*7,g(1.24),y-3,g(1.1),y+S*5,g(.84),y+S*5],KY.i)}
 function taht(kay){const s=S,y=ly-2*s;c.save();c.translate(px,y);c.scale(s,s);
  /* ışınsal taş arkalık */
  const D=[[-1.0,62,15,KY.d],[1.0,60,15,KY.i2],[-.66,88,17,KY.k],[.66,86,17,KY.a],[-.31,108,18,KY.a],[.31,106,18,KY.b],[0,121,18,KY.k]];
  for(const q of D){c.save();c.translate(0,-22);c.rotate(q[0]*.72);K.yol(c,[-q[2]*.45,0,-q[2]*.62,-q[1]*.8,0,-q[1],q[2]*.62,-q[1]*.8,q[2]*.45,0],q[3]);K.yol(c,[0,-q[1],q[2]*.62,-q[1]*.8,q[2]*.5,-q[1]*.75,0,-q[1]*.93],R.altin);c.restore()}
  if(kay){/* makam koltuğu */c.fillStyle='#1E1A24';c.beginPath();c.moveTo(-30,0);c.lineTo(-30,-92);c.quadraticCurveTo(-30,-106,-14,-106);c.lineTo(14,-106);c.quadraticCurveTo(30,-106,30,-92);c.lineTo(30,0);c.fill();c.fillStyle='#322B3B';c.fillRect(-23,-98,46,60);for(let i=0;i<6;i++)K.el(c,-14+(i%3)*14,-86+((i/3)|0)*20,1.8,1.8,'#1E1A24')}
  K.yol(c,[-42,2,-38,-30,38,-30,42,2],kay?'#1E1A24':KY.d);K.yol(c,[-38,-30,38,-30,34,-24,-34,-24],kay?'#322B3B':KY.b);
  for(const d of[-1,1]){K.yol(c,[d*44,2,d*42,-42,d*31,-42,d*31,2],kay?'#322B3B':KY.a);K.yol(c,[d*45,-42,d*45,-48,d*29,-48,d*29,-42],kay?R.altin:(d>0?KY.i:'#8A64A8'))}
  c.restore()}

 function prenses(){const s=P.s;c.save();c.translate(sarsX,0);
  K.prenses(c,P.x,P.y,s,{t:az?1:t,ruzgar:0,uzun:P.otur>.5?27:36,mutlu:kizgin<=0&&(son==='kiraci'||son==='koalisyon'||son==='dokuz'||son==='acik')});
  c.translate(P.x,P.y);c.scale(s,s);
  if(P.otur>.5){/* oturan etek: diz düzlemi + dökülen kumaş */
   c.beginPath();c.moveTo(-10,-41);c.bezierCurveTo(-22,-38,-30,-34,-31,-25);c.quadraticCurveTo(-16,-18,0,-22);c.quadraticCurveTo(16,-18,31,-25);c.bezierCurveTo(30,-34,22,-38,10,-41);c.closePath();c.fillStyle='#DD3D50';c.fill();
   c.beginPath();c.moveTo(-31,-26);c.quadraticCurveTo(-16,-18,0,-22);c.quadraticCurveTo(16,-18,31,-26);c.quadraticCurveTo(33,-4,36,13);c.quadraticCurveTo(27,19,18,14);c.quadraticCurveTo(9,19,0,14);c.quadraticCurveTo(-9,19,-18,14);c.quadraticCurveTo(-27,19,-36,13);c.quadraticCurveTo(-33,-4,-31,-26);c.fillStyle=R.nar;c.fill();
   K.yol(c,[0,-22,4,15,-4,15],'#8E1830');K.yol(c,[-19,-20,-17,14,-22,15],'#A41F34');K.yol(c,[19,-20,22,15,17,14],'#A41F34');
   c.strokeStyle=R.altin;c.lineWidth=1.7;c.lineJoin='miter';for(let k=0;k<2;k++){c.beginPath();for(let i=-34;i<=34;i+=4)c.lineTo(i,7-k*5+((i/4)&1?3:0));c.stroke()}
   K.el(c,-12,-41.5,1,1,R.altin)}
  if(tapu>.02&&!son){/* tapu tomarı */c.save();c.translate(0,-42);c.scale(1,yum(tapu));c.fillStyle=R.kopuk;c.fillRect(-13,0,26,25);c.fillStyle=R.gece;c.fillRect(-9,9,18,1.3);c.fillRect(-9,12.5,14,1.3);c.fillRect(-9,16,16,1.3);K.el(c,7,20.5,2.8,2.8,R.nar);c.font='5.2px '+BAS;c.textAlign='center';c.fillText('Tapu',0,7);c.restore();c.fillStyle='#E3CF97';c.fillRect(-15,-44,30,3.4)}
  if(son==='acik'){/* gözlük + çubuk */c.strokeStyle=R.gece;c.lineWidth=1.3;for(const d of[-1,1]){c.beginPath();c.ellipse(d*4.5,-83,3.7,3.3,0,0,TAU);c.stroke()}c.strokeStyle='#D9B777';c.lineWidth=1.8;c.lineCap='round';c.beginPath();c.moveTo(6,-41);c.lineTo(27,-74);c.stroke()}
  c.restore()}

 function orguler(on){for(const o of OR){if(!!o.on!==on)continue;const p=o.n.map(q=>[q.x,q.y]);
   /* güneş tarafı kâğıt kenarı */
   c.strokeStyle=R.kayisi;c.lineWidth=o.w*.86;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(p[2][0]+o.w*.2,p[2][1]);for(let k=3;k<DUG-1;k++)c.lineTo((p[k][0]+p[k+1][0])/2+o.w*.2,(p[k][1]+p[k+1][1])/2);c.stroke();
   const a=p[DUG-2],b=p[DUG-1],an=Math.atan2(b[1]-a[1],b[0]-a[0]);
   c.save();c.translate(b[0],b[1]);c.rotate(an);const w=o.w;c.fillStyle='#241A2B';c.beginPath();c.moveTo(-w*.2,-w*.26);c.quadraticCurveTo(w*.7,-w*.5,w*1.5,0);c.quadraticCurveTo(w*.7,w*.5,-w*.2,w*.26);c.fill();c.restore();
   K.orgu(c,p,w,{altin:o.on?8:10});
   c.save();c.translate(b[0],b[1]);c.rotate(an);c.fillStyle=R.altin;c.fillRect(-w*.34,-w*.34,w*.5,w*.68);c.fillStyle='#B9882A';c.fillRect(-w*.16,-w*.34,w*.1,w*.68);c.restore()}}

 function kurtYer(){const u=kis(kurtT/1.7,0,1);let x=wx,y=wy,k=0,s=ws;
  if(son==='koalisyon'){const e=yum(kis(sonT/1,0,1));x=lerp(wx,px-L*.84,e);y=lerp(wy,ly-3*S,e)-Math.sin(e*Math.PI)*H*.12;k=e<1?.6:0;s=ws*.94}
  else if(son==='kiraci'){x=wx-(mob?0:26*ws)}
  else if(son==='kayyum'){const e=yum(kis((sonT-.9)/1.3,0,1));x=wx-e*W*.03;y=wy+e*e*H*.95;}
  else if(u<1&&!az){const e=1-Math.pow(1-u,2);x=lerp(wx-W*.05,wx,e);y=lerp(H*1.12,wy,e)-Math.sin(e*Math.PI)*H*.07;k=1-e*.6}
  return{x,y,s,k,hava:(u<1&&u>.1&&!az&&!son)||(son==='kayyum'&&sonT>.9)}}
 function kurtCiz(){const q=kurtYer();if(q.y>H*1.25||(son==='kayyum'&&sonT>2.1))return;c.save();if(son==='kayyum'&&sonT>.9){c.translate(q.x,q.y-50*q.s);c.rotate(-(sonT-.9)*1.4);c.translate(-q.x,-(q.y-50*q.s))}
  K.kurt(c,q.x,q.y,q.s,{t:az?1:t,kos:q.k,hava:q.hava,uluma:son==='dokuz'?.25:.12});c.restore();
  if(son==='acik')acikKurt(q);if(son==='dokuz')orgukurt(q)}
 function acikKurt(q){c.save();c.translate(q.x,q.y);c.scale(q.s,q.s);const e=yum(kis(sonT/.7,0,1));
  c.save();c.translate(1,-103-(1-e)*90);c.rotate(-.12);K.yol(c,[-12,8,-11,-1,11,-1,12,8],'#120F22');K.yol(c,[-24,-2,0,-11,24,-2,0,7],R.gece);K.yol(c,[-24,-2,0,7,24,-2,24,0,0,9.5,-24,0],R.kopuk);c.strokeStyle=R.altin;c.lineWidth=1.8;const sw=az?0:Math.sin(t*3)*3;c.beginPath();c.moveTo(0,-2);c.lineTo(-17,2);c.lineTo(-18+sw,16);c.stroke();K.el(c,-18+sw,18,2.6,4,R.altin);c.restore();
  /* sıra + dizüstü */
  c.save();c.translate(33,0);c.fillStyle=R.yelek;c.fillRect(-15,-38,44,5);c.fillStyle='#8E5E18';c.fillRect(-11,-33,4,33);c.fillRect(21,-33,4,33);K.yol(c,[4,-39,10,-60,34,-60,28,-39],R.kopuk);K.yol(c,[7,-41,12,-58,31.5,-58,26,-41],R.matcha);c.restore();c.restore()}
 function orgukurt(q){c.save();c.translate(q.x,q.y);c.scale(q.s,q.s);const e=yum(kis(sonT/1.6,0,1));
  const T=[[-3,-103,-15,38,0],[2,-105,-22,52,1],[6,-103,20,34,2],[-10,-80,-20,44,3],[-3,-74,-5,48,4],[6,-72,8,40,5],[13,-70,17,30,6]];
  for(const r of T){const p=[];for(let k=0;k<=8;k++){const u=k/8;p.push([r[0]+(r[2]-r[0])*Math.sqrt(u)+(az?0:Math.sin(t*2+u*3+r[4]))*3*u,r[1]+r[3]*u*e])}if(e>.08)K.orgu(c,p,6.4,{altin:5,renk:r[4]%2?'#E9C15A':undefined,isik:'rgba(255,241,201,.4)'})}
  /* tarak */
  c.save();c.translate(25,-46);c.rotate(.5+(az?0:Math.sin(t*5)*.18));c.fillStyle=R.matcha;c.fillRect(-3,-14,5,28);for(let i=0;i<7;i++)c.fillRect(1,-13+i*4,9,2);c.restore();c.restore()}

 /* takım elbiseli kuru incir */
 function incir(e){const m=K.MEYVE.incir,s=S*1.16;c.save();c.translate(px,ly-13*S-(1-e)*H*.75);c.scale(s,s);
  for(const d of[-1,1]){K.yol(c,[d*4,-14,d*17,-14,d*16,8,d*6,8],'#1F2A44');c.fillStyle='#120F18';c.beginPath();c.ellipse(d*12,10,9,4,0,0,TAU);c.fill()}
  c.translate(0,-42);c.fillStyle=m[0];c.beginPath();c.moveTo(0,-37);c.quadraticCurveTo(6,-20,23,-6);c.quadraticCurveTo(36,30,0,32);c.quadraticCurveTo(-36,30,-23,-6);c.quadraticCurveTo(-6,-20,0,-37);c.fill();
  c.save();c.clip();c.strokeStyle=m[1];c.lineWidth=1.6;c.lineCap='round';const r=K.rng(9);for(let i=0;i<8;i++){const x=r()*40-20,y=r()*30-32;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+5,y+3,x+9,y-1);c.stroke()}
  c.fillStyle='#1F2A44';c.fillRect(-40,9,80,40);K.yol(c,[-9,8,9,8,0,27],'#fff');K.yol(c,[-2.6,9,2.6,9,4,24,0,30,-4,24],R.nar);K.yol(c,[-9,8,0,30,-16,14],'#31406A');K.yol(c,[9,8,0,30,16,14],'#31406A');K.el(c,15,19,1.8,1.8,R.altin);c.restore();
  for(const d of[-1,1]){K.el(c,d*7.5,-6,4.4,3.9,'#fff');K.el(c,d*7.5,-5,2,2.3,'#17121f');c.fillStyle=m[0];c.fillRect(d*7.5-5,-11,10,4);c.strokeStyle='#17121f';c.lineWidth=2.4;c.beginPath();c.moveTo(d*3,-10);c.lineTo(d*12,-11);c.stroke()}
  c.fillStyle='#17121f';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-8,-2,-10,4);c.quadraticCurveTo(-4,4,0,2.6);c.quadraticCurveTo(4,4,10,4);c.quadraticCurveTo(8,-2,0,0);c.fill();
  /* yandan taranmış iki tel */c.strokeStyle='#17121f';c.lineWidth=1.5;c.beginPath();c.moveTo(-9,-21);c.quadraticCurveTo(2,-34,11,-20);c.moveTo(-10,-18);c.quadraticCurveTo(2,-30,12,-17);c.stroke();
  /* kollar + mühür */const v=az?0:Math.max(0,Math.sin(t*4))*7;K.uzuv(c,-24,12,-.5,11,1.0,10,8,7,'#1F2A44');const g=K.uzuv(c,24,12,.8,11,2.3-v*.03,11,8,7,'#1F2A44');K.el(c,-19.5,28,4,4,m[0]);K.el(c,g[0],g[1],4.2,4.2,m[0]);c.save();c.translate(g[0],g[1]-6);c.fillStyle='#7A4A20';c.fillRect(-2,-9,4,10);c.fillStyle=R.nar;c.fillRect(-7,-12,14,5);c.restore();c.restore()}

 function masa(e){const y=ly-S*4,w=L*1.13,h=S*31;c.save();c.translate(px,y+(1-e)*0);c.scale(e,1);K.yol(c,[-w,-h,w,-h,w*1.05,-h+S*6,-w*1.05,-h+S*6],'#FFFBEA');K.yol(c,[-w*1.05,-h+S*6,w*1.05,-h+S*6,w*1.03,S*2,-w*1.03,S*2],R.kopuk);
  for(let i=-6;i<6;i++)K.yol(c,[i*w/6*1.03,S*2,(i+1)*w/6*1.03,S*2,(i+.5)*w/6*1.03,S*8],i&1?R.nar:R.matcha);
  for(const u of[-.34,.32]){c.save();c.translate(u*w,-h+S*3);c.scale(S,S);K.yol(c,[-4,-15,4,-15,3,0,-3,0],R.matcha);K.yol(c,[-3.6,-10,3.6,-10,3.2,-5,-3.2,-5],R.kahve);K.yol(c,[-3.2,-5,3.2,-5,3,0,-3,0],R.bira);K.el(c,0,-15,4.4,2,R.kopuk);c.restore()}c.restore()}
 function isimlik(e){const y=ly-S*4,w=L*1.13,h=S*31;c.save();c.translate(px,y);c.scale(e,1);c.textAlign='center';const F=[['Ortak',-.7],['Malik',0],['Gözlemci',.62]];for(const f of F){const q=S*(f[0].length>6?21:17);c.fillStyle=R.gece;c.fillRect(f[1]*w-q,-h+S*11,q*2,S*10);c.fillStyle=R.kopuk;c.font=S*6.4+'px '+BAS;c.fillText(f[0],f[1]*w,-h+S*18.4)}c.restore()}
 function kovuk(e){const s=ws;c.save();c.translate(wx+(mob?22:32)*s,wy);c.scale(s,s*e);K.yol(c,[-34,0,-34,-98,34,-98,34,0],R.kayisi);K.yol(c,[34,0,34,-98,44,-92,44,0],'#B8560F');K.yol(c,[-40,-98,-40,-106,46,-106,46,-98],R.nar);c.fillStyle=R.gece;c.fillRect(2,-56,24,56);K.el(c,22,-28,1.8,1.8,R.altin);c.fillStyle=R.ay;c.fillRect(-26,-80,20,20);c.fillStyle=R.gece;c.fillRect(-17,-80,2,20);c.fillRect(-26,-71,20,2);
  c.fillStyle=R.gece;c.fillRect(-24,-110,3,6);c.fillRect(2,-110,3,6);c.fillStyle=R.kopuk;c.fillRect(-32,-132,44,24);c.fillStyle=R.gece;c.font='17px '+BAS;c.textAlign='center';c.fillText('1+0',-10,-114);
  c.strokeStyle=R.gece;c.lineWidth=3;c.beginPath();c.moveTo(30,-106);c.lineTo(30,-116);c.stroke();c.fillStyle=R.kopuk;c.beginPath();c.arc(32,-122,10,.6,3.7);c.fill();
  /* çamaşır ipi */c.strokeStyle=R.kopuk;c.lineWidth=1.4;c.beginPath();c.moveTo(44,-100);c.quadraticCurveTo(68,-86,96,-104);c.stroke();const v=az?0:Math.sin(t*2.4)*3;K.yol(c,[53,-93,68,-92,69+v,-68,61+v,-66,54+v,-69],R.yelek);K.yol(c,[75,-93,82,-94,82+v,-78,86+v,-74,76+v,-75],R.matcha);c.restore()}
 function tahta(e){const s=S,w=mob?Math.min(W*.42,sr*1.02):Math.min(L*1.42,W-px-16),y=mob?gy-S*46:gy-S*64,h=S*84;c.save();c.translate(px,(e-1)*H*.7);c.fillStyle=R.yelek;c.fillRect(-w-s*3,y-s*3,w*2+s*6,h+s*6);c.fillStyle=R.matchaK;c.fillRect(-w,y,w*2,h);c.fillStyle=R.kopuk;const f=Math.min(w*.17,S*20);c.font=f+'px '+BAS;c.textAlign='left';c.fillText('Önce',-w+f*.5,y+f*1.45);c.textAlign='right';c.fillText('sor.',w-f*.5,y+f*1.45);c.fillRect(-w+f*.5,y+h-f*.7,f*1.1,f*.22);c.restore()}

 function etek(cam){/* butlan için dağın dibi */if(cam<4)return;const y0=H*1.0,G=H*1.05+H*(mob?.44:.85);
  c.fillStyle='#2A1F47';c.fillRect(0,y0,W,H*1.4);K.yol(c,[W*.42,y0,W*.7,y0,W*1.02,G,W*.26,G],'#3B2A5C');K.yol(c,[W*.7,y0,W*1.02,G,W*.72,G,W*.6,y0+H*.2],'#452F66');
  c.strokeStyle=R.kopuk;c.lineWidth=mob?4:6;c.setLineDash([14,12]);c.lineJoin='miter';c.beginPath();c.moveTo(W*.56,G);c.lineTo(W*.74,G-H*.16);c.lineTo(W*.52,G-H*.31);c.lineTo(W*.68,G-H*.46);c.lineTo(W*.58,y0);c.stroke();c.setLineDash([]);
  K.yol(c,[-5,G-10,W*.3,G-2,W*.7,G-8,W+5,G,W+5,H*2.5,-5,H*2.5],'#120E26');
  /* tabela */const s=ws,x=mob?W*.74:W*.72;c.save();c.translate(x,G);c.scale(s,s);c.fillStyle='#8E5E18';c.fillRect(-3,-62,6,64);K.yol(c,[-46,-92,40,-92,54,-76,40,-60,-46,-60],R.kopuk);c.fillStyle=R.gece;c.textAlign='center';c.font='13px '+BAS;c.fillText('Zirve',-2,-78);c.font='600 9px '+GOV;c.fillText('Hiç gidilmedi',-2,-66);c.restore();
  return G}

 function sahne(){const e1=kis(sonT/.8,0,1),e=yum(e1);let cam=0,gece=0;
  if(son==='butlan'){const u=az?1:yum(kis((sonT-.5)/2.1,0,1));cam=u*H*1.05;gece=u}
  c.save();gok(gece,cam);
  if(son==='dokuz')saat(az?1:Math.min(sonT/5,1));
  c.translate(0,-cam);
  c.save();c.translate(0,cam*.45);uzak(gece);
  const bl=(y,r,f,a,b,to,alt)=>bulut(H*y,r*(mob?.55:1),t*f*(az?0:1),kar(a,b,gece),H*(alt||1.2),to);
  bl(.665,40,3,'#F9CE82','#3D3470',2,.76);bl(.72,54,-5,'#F7A95A','#372E66',3,.84);bl(.785,66,7,'#EE7B4A','#30285B',5);c.restore();
  bl(.86,74,-9,'#C8405A','#2A2350',7);
  kaya();
  if(son==='acik')tahta(e);
  taht(son==='kayyum');
  if(son==='kiraci')kovuk(Math.max(.02,az?1:1-Math.pow(1-e1,3)*Math.cos(e1*9)));
  if(son==='kayyum')incir(az?1:1-Math.pow(1-kis(sonT/.6,0,1),3));
  orguler(false);
  if(son==='koalisyon'){const ey=az?1:yum(kis((sonT-.2)/.8,0,1));K.asker(c,px+L*(mob?.72:.8),ly-3*S+(1-ey)*-H*.6,S*(mob?.78:.9),{tip:'kayisi',t,yuru:0});kurtCiz()}
  prenses();
  if(son==='koalisyon')masa(Math.max(.01,e));
  orguler(true);
  if(son==='koalisyon')isimlik(Math.max(.01,e));
  if(son!=='koalisyon'&&son!=='butlan')kurtCiz();
  bl(.965,mob?60:84,12,'#7C2450','#241D47',9);
  const G=etek(cam);
  if(son==='butlan'){const u=az?1:yum(kis((sonT-.5)/2.1,0,1)),y=G?lerp(wy+(G-wy)*0,G-5,u):wy,x=lerp(wx,mob?W*.3:W*.52,u);K.kurt(c,x,y,ws,{t:az?1:-t,kos:u<1&&!az?1:0})}
  c.restore();
  if(son==='butlan'&&!az&&sonT<2.8&&sonT>.15)gerisar();
 }
 function gerisar(){/* kaset geri sarma: kayan dilimler, düz bantlar */const d=cv.width/W,r=K.rng((sonT*24)|0);for(let i=0;i<7;i++){const y=r()*H,h=8+r()*46,k=(r()-.5)*70;const hh=Math.min(h,H-y);if(hh>2)c.drawImage(cv,0,y*d,cv.width,hh*d,k,y,W,hh);if(i<4){c.fillStyle=i&1?R.kopuk:R.nar;c.fillRect(0,y,W,3+r()*3)}}
  const s=mob?26:52,x=mob?W*.5:W*.72,y=mob?H*.2:H*.22;c.fillStyle=R.gece;c.fillRect(x-s*2.1,y-s*1.4,s*4.2,s*2.8);if(((sonT*5)|0)%3){K.yol(c,[x-s*1.5,y,x,y-s,x,y+s],R.kopuk);K.yol(c,[x,y,x+s*1.5,y-s,x+s*1.5,y+s],R.kopuk)}}

 /* ————— döngü ————— */
 let gor=false,raf=0,once=0,bir=0;
 function ilerle(dt){const geri=son==='butlan'&&sonT<2.6;t+=geri?-dt*2.2:dt;if(son)sonT+=dt;kurtT+=dt;tapu=kis(tapu+(dugum&&D[dugum].tapu?dt*3:-dt*5),0,1);
  if(lafT>0){lafT-=dt;if(lafT<=0)lafEl.classList.remove('a')}
  kizgin=Math.max(0,kizgin-dt*.5);sarsX=az?0:Math.sin(t*46)*Math.max(0,kizgin-.55)*S*3.2;
  const h=hedefP(),k=az?1:1-Math.exp(-dt*5);P.x+=(h.x-P.x)*k;P.y+=(h.y-P.y)*k;P.s+=(h.s-P.s)*k;P.otur=h.otur;
  bir+=Math.min(dt,.05);while(bir>=1/60){adim(1/60);bir-=1/60}}
  function dongu(z){raf=0;if(!gor||document.hidden)return;const dt=Math.min((z-once)/1000||0,.05);once=z;ilerle(dt);sahne();
  /* zayıf cihaz: çözünürlüğü bir kez düşür */if(dprUst>1){yavas=kis(yavas+(dt>.03?1:-1),0,60);if(yavas>=45){dprUst=1;const d=Math.min(window.devicePixelRatio||1,1);cv.width=Math.round(W*d);cv.height=Math.round(H*d);c.setTransform(d,0,0,d,0,0);sahne()}}raf=requestAnimationFrame(dongu)}
 function calis(){if(!raf&&gor&&!document.hidden&&W){once=performance.now();raf=requestAnimationFrame(dongu)}}
 function ciz1(){if(az&&W&&!raf){sahne()}calis()}
 boyut();for(let i=0;i<120;i++){t+=1/60;adim(1/60)}if(W)sahne();
 const ro=window.ResizeObserver?new ResizeObserver(()=>{const r=kok.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-H)>1){boyut();for(let i=0;i<60;i++)adim(1/60);if(W)sahne();calis()}}):null;
 if(ro)ro.observe(kok);else window.addEventListener('resize',boyut);
 if(window.IntersectionObserver)new IntersectionObserver(l=>{const g=l[l.length-1];gor=g.isIntersecting;if(gor){if(g.intersectionRatio>.2||basladi===false&&g.intersectionRatio>.05){if(!basladi)kurtT=0;basla()}calis()}},{threshold:[0,.06,.25,.5]}).observe(kok);else{gor=true;basla();calis()}
 document.addEventListener('visibilitychange',calis);
 try{matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',()=>{az=AZ()})}catch(e){}
 return{_olc:n=>{const a=performance.now();for(let i=0;i<n;i++)ilerle(1/60);const b=performance.now();for(let i=0;i<n;i++)sahne();return[(b-a)/n,(performance.now()-b)/n]},orguNokta:(i,k)=>{const q=OR[i].n[k];return[q.x,q.y]},git,bitir,durum:()=>({dugum,son,sonT,cekis,gorulen:gorulen.slice()})};
}
window.Final={kur};
})();
