/* MATBİRANO laboratuvarı. window.Lab.kur(kap,{boost:fn}) ; Lab.dolu */
(function(){
'use strict';
const TAU=Math.PI*2,VH=560,R=K.R,el=K.el,yol=K.yol;
const DELA="'Dela Gothic One','Arial Black',sans-serif",GOV="'Instrument Sans Variable','Instrument Sans',Arial,sans-serif";
const sik=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,u)=>a+(b-a)*u,yum=u=>{u=sik(u,0,1);return u*u*(3-2*u)},cik=u=>1-Math.pow(1-sik(u,0,1),3),sek=u=>{u=sik(u,0,1);const s=1.9;return 1+(s+1)*Math.pow(u-1,3)+s*Math.pow(u-1,2)};
const ses=a=>{try{window.Ses&&Ses.cal(a)}catch(e){}};
const RENK=[[160,194,66],[92,45,21],[238,168,28]],KOPR=[[205,222,140],[206,160,110],[255,241,201]];
const css=(a,k)=>'rgb('+a.map(v=>Math.round(sik(v*(k||1),0,255))).join(',')+')';
const AD=['Matcha','Americano','Bira'];

/* ---------- metinler ---------- */
function notBul(m,a,b,d){
 const t=(x,y)=>[x,y];
 if(d<.015)return t('Boş kap','İyimser yarısı dolu der, kötümser yarısı boş. Bu tamamen boş ama faturası geldi.');
 if(d<.13)return t('Tam porsiyon','Lokanta bunu “tam” diye getiriyor. Yanına kuver, servis ve bir adet manzara yazıyor.');
 if(m>.92)return t('Plazacı','Ağızda çimen, burunda toplantı. “Bunu bir sync’leyelim” deyip üç hafta kayboluyor. Kirası maaşının yüzde yetmişi ama yulaf sütü kırmızı çizgisi.');
 if(a>.92)return t('Mülakat','Yazılıdan 92 almış. Mülakatta “Hâkim olduğun bir türkü söyle” demişler. O günden beri böyle koyu.');
 if(b>.92)return t('Emekli maçı izliyor','ABD’yi 3-2 yenmişiz, gruptan yine çıkamamışız. İlk yudum “bu çocuklarda iş var”, son yudum “ben demiştim”. Bardak ayın sonunu görmüyor.');
 const min=Math.min(m,a,b),max=Math.max(m,a,b);
 if(min>.27)return t('Mutlak butlan','Üçü de eşit çıktı, demek ki bir usulsüzlük var. Karışım hukuken hiç yapılmamış sayıldı. Dökülenin masrafı sizde.');
 if(min<.08){
  if(b<.08){if(Math.abs(m-a)<.2)return t('Koalisyon hükümeti','Kimse memnun değil ama düşmüyor. İki taraf da acılığın öbür ortaktan geldiğini söylüyor. Bardak bu arada makam aracıyla geziyor.');
   return m>a?t('Freelancer','Özgürlüğün tadı: vergi, SGK primi ve “revizeyi pazartesi sabaha alalım mı” mesajı. Pazar 23.40’ta gelmiş.'):t('Üçüncü nesil kahveci','Barista yaban mersini, deri koltuk ve asgari ödeme notaları olduğunu söylüyor. Anlatırken soğudu. Soğuğu daha pahalı.')}
  if(m<.08){if(Math.abs(a-b)<.2)return t('Çift maaşlı müdür','Sabah ayıltıyor, akşam bayıltıyor, ikisinden de huzur hakkı alıyor. Üçüncü kurul üyeliği için dilinizde yer arıyor.');
   return a>b?t('Tartışma programı','Önce uyutmuyor, sonra bağırtıyor. Konu ekonomi; altı uzmandan beşi eski hakem, biri hâlâ hakem.'):t('Site yönetim kurulu','Aidata yüzde altmış zam, gerekçe “bizim elimizde değil”. Yönetici de denetçi de aynı köpük.')}
  if(Math.abs(m-b)<.2)return t('Kentsel dönüşüm','Yeşil diye satıldı, sarı çıktı. Müteahhit “iki yıla bitiyor” dedi. Biten müteahhit oldu.');
  return m>b?t('Beach işletmecisi','Şezlong 4.000. Matcha dahil değil, deniz de dahil değil. Denize bakma hakkı akşam altıdan sonra devrediliyor.'):t('Muhalefet kurultayı','Köpürdü, bölündü, ayrı bardağa geçti. Yeni bardağın adını da “YENİ” koydular. Tadı tanıdık.')}
 if(m===max)return m>.52?t('Yapay zekâ girişimi','İçinde yapay zekâ yok, Excel var. Üç kişinin işini elinden aldı. Alan da dördüncü kişi, o da stajyer.'):t('BM genel kurulu','Herkes söz aldı, tat değişmedi. Karışım derin endişe duyuyor. Endişenin derinliği bardağı aştı, kınama taştı.');
 if(a===max)return a>.52?t('Vize randevusu','Koyu, uzun, sonu görünmüyor. En yakın yudum 2029 Mart, Bükreş. Aracı firma köpüğü ayrıca faturalandırıyor.'):t('Resmî enflasyon','Etikette yüzde 30,08, damakta yüzde doksan. Hesaba katılan bardak 2003’ten kalma, hâlâ aynı fiyat.');
 return b>.52?t('Müjde','Köpüğü bugün açıklandı, birası üçüncü çeyrekte. Gabar’dan günde 85 bin varil çıkıyor, bardağa bir damla yansımadı.'):t('Garantili köprü','İçsen de ödüyorsun, içmesen de. Günlük 45 bin yudum garantisi var, eksik yudumu torununuz tamamlıyor.');
}
const KIVAM=['Kıvam: kutuplaşmış toplum','Kıvam: ittifak görüşmeleri sürüyor','Kıvam: seçim gecesi balkon konuşması','Kıvam: birlik ve beraberlik (geçici)'];
const NOKTA=[
 {id:'yanak',ad:'Yanak',x:10,y:-84,r:-.15,kafa:1,s:['Yanak doldu. Artık basın açıklaması yapabilir: ağzı dolu dolu konuşuyor, içinden bilgi çıkmıyor.','Yanağı şişti. Diş randevusu aldılar: 14 ay sonraya, komşu ile, kalp damar bölümünden.','Ne dediği anlaşılmıyor. Üç kanal aynı anda “ekonomist” diye bağlandı.']},
 {id:'kulak',ad:'Kulak arkası',x:-6,y:-101,r:-.9,kafa:1,s:['Kulağının arkasına koydu. Usta oldu: duvara vurup “bunu kim yaptıysa yanlış yapmış” diyor.','Şikâyetleri kulak ardı etmeye başladı. Çağrı merkezinden genel müdürlük teklifi geldi.','Dış güçleri duyuyor. Dinledik, üst kat komşunun matkabıymış.']},
 {id:'koltuk',ad:'Koltuk altı',x:-12,y:-67,r:.25,s:['Koltuğu bir kere sıktı. Tüzük değişmeden bırakmaz.','Koltuğunun altında dosya var sandılar. Üç kurumda önünü ilikleyen oldu, birinde ihale verdiler.','Ter bezleri istifasını sundu. İstifa kabul edilmedi, görev yeri değiştirildi.']},
 {id:'gogus',ad:'Göğüs kılı',x:7,y:-68,r:-.55,s:['Göğüs kılı imara açıldı. Çevre raporu: “Kıl zaten seyrekti.”','Göğsü kabardı. Milli maç var sandı, puan durumuna bakınca indi.','Kılların arasında kayboldu. Bulması için komisyon kuruldu, komisyon da kayboldu.']},
 {id:'cep',ad:'Yelek cebi',x:-12,y:-52.5,r:-1.35,s:['Cebe en son 2021’de bir şey girmişti. Cep ağladı, yelek duygulandı.','Cebinde bir şey olduğu tespit edildi. Vergi dairesi “hayırdır” yazdı, noktasız.','Aynı cepte telefon da var. IMEI kaydı 69 bin lira, sarma bedava. İkisi de dağda çekmiyor.']},
 {id:'kuyruk',ad:'Kuyruk dibi',x:-20,y:-44.5,r:.5,s:['Kuyruk uzadı. Arkasına on iki kişi dizildi, ne dağıtıldığını soran yok.','Kuyruk sallandıkça elektrik üretiyor. Alım garantisi verildi, dolar üzerinden.','Kuyruğu dik tutuyor. Asgari ücret 36.521 olunca herkes böyle tutuyor zaten.']}];

const CSS=`
.lab{container-type:inline-size;position:relative;color:#1B1733;font-family:${GOV};font-size:16px;line-height:1.4;-webkit-tap-highlight-color:transparent}
.lab *{box-sizing:border-box}.lab [hidden]{display:none!important}.lab p,.lab h3,.lab h4{margin:0}
.lab-ic{display:grid;grid-template-columns:minmax(0,1fr);gap:12px}
.lab-sahne{position:relative;height:380px;background:#1B1733;overflow:hidden}
.lab-sahne canvas{display:block;width:100%;height:100%;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
.lab-ust canvas{pointer-events:none}
.lab-pan{display:flex;flex-direction:column;gap:10px;min-width:0}
.lab-asama{display:flex;flex-direction:column;gap:10px}.lab-asama[hidden]{display:none}
.lab h3{font-family:${DELA};font-weight:400;font-size:26px;line-height:1.1}
.lab-alt{font-weight:600;color:#1B1733;font-size:15px}
.lab button{font:inherit;color:inherit;border:0;border-radius:0;cursor:pointer;min-height:44px;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation}
.lab button:focus-visible{outline:3px solid #FFF1C9;outline-offset:2px}
.lab-kay{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.lab-kay button{position:relative;overflow:hidden;background:#2F4A1E;color:#FFF1C9;padding:7px 10px;text-align:left;display:block;font-weight:700;font-size:14px}
.lab-kay i{position:absolute;inset:0;transform-origin:0 50%;transform:scaleX(0)}
.lab-kay span,.lab-kay b{position:relative;display:block}
.lab-kay b{font-family:${DELA};font-weight:400;font-size:20px;line-height:1.15}
.lab-kay button.bas{outline:3px solid #FFF1C9}
.lab-iki{display:grid;grid-template-columns:auto 1fr;gap:8px}
.lab button.lab-salla{background:#FFF1C9;padding:0 18px;font-weight:700}
.lab button.lab-ana{background:#C2273D;color:#FFF1C9;font-family:${DELA};font-size:19px;padding:10px 14px;line-height:1.1}
.lab button.lab-ana:hover:not(:disabled){background:#1B1733}
.lab button.lab-ana:disabled{background:transparent;box-shadow:inset 0 0 0 3px #1B1733;color:#1B1733;cursor:default;font-size:15px}
.lab-not{background:#1B1733;color:#FFF1C9;padding:12px 16px;min-height:150px}
.lab-not h4{font-family:${DELA};font-weight:400;font-size:21px;line-height:1.15;color:#B9DB5C;margin-bottom:6px}
.lab-not small{display:block;margin-top:8px;font-size:13.5px;color:#F0C24B;font-weight:600}
.lab-gaz{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;height:26px}
.lab-gaz i{background:#2F4A1E;position:relative;overflow:hidden}.lab-gaz i::after{content:"";position:absolute;inset:0;background:#F28A2E;transform:scaleX(0);transform-origin:0 50%;transition:transform .35s cubic-bezier(.2,1.6,.4,1)}
.lab-gaz i.dol::after{transform:none}
.lab-gb{display:flex;justify-content:space-between;align-items:baseline;gap:12px}
.lab-gb b{font-family:${DELA};font-weight:400;font-size:26px;line-height:1}
.lab-nok{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.lab-nok button{background:#FFF1C9;font-weight:700;font-size:14.5px;padding:4px 6px;line-height:1.15}
.lab-nok button:hover:not(:disabled){background:#F0C24B}
.lab-nok button:disabled{background:#2F4A1E;color:#B9DB5C;cursor:default}
.lab-et{background:#FFF1C9;color:#1B1733;padding:12px 14px;font-size:13.5px;line-height:1.34}
.lab-et .bas{all:unset;box-sizing:border-box;cursor:pointer;display:flex;width:100%;justify-content:space-between;align-items:center;gap:10px;min-height:28px;font-family:${DELA};font-size:19px}
.lab-et .bas:focus-visible{outline:3px solid #C2273D}
.lab-et .bas em{font:700 13.5px ${GOV};text-decoration:underline;text-underline-offset:3px}
.lab-eti{display:none}.lab-et.acik .lab-eti{display:block}
.lab-eti p{border-top:2px solid #1B1733;padding:6px 0}
.lab-eti table{width:100%;border-collapse:collapse;border-top:8px solid #1B1733;margin-top:4px}
.lab-eti td{padding:2.5px 0;border-bottom:1px solid #1B1733}.lab-eti td:last-child{text-align:right;font-weight:700;white-space:nowrap;padding-left:8px}
.lab-eti table+p{border-top-width:6px}
.lab-ust{position:absolute;pointer-events:none;z-index:30;overflow:hidden}.lab-ust canvas{display:block}
@container (min-width:720px){
 .lab-ic{grid-template-columns:minmax(0,1fr) 320px;gap:20px}.lab-sahne{height:600px}
 .lab-pan{gap:12px}.lab-asama{gap:12px}.lab-kay{grid-template-columns:1fr}.lab-kay button{display:flex;justify-content:space-between;align-items:center;font-size:16px;min-height:52px;padding:6px 14px}.lab-kay b{font-size:23px}
 .lab-nok{grid-template-columns:1fr 1fr}.lab-nok button{min-height:48px;font-size:16px}
 .lab-et{grid-column:1/-1}.lab-not{min-height:212px}.lab h3{font-size:31px}
}
@container (min-width:1040px){
 .lab-ic{grid-template-columns:246px minmax(0,1fr) 336px;gap:22px}.lab-sahne{height:640px;order:2}.lab-pan{order:3}
 .lab-et{order:1;grid-column:auto;align-self:start}.lab-et .bas{pointer-events:none;font-size:22px}.lab-et .bas em{display:none}.lab-eti{display:block}
}`;
const HTML=`<div class="lab-ic">
<div class="lab-sahne"><canvas role="img" aria-label="Karıştırma kabı ve kurt adam. Aynı işlemler yandaki düğmelerle de yapılır."></canvas></div>
<div class="lab-pan">
 <div class="lab-asama" data-a="1"><h3>Karıştır</h3><p class="lab-alt">Kaynağa basılı tut, aksın. Kabı tutup salla, barışsınlar.</p>
  <div class="lab-kay">${AD.map((a,i)=>`<button type="button" data-k="${i}" aria-label="${a} dök, basılı tut"><i style="background:${['#5F8A24','#6B3A1C','#B87608'][i]}"></i><span>${a}</span><b>%0</b></button>`).join('')}</div>
  <div class="lab-iki"><button type="button" class="lab-salla">Salla</button><button type="button" class="lab-ana lab-sar" disabled>Kap dolunca sarılır</button></div>
 </div>
 <div class="lab-asama" data-a="2" hidden><h3>Yerleştir</h3><p class="lab-alt">Sarmayı sürükle, kurda tıkıştır. Yutulmaz, tüttürülmez, tıkıştırılır.</p>
  <div><div class="lab-gb"><span class="lab-alt">Kurdun gazı</span><b class="lab-yz">%0</b></div><div class="lab-gaz">${'<i></i>'.repeat(6)}</div></div>
  <div class="lab-nok">${NOKTA.map((n,i)=>`<button type="button" data-n="${i}">${n.ad}</button>`).join('')}</div>
  <button type="button" class="lab-ana lab-yeni" hidden>Yeniden karıştır</button>
 </div>
 <div class="lab-not" aria-live="polite"><h4></h4><p></p><small></small></div>
</div>
<div class="lab-et"><button type="button" class="bas" aria-expanded="false"><span>Etiket</span><em>Oku, sorumluluk sizde</em></button><div class="lab-eti">
 <p><b>MATBİRANO</b> kıl arası takviye. Net 330 ml, enflasyondan arındırılmış 240 ml.</p>
 <p><b>İçindekiler:</b> <span class="lab-icn"></span>, kurt kılı, kıvam artırıcı (dış güçler), renklendirici (basın bülteni). Eser miktarda liyakat içerebilir.</p>
 <table><tr><td>Nikotin</td><td>%0</td></tr><tr><td>Umut</td><td>%0</td></tr><tr><td>Kafein</td><td>2 nöbetçi memur</td></tr><tr><td>ÖTV</td><td>var</td></tr><tr><td>ÖTV’nin KDV’si</td><td>o da var</td></tr><tr><td>KDV’nin gönlü</td><td>ayrıca alınır</td></tr><tr><td>Yurda bakıp iç çekme harcı</td><td>1.250 TL</td></tr></table>
 <p><b>Uyarı:</b> Serin, kuru ve kayyumsuz yerde saklayın. Açıldıktan sonra itiraz edilemez. Bu yazıyı okuyabildiyseniz gözlük katkı payı doğmuştur.</p>
 <p><b>Son tüketim:</b> seçim akşamı 21.00. Sonra aynı ürün yeni ambalajla gelir.</p></div></div>
</div>`;

/* ---------- akışkan: yarı-Lagrange ızgara, 3 boya ---------- */
const N=54,M=60,S=(N+2)*(M+2),ix=(i,j)=>i+(N+2)*j;
function Akis(){
 const f=()=>new Float32Array(S);let u=f(),v=f(),u0=f(),v0=f(),p=f(),dv=f(),c=[f(),f(),f()],c0=[f(),f(),f()];
 const cv=document.createElement('canvas');cv.width=N;cv.height=M;const cx=cv.getContext('2d'),im=cx.createImageData(N,M);
 const o={cv,jl:M+1,sif(){[u,v,p,...c].forEach(a=>a.fill(0));o.jl=M+1}};
 function izd(){const jl=o.jl;for(let j=jl;j<=M;j++)for(let i=1;i<=N;i++){const k=ix(i,j);dv[k]=-.5*(u[k+1]-u[k-1]+v[k+N+2]-v[k-N-2]);p[k]=0}
  for(let n=0;n<14;n++){for(let j=jl;j<=M;j++)for(let i=1;i<=N;i++){const k=ix(i,j),l=i>1?p[k-1]:p[k],r=i<N?p[k+1]:p[k],a=j>jl?p[k-N-2]:p[k],b=j<M?p[k+N+2]:p[k];p[k]=(dv[k]+l+r+a+b)*.25}}
  for(let j=jl;j<=M;j++)for(let i=1;i<=N;i++){const k=ix(i,j),l=i>1?p[k-1]:p[k],r=i<N?p[k+1]:p[k],a=j>jl?p[k-N-2]:p[k],b=j<M?p[k+N+2]:p[k];u[k]-=.5*(r-l);v[k]-=.5*(b-a)}
  for(let j=jl;j<=M;j++){u[ix(1,j)]*=.2;u[ix(N,j)]*=.2;u[ix(0,j)]=-u[ix(1,j)];u[ix(N+1,j)]=-u[ix(N,j)]}
  for(let i=1;i<=N;i++){v[ix(i,M)]*=.2;v[ix(i,M+1)]=-v[ix(i,M)];if(jl<=M){v[ix(i,jl)]*=.4;v[ix(i,jl-1)]=0}}}
 function tasi(h,k0,g,dt){const jl=o.jl;for(let j=jl;j<=M;j++)for(let i=1;i<=N;i++){const k=ix(i,j),x=sik(i-dt*u0[k],1,N),y=sik(j-dt*v0[k],jl,M),a=x|0,b=y|0,s=x-a,t=y-b,a1=Math.min(a+1,N),b1=Math.min(b+1,M);
   h[k]=((1-s)*k0[ix(a,b)]+s*k0[ix(a1,b)])*(1-t)+((1-s)*k0[ix(a,b1)]+s*k0[ix(a1,b1)])*t;if(g)h[k]*=g}}
 o.adim=function(dt,kes,hed){const jl=o.jl;if(jl>M)return;
  let or=0,n=0;for(let j=jl;j<=M;j++)for(let i=1;i<=N;i++){const k=ix(i,j);or+=c[1][k]-c[2][k]*.8+c[0][k]*.25;n++}or/=n||1;
  for(let j=jl;j<=M;j++){const yr=(j-jl)/Math.max(1,M-jl);for(let i=1;i<=N;i++){const k=ix(i,j);v[k]+=(c[1][k]-c[2][k]*.8+c[0][k]*.25-or)*26*dt;u[k]+=kes*(1-2.1*yr)*dt;}}
  izd();u0.set(u);v0.set(v);tasi(u,u0,Math.pow(.62,dt),dt);tasi(v,v0,Math.pow(.62,dt),dt);izd();u0.set(u);v0.set(v);
  const ka=Math.min(1,Math.abs(kes)*.0011*dt*60*.028);
  for(let q=0;q<3;q++){c0[q].set(c[q]);tasi(c[q],c0[q],0,dt);if(ka>0)for(let j=jl;j<=M;j++)for(let i=1;i<=N;i++){const k=ix(i,j);c[q][k]+=(hed[q]-c[q][k])*ka}}};
 o.seviye=function(nj,q){while(o.jl>nj&&o.jl>1){const j=--o.jl;for(let i=1;i<=N;i++){const k=ix(i,j),al=j<M?k+N+2:-1;for(let r=0;r<3;r++)c[r][k]=(al<0?0:c[r][al]*.3)+(r===q?(al<0?1:.7):0);u[k]=v[k]=0}}};
 o.dok=function(i0,q,g){const jl=o.jl;for(let j=jl;j<=Math.min(M,jl+9);j++)for(let i=Math.max(1,i0-4);i<=Math.min(N,i0+4);i++){const d=Math.exp(-((i-i0)*(i-i0)/5+(j-jl)*(j-jl)/34)),k=ix(i,j);v[k]=Math.min(75,v[k]+d*g);u[k]+=(Math.random()-.5)*d*g*1.2;for(let r=0;r<3;r++)c[r][k]+=((r===q?1:0)-c[r][k])*d*.16}};
 o.ayrim=function(h){const jl=o.jl;let s=0,n=0;for(let j=jl;j<=M;j+=2)for(let i=1;i<=N;i+=2){const k=ix(i,j);s+=Math.abs(c[0][k]-h[0])+Math.abs(c[1][k]-h[1])+Math.abs(c[2][k]-h[2]);n++}return n?s/n:0};
 o.ciz=function(){const D=im.data;for(let j=1;j<=M;j++){const jj=Math.max(j,Math.min(o.jl,M));for(let i=1;i<=N;i++){const k=ix(i,jj);let a=Math.pow(Math.max(c[0][k],0),1.6),b=Math.pow(Math.max(c[1][k],0),1.6),d=Math.pow(Math.max(c[2][k],0),1.6),t=a+b+d||1;a/=t;b/=t;d/=t;
   const e=i<4?.8:i>N-3?.86:1,q=((j-1)*N+i-1)*4;for(let r=0;r<3;r++)D[q+r]=(RENK[0][r]*a+RENK[1][r]*b+RENK[2][r]*d)*e;D[q+3]=255}}cx.putImageData(im,0,0)};
 return o}

/* ---------- sarma ---------- */
function sarma(c,x,y,rot,sc,ic,ez){c.save();c.translate(x,y);c.rotate(rot);c.scale(sc*(1+(ez||0)*.25),sc*(1-(ez||0)*.3));
 c.beginPath();c.moveTo(-38,-15);c.quadraticCurveTo(-47,0,-38,16);c.quadraticCurveTo(0,23,36,17);c.lineTo(36,-17);c.quadraticCurveTo(0,-22,-38,-15);c.closePath();c.fillStyle='#4F7A22';c.fill();
 c.save();c.clip();c.fillStyle='#76A332';c.beginPath();c.moveTo(-50,-24);c.lineTo(40,-24);c.lineTo(40,-3);c.quadraticCurveTo(0,-9,-50,1);c.fill();
 c.fillStyle='#35571A';c.beginPath();c.moveTo(-24,-24);c.quadraticCurveTo(-10,0,-30,26);c.lineTo(-25,26);c.quadraticCurveTo(-4,0,-18,-24);c.fill();
 c.strokeStyle='#B9DB5C';c.lineWidth=1.6;c.lineCap='round';c.beginPath();c.moveTo(-40,3);c.quadraticCurveTo(0,-4,36,0);for(const q of[-34,-12,8,24]){c.moveTo(q,0);c.lineTo(q+9,-13);c.moveTo(q,1);c.lineTo(q+8,14)}c.stroke();
 c.fillStyle=R.kopuk;c.fillRect(1,-26,17,52);c.fillStyle=R.nar;c.fillRect(1,-26,3,52);c.fillRect(15,-26,3,52);c.restore();
 c.fillStyle=R.nar;c.font='9px '+DELA;c.textAlign='center';c.save();c.translate(9.6,0);c.rotate(-Math.PI/2);c.fillText('ÖTV',0,3.2);c.restore();
 el(c,36,0,8.5,17.4,'#35571A');el(c,36.6,0,6.6,14.4,ic||'#8A8A2A');c.strokeStyle='#D3E58A';c.lineWidth=1.5;c.beginPath();for(let i=0;i<=26;i++){const a=i/26*TAU*2.2,r=i/26;c[i?'lineTo':'moveTo'](36.6+Math.cos(a)*5.4*r,Math.sin(a)*12*r)}c.stroke();c.restore()}
function buhar(c,x,y,h,w,t,faz,col,al){/* incelen kurdele */const L=[],P=[];for(let i=0;i<=12;i++){const u=i/12,cx=x+Math.sin(u*5-t*1.7+faz)*w*(.25+u),cy=y-u*h,k=Math.sin(u*Math.PI)*w*.34*(1-u*.3);L.push([cx-k,cy]);P.unshift([cx+k,cy])}
 c.save();c.globalAlpha=al;c.fillStyle=col;c.beginPath();L.concat(P).forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));c.closePath();c.fill();c.restore()}

function kur(kap,ay){
 ay=ay||{};if(!document.getElementById('lab-css')){const s=document.createElement('style');s.id='lab-css';s.textContent=CSS;document.head.appendChild(s)}
 const kok=document.createElement('div');kok.className='lab';kok.innerHTML=HTML;kap.appendChild(kok);
 const $=q=>kok.querySelector(q),$$=q=>[...kok.querySelectorAll(q)],sahne=$('.lab-sahne'),cv=sahne.querySelector('canvas');let c=cv.getContext('2d');
 const az=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');const sakin=()=>!!(az&&az.matches);
 const asamaEl=$$('.lab-asama'),kayB=$$('.lab-kay button'),kayI=$$('.lab-kay i'),kayY=$$('.lab-kay b'),sarB=$('.lab-sar'),yeniB=$('.lab-yeni'),nokB=$$('.lab-nok button'),gazI=$$('.lab-gaz i'),yz=$('.lab-yz'),nB=$('.lab-not h4'),nP=$('.lab-not p'),nK=$('.lab-not small'),icn=$('.lab-icn');
 let W=0,H=0,U=1,VW=500,dpr=1,t=0,son=0,raf=0,gorunur=false;

 const ak=Akis();
 const GH=272,WT=124,WB=102,DOL=236,NH=44;/* kap ölçüleri */
 let mod,mt,mik,dolu,akan,klav,gx,gv,ga,tut,hs,hv,kopuk,sig,dam,kabar,titre,kes,salla,kiv,sonNot,sarmalar,gaz,gazH,pat,yer,surI,hedef,surP,ust,secili;
 const kay=[{a:0},{a:0},{a:0}];
 function sifirla(){mod='kar';mt=0;mik=[0,0,0];dolu=0;akan=-1;klav=-1;gx=gv=ga=0;tut=null;hs=new Float32Array(NH);hv=new Float32Array(NH);kopuk=0;sig=[];dam=[];kabar=[];titre=0;kes=0;salla=0;kiv=0;sonNot='';gaz=gazH=0;pat=[];yer={};surI=-1;hedef=-1;surP=null;secili=-1;
  sarmalar=NOKTA.map((_,i)=>({i,d:'tepsi',x:0,y:0,r:0,ez:0,s:1}));ak.sif();ak.ciz();
  asamaEl[0].hidden=false;asamaEl[1].hidden=true;yeniB.hidden=true;$('.lab-nok').hidden=false;nokB.forEach(b=>b.disabled=false);gazI.forEach(b=>b.classList.remove('dol'));yz.textContent='%0';arayuz(true)}
 const oran=()=>{const s=mik[0]+mik[1]+mik[2];return s?mik.map(v=>v/s):[0,0,0]};
 const karis=(T,k)=>{const o=oran();if(!(o[0]+o[1]+o[2]))return css(T[0]);return css([0,1,2].map(r=>o[0]*T[0][r]+o[1]*T[1][r]+o[2]*T[2][r]),k)};
 function yaz(b,p,k){nB.textContent=b;nP.textContent=p;nK.textContent=k||''}
 let yuzde=[0,0,0],aSon=0;
 function arayuz(z){const o=oran(),y=o.map(v=>Math.round(v*100));if(dolu>0){const f=100-y[0]-y[1]-y[2];y[y.indexOf(Math.max(...y))]+=f}
  yuzde=y;y.forEach((v,i)=>{kayY[i].textContent='%'+v;kayI[i].style.transform='scaleX('+o[i]+')'});
  icn.textContent=AD.map((a,i)=>a.toLocaleLowerCase('tr')+' %'+y[i]).join(', ');
  const tam=dolu>=.999;sarB.disabled=!tam||mod!=='kar';sarB.textContent=tam?'Yaprağa sar':dolu<.02?'Kap dolunca sarılır':'Kap %'+Math.floor(dolu*100)+' dolu';
  if(mod==='kar'){const n=notBul(o[0],o[1],o[2],dolu);const k=dolu<.13?'':KIVAM[Math.min(3,Math.floor((1-sik(kiv/.75,0,1))*3.99))];if(n[0]!==sonNot||z){sonNot=n[0];yaz(n[0],n[1],k)}else if(nK.textContent!==k)nK.textContent=k}}

 function boyut(){const r=sahne.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;dpr=Math.min(2,window.devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);U=H/VH;VW=W/U;ciz()}
 /* ---- geometri ---- */
 const GY=518,cx0=()=>VW/2;
 const yarim=y=>lerp(WB,WT,sik(-y/GH,0,1));/* kap içi yarı genişlik, y<0 yukarı */
 const elY=(x,w)=>{const q=x/w;return 13*Math.sqrt(Math.max(0,1-q*q))};
 const yuz=x=>{const f=sik((x/yarim(-dolu*DOL)+1)/2,0,1)*(NH-1),i=Math.min(NH-2,f|0);return-dolu*DOL-lerp(hs[i],hs[i+1],f-i)};
 const kon=i=>{const x=cx0()+[-1,0,1][i]*Math.min(172,VW*.345);return[x,i===1?98:112]};
 const dud=[[54,-31],[-31,-44],[-36,-46]],AC=[1.02,-1.32,-1.2];
 function kayPoz(i){const k=kay[i],q=yum(k.a),[x,y]=kon(i),a=AC[i],hx=cx0()+gx+[-50,8,52][i],hy=214,co=Math.cos(a),si=Math.sin(a),d=dud[i],x1=hx-(d[0]*co-d[1]*si),y1=hy-(d[0]*si+d[1]*co);
  return{x:lerp(x,x1,q),y:lerp(y,y1,q)-Math.sin(q*Math.PI)*22+Math.sin(t*1.6+i*2)*3*(1-q),a:a*q*q}}
 function agiz(i){const p=kayPoz(i),d=dud[i],co=Math.cos(p.a),si=Math.sin(p.a);return[p.x+d[0]*co-d[1]*si,p.y+d[0]*si+d[1]*co]}

 /* ---- kaynak çizimleri ---- */
 function kase(p){c.save();c.translate(p.x,p.y);c.rotate(p.a);
  // çırpıcı (arkada)
  c.save();c.translate(-14,-34);c.rotate(-.5-p.a*.35);c.fillStyle='#D9B777';for(let i=-5;i<=5;i++){c.strokeStyle=i%2?'#D9B777':'#B98F4B';c.lineWidth=2.3;c.beginPath();c.moveTo(i*1.3,-26);c.quadraticCurveTo(i*3.7,-12,i*2.6,8);c.stroke()}
  c.fillStyle='#E7CB92';c.fillRect(-7.5,-62,15,38);c.fillStyle='#1B1733';c.fillRect(-8.5,-30,17,4);c.fillStyle='#B98F4B';c.fillRect(-7.5,-62,4,32);el(c,0,-62,7.5,2.6,'#F5E2B6');c.restore();
  el(c,0,-31,56,13,'#F6E7B4');el(c,0,-30,51,10.4,'#5F8A24');el(c,2,-28.4,47,8,'#A0C242');c.strokeStyle='#D3E58A';c.lineWidth=2;c.beginPath();c.ellipse(4,-28,28,4,0,.4,3.6);c.stroke();for(let i=0;i<7;i++)el(c,-34+i*11,-26+Math.sin(i*2)*3,2.6,1.4,'#D3E58A');
  c.beginPath();c.moveTo(-56,-31);c.bezierCurveTo(-55,8,-34,30,-20,31);c.lineTo(20,31);c.bezierCurveTo(34,30,55,8,56,-31);c.bezierCurveTo(40,-14,-40,-14,-56,-31);c.closePath();c.fillStyle='#C2273D';c.fill();
  c.save();c.clip();c.fillStyle='#F6E7B4';c.beginPath();c.moveTo(-60,-34);c.lineTo(60,-34);c.lineTo(60,-6);c.quadraticCurveTo(46,12,36,-1);c.quadraticCurveTo(26,-10,16,6);c.quadraticCurveTo(6,20,-6,2);c.quadraticCurveTo(-18,-8,-28,8);c.quadraticCurveTo(-42,18,-60,-10);c.fill();c.fillStyle='#8E1525';c.beginPath();c.moveTo(60,-20);c.quadraticCurveTo(44,24,8,34);c.lineTo(60,40);c.fill();c.fillStyle='#FFFDF0';c.beginPath();c.moveTo(-48,-17);c.quadraticCurveTo(-44,6,-34,16);c.lineTo(-30,14);c.quadraticCurveTo(-40,2,-42,-15);c.fill();c.restore();
  c.fillStyle='#8E1525';c.fillRect(-19,30,38,6);c.restore()}
 function karton(p){c.save();c.translate(p.x,p.y);c.rotate(p.a);el(c,0,-44,33,8,'#E3D6A6');el(c,0,-43,29,5.8,'#3A2016');el(c,-3,-42,23,3.6,'#7A4424');
  c.beginPath();c.moveTo(-33,-44);c.lineTo(-24,44);c.quadraticCurveTo(0,51,24,44);c.lineTo(33,-44);c.bezierCurveTo(22,-33,-22,-33,-33,-44);c.fillStyle='#FFF1C9';c.fill();
  c.save();c.clip();c.fillStyle='#F28A2E';c.beginPath();c.moveTo(-40,-14);c.quadraticCurveTo(0,-4,40,-14);c.lineTo(40,24);c.quadraticCurveTo(0,34,-40,24);c.fill();c.fillStyle='#D8C58A';c.beginPath();c.moveTo(20,-50);c.lineTo(13,52);c.lineTo(40,52);c.lineTo(40,-50);c.fill();c.fillStyle='#C66A17';c.beginPath();c.moveTo(18,-8.5);c.lineTo(40,-14);c.lineTo(40,24);c.lineTo(15,29);c.fill();c.restore();
  c.fillStyle='#1B1733';c.textAlign='center';c.font='13px '+DELA;c.save();c.rotate(-.06);c.fillText('Patrit',-3,9);c.font='700 10px '+GOV;c.fillText('(değil)',-3,19.5);c.restore();
  c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(0,-60,34,1.02,2.12);c.stroke();c.restore()}
 function kupa(p){c.save();c.translate(p.x,p.y);c.rotate(p.a);
  c.strokeStyle='#F6E7B4';c.lineWidth=9;c.lineCap='round';c.beginPath();c.moveTo(36,-24);c.bezierCurveTo(66,-26,64,28,33,26);c.stroke();c.strokeStyle='#C9B87F';c.lineWidth=2.5;c.beginPath();c.moveTo(38,-19);c.bezierCurveTo(57,-19,56,20,35,20);c.stroke();
  const g=()=>{c.beginPath();c.moveTo(-36,-46);c.lineTo(-33,40);c.quadraticCurveTo(0,49,33,40);c.lineTo(36,-46);c.quadraticCurveTo(0,-39,-36,-46);c.closePath()};g();c.fillStyle='#F6E7B4';c.fill();
  c.save();c.beginPath();c.moveTo(-31,-46);c.lineTo(-28,34);c.quadraticCurveTo(0,40,28,34);c.lineTo(31,-46);c.closePath();c.clip();c.fillStyle='#5a4a2c';c.fillRect(-40,-50,80,100);c.rotate(-p.a);const ly=-34+Math.abs(p.a)*18;c.fillStyle='#E8A317';c.fillRect(-90,ly,180,180);c.fillStyle='#F7C552';for(let i=0;i<9;i++){const yy=((i*29+t*34)%88);el(c,-26+(i*37%56)+Math.sin(t*3+i)*2,48-yy,1.7,1.7,'#FFE9A8')}c.restore();
  c.save();g();c.clip();c.fillStyle='#B87608';c.globalAlpha=.5;for(let i=0;i<4;i++)c.fillRect(-22+i*13,-20,3,56);c.globalAlpha=1;c.fillStyle='#fff';c.fillRect(-26,-28,5,56);c.restore();
  if(1){const q=1-sik(Math.abs(p.a)*.35,0,1);for(const b of[[-26,-48,12],[-8,-54,15],[12,-52,14],[27,-47,11],[2,-45,14],[-34,-38,8],[-31,-28,5]])el(c,b[0],b[1],b[2]*q,b[2]*.86*q,R.kopuk);el(c,-10,-58,6*q,3*q,'#fff');el(c,14,-55,5*q,2.6*q,'#fff');el(c,22,-44,4,2.5,'#E9D49A')}c.restore()}

 /* ---- kap ---- */
 function icYol(){const w=WB;c.beginPath();c.moveTo(-WT,-GH);c.lineTo(-w-1,-22);c.quadraticCurveTo(-w,2,-w+24,7);c.quadraticCurveTo(0,17,w-24,7);c.quadraticCurveTo(w,2,w+1,-22);c.lineTo(WT,-GH);c.closePath()}
 function kabCiz(gx_,gy,ang,sc,dok){c.save();c.translate(gx_,gy);c.rotate(ang);c.scale(sc,sc);
  // arka cam
  c.beginPath();c.moveTo(-WT-8,-GH);c.lineTo(-WB-10,-10);c.quadraticCurveTo(-WB-8,24,-WB+18,27);c.quadraticCurveTo(0,35,WB-18,27);c.quadraticCurveTo(WB+8,24,WB+10,-10);c.lineTo(WT+8,-GH);c.closePath();c.fillStyle='#3B3570';c.fill();
  // kulp
  c.strokeStyle='#8F8AC4';c.lineWidth=17;c.lineCap='round';c.beginPath();c.moveTo(WT+2,-GH+56);c.bezierCurveTo(WT+66,-GH+54,WT+52,-62,WB+16,-58);c.stroke();c.strokeStyle='#3B3570';c.lineWidth=8;c.stroke();c.strokeStyle='#F4F1FF';c.lineWidth=3;c.beginPath();c.moveTo(WT+18,-GH+52);c.bezierCurveTo(WT+54,-GH+58,WT+50,-GH+120,WT+38,-GH+150);c.stroke();
  el(c,0,-GH,WT+4,17,'#2C2658');
  if(dok===undefined)sivi();else if(dok>0){icYol();c.save();c.clip();c.rotate(-ang);/* devrilirken yatay yüzey */const L=lerp(150,-150,dok);c.fillStyle=karis(RENK);c.fillRect(-420,-L+20,840,800);c.fillStyle=karis(KOPR);c.fillRect(-420,-L+12,840,12);c.restore()}
  // ön cam: taban merceği
  c.beginPath();c.moveTo(-WB-4,2);c.quadraticCurveTo(-WB,12,-WB+24,14);c.quadraticCurveTo(0,23,WB-24,14);c.quadraticCurveTo(WB,12,WB+4,2);c.quadraticCurveTo(WB+6,24,WB-18,27);c.quadraticCurveTo(0,35,-WB+18,27);c.quadraticCurveTo(-WB-6,24,-WB-4,2);c.fillStyle='#8F8AC4';c.fill();
  if(dolu>.02&&dok===undefined){c.fillStyle=karis(RENK,1.12);c.globalAlpha=.75;c.beginPath();c.moveTo(-60,20);c.quadraticCurveTo(0,28,60,20);c.quadraticCurveTo(0,33,-60,20);c.fill();c.globalAlpha=1}
  c.fillStyle='#F4F1FF';c.beginPath();c.moveTo(-88,21);c.quadraticCurveTo(-70,27,-40,28);c.lineTo(-40,25);c.quadraticCurveTo(-70,23,-88,18);c.fill();
  // cam duvarları
  for(const d of[-1,1]){c.beginPath();c.moveTo(d*(WT+8),-GH);c.lineTo(d*(WB+10),-10);c.quadraticCurveTo(d*(WB+9),14,d*(WB-6),22);c.quadraticCurveTo(d*(WB+2),6,d*(WB+2),-20);c.lineTo(d*(WT+1),-GH);c.closePath();c.fillStyle=d<0?'#C9C5EE':'#8F8AC4';c.fill()}
  // yansımalar
  c.fillStyle='#fff';c.globalAlpha=.62;c.beginPath();c.moveTo(-WT+13,-GH+24);c.quadraticCurveTo(-WT+20,-GH+20,-WT+31,-GH+25);c.lineTo(-WB+18,-62);c.quadraticCurveTo(-WB+13,-54,-WB+8,-62);c.closePath();c.fill();
  c.beginPath();c.moveTo(-WB+9,-46);c.lineTo(-WB+18,-46);c.lineTo(-WB+20,-26);c.quadraticCurveTo(-WB+13,-22,-WB+10,-30);c.fill();
  c.globalAlpha=.3;c.beginPath();c.moveTo(-WT+37,-GH+27);c.lineTo(-WT+43,-GH+28);c.lineTo(-WB+29,-70);c.lineTo(-WB+24,-70);c.fill();
  c.globalAlpha=.42;c.beginPath();c.moveTo(WT-12,-GH+40);c.lineTo(WT-7,-GH+38);c.lineTo(WB-5,-30);c.quadraticCurveTo(WB-12,-14,WB-26,-6);c.quadraticCurveTo(WB-13,-20,WB-11,-34);c.closePath();c.fill();c.globalAlpha=1;
  // ölçek
  c.textAlign='right';c.lineCap='butt';for(const m of[[.25,'emekli'],[.5,'asgari'],[.75,'bürokrat'],[1,'itibar']]){const y=-m[0]*DOL+9,w=yarim(y)-18;c.fillStyle='#FFF1C9';c.strokeStyle='#1B1733';c.lineWidth=3.5;c.lineJoin='round';c.strokeRect(w-20,y,20,3);c.fillRect(w-20,y,20,3);c.font='700 14.5px '+GOV;c.strokeText(m[1],w-26,y+6);c.fillText(m[1],w-26,y+6);for(let i=1;i<4&&m[0]>0;i++){const yy=y+i*DOL/16;c.fillRect(yarim(yy)-27,yy,9,2)}}
  // ağız halkası
  c.strokeStyle='#C9C5EE';c.lineWidth=6;c.beginPath();c.ellipse(0,-GH,WT+5,17,0,0,TAU);c.stroke();c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.ellipse(0,-GH,WT+5,17,0,2.0,3.5);c.stroke();c.beginPath();c.ellipse(0,-GH,WT+5,17,0,5.4,5.9);c.stroke();
  c.fillStyle='#C9C5EE';c.beginPath();c.moveTo(-WT-3,-GH-9);c.quadraticCurveTo(-WT-22,-GH-10,-WT-25,-GH-3);c.quadraticCurveTo(-WT-16,-GH+8,-WT-3,-GH+16);c.closePath();c.fill();c.restore()}
 function sivi(){if(dolu<.004)return;const n=30,w=yarim(-dolu*DOL)+1,on=[],ar=[];for(let i=0;i<=n;i++){const x=-w+2*w*i/n,y=yuz(x),e=elY(x,w);on.push([x,y+e]);ar.push([x,y-e])}
  c.save();icYol();c.clip();
  c.save();c.beginPath();c.moveTo(-w-20,60);c.lineTo(-w-20,on[0][1]);on.forEach(q=>c.lineTo(q[0],q[1]));c.lineTo(w+20,on[n][1]);c.lineTo(w+20,60);c.closePath();c.clip();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(ak.cv,-WT,-GH,WT*2,GH+20);
  // kabarcıklar
  const o=oran();for(const b of kabar){const x=b.x+Math.sin(t*4+b.f)*2;c.globalAlpha=.8;c.strokeStyle='#FFF6D6';c.lineWidth=1.3;c.beginPath();c.arc(x,b.y,b.r,0,TAU);c.stroke();c.fillStyle='#fff';c.fillRect(x-b.r*.4,b.y-b.r*.5,1.6,1.6)}c.globalAlpha=1;
  c.restore();
  // üst yüzey
  c.beginPath();on.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));for(let i=n;i>=0;i--)c.lineTo(ar[i][0],ar[i][1]);c.closePath();c.fillStyle=karis(RENK,1.16);c.fill();c.strokeStyle=karis(KOPR);c.lineWidth=2.5;c.beginPath();on.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]));c.stroke();
  // köpük
  if(kopuk>1.5){const kr=karis(KOPR),kk=karis(KOPR,.86),h=kopuk;c.fillStyle=kk;c.beginPath();on.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]+3));for(let i=n;i>=0;i--)c.lineTo(ar[i][0],ar[i][1]-h*.8);c.closePath();c.fill();
   const r=K.rng(7),m=22;for(let s=0;s<3;s++)for(let i=0;i<=m;i++){const j=r(),q=r(),x=-w+2*w*(i+(s%2)*.5)/m,e=elY(x,w),y=yuz(x)+(s===0?-e-h*.75:s===1?-h*.55:e-h*.32),rr=(4+q*5)*sik(h/14,.35,1.25)*(1+Math.sin(t*2+i*1.7+s)*.05);el(c,x+j*3,y+q*3,rr*1.15,rr,kr)}
   const r2=K.rng(3);for(let i=0;i<26;i++){const x=(r2()*2-1)*w*.92,q=r2(),e=elY(x,w),y=yuz(x)-h*.5+(q*2-1)*e*.8,b=1.4+r2()*2.6;c.strokeStyle=kk;c.lineWidth=1.2;c.beginPath();c.arc(x,y,b*sik(h/12,.5,1.2),0,TAU);c.stroke();if(i%3===0)el(c,x-2,y-2,2.6,1.5,'#FFFDF0')}}
  c.restore()}

 /* ---- karıştırma fiziği ---- */
 function karFizik(dt){
  const aktif=mod==='kar'&&dolu<.9995?(akan>=0?akan:klav):-1;
  kay.forEach((k,i)=>{const h=i===aktif?1:0;k.a=sik(k.a+(h?dt*3.4:-dt*3),0,1);
   if(h&&k.a>.9){k.b=(k.b||0)+dt;const ad=.011;while(k.b>ad){k.b-=ad;const [x,y]=agiz(i),w=i===1?8:i===0?11:10;sig.push({q:i,x:x+Math.sin(t*9)*1.2,y,vx:[34,-30,-34][i]+Math.sin(t*6.3)*4,vy:46,w:w*(1+Math.sin(t*23)*.09),n:k.y||0})}}else if(k.a<.9){k.y=(k.y||0)+1;k.b=0}});
  // akan damlalar
  const gX=cx0()+gx;for(let i=0;i<sig.length;i++){const s=sig[i];s.vy+=1250*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;const lx=s.x-gX,w=yarim(-dolu*DOL)-9;let L=lx;if(s.y>GY-GH)L=sik(lx,-w,w);s.x=gX+L;const sy=GY+(dolu>.004?yuz(L):4);
   if(s.y>sy){sig.splice(i--,1);const v=.0015;if(dolu<1){mik[s.q]+=v;dolu=Math.min(1,dolu+v);if(dolu>=.999){dolu=1;ses('kazan')}}
    const nj=Math.max(1,Math.round((GH-dolu*DOL)/(GH+20)*M)+1);ak.seviye(nj,s.q);const gi=sik(Math.round((L+WT)/(2*WT)*N),2,N-1);ak.dok(gi,s.q,4.6);
    const hi=Math.round((L/yarim(-dolu*DOL)+1)/2*(NH-1));for(let q=-3;q<=3;q++){const k=hi+q;if(k>=0&&k<NH)hv[k]-=(7-Math.abs(q)*2)*3.1}
    kopuk=Math.min(34,kopuk+[.075,.03,.2][s.q]);
    if(Math.random()<.3)dam.push({x:s.x,y:sy-4,vx:(Math.random()-.5)*190,vy:-90-Math.random()*190,r:1.6+Math.random()*2.8,q:s.q});
    if(Math.random()<[.1,.05,.5][s.q])kabar.push({x:L+(Math.random()-.5)*36,y:yuz(L)+20+Math.random()*Math.min(110,dolu*170),r:1.3+Math.random()*2.8,f:Math.random()*9})}}
  // kap hareketi
  const sin=Math.max(20,(VW-WT*2-60)/2),ov=gv;let hx=tut?sik(tut.h,-sin,sin):0;if(salla>0){salla-=dt;hx=Math.sin(t*17)*46*Math.min(1,salla*2)}
  gv+=((hx-gx)*(tut||salla>0?260:120)-gv*(tut||salla>0?20:11))*dt;gx+=gv*dt;ga+=(sik(-gv*.00055,-.26,.26)-ga)*Math.min(1,dt*12);
  const iv=(gv-ov)/Math.max(dt,.001);kes+=(iv-kes)*.4;
  // dalga
  const eg=Math.tan(ga)*WT*1.1;for(let a=0;a<2;a++){const d=dt/2;for(let i=0;i<NH;i++){const q=i/(NH-1)*2-1,l=hs[Math.max(0,i-1)],r=hs[Math.min(NH-1,i+1)];hv[i]+=((l+r-2*hs[i])*900+(q*eg-hs[i])*46-hv[i]*2.6-kes*q*.42)*d}let o=0;for(let i=0;i<NH;i++){hs[i]+=hv[i]*d;o+=hs[i]}o/=NH;const mx=Math.min(26,6+dolu*60);for(let i=0;i<NH;i++){hs[i]-=o;if(Math.abs(hs[i])>mx){hs[i]=sik(hs[i],-mx,mx);hv[i]*=.5}}}
  const gu=Math.abs(kes);if(gu>900&&dolu>.05){kopuk=Math.min(34,kopuk+dt*(oran()[2]*26+oran()[0]*10+3));if(Math.random()<dt*22)dam.push({x:gX+(Math.random()-.5)*WT*1.5,y:GY-dolu*DOL-8,vx:-kes*.03+(Math.random()-.5)*80,vy:-170-Math.random()*150,r:2+Math.random()*3,q:[0,1,2].sort(()=>Math.random()-.5).find(q=>mik[q]>0)})}
  ak.adim(Math.min(dt,.03),sik(kes*.075,-260,260),oran());
  const o=oran(),kt=dolu<.01?0:3+o[2]*15+o[0]*7;kopuk+=(kt-kopuk)*(1-Math.exp(-dt*(kopuk>kt?.35:.5)));
  if(o[2]>.05&&kabar.length<46&&Math.random()<dt*24*o[2])kabar.push({x:(Math.random()*2-1)*WB*.85,y:2,r:1+Math.random()*2.2,f:Math.random()*9});
  kabar=kabar.filter(b=>{b.y-=(34+b.r*14)*dt;return b.y>yuz(b.x)+3});
  dam=dam.filter(p=>{p.vy+=1000*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const lx=p.x-gX;if(p.y<GY-GH&&Math.abs(lx)>WT)return p.y<VH+20;if(p.y>GY-GH&&p.vy>0){const w=yarim(p.y-GY)-5;if(Math.abs(lx)<WT+20){p.x=gX+sik(lx,-w,w)}}return !(p.vy>0&&p.y>GY+yuz(sik(lx,-WB,WB))&&Math.abs(lx)<WT)&&p.y<VH+20})}
 function akisCiz(){c.lineCap='round';for(let g=0;g<2;g++)for(let q=0;q<3;q++){let o=null;const L=sig.filter(s=>s.q===q);for(let i=0;i<L.length;i++){const s=L[i],w=Math.max(4.4,s.w*Math.sqrt(46/s.vy)*1.75+2.4);if(o&&o.n===s.n&&Math.abs(o.y-s.y)<70){c.strokeStyle=g?css(q===2?KOPR[2]:RENK[q],q===2?1:1.38):css(RENK[q]);c.lineWidth=g?w*.24:w;const k=g?-w*.2:0;c.beginPath();c.moveTo(o.x+k,o.y);c.lineTo(s.x+k,s.y);c.stroke()}else if(!g)el(c,s.x,s.y,w*.62,w*.7,css(RENK[q]));o=s}
   if(!g&&L.length){const a=L[0];const w=Math.max(4.4,a.w*Math.sqrt(46/a.vy)*1.75+2.4);el(c,a.x,a.y,w*.6,w*.85,css(RENK[q]))}}
  for(const p of dam){el(c,p.x,p.y,p.r,p.r*(1+Math.min(.5,Math.abs(p.vy)*.001)),css(RENK[p.q]||RENK[0]));el(c,p.x-p.r*.3,p.y-p.r*.3,p.r*.3,p.r*.3,'#fff')}}

 function zemin1(){c.fillStyle='#1B1733';c.fillRect(0,0,VW,VH);const x=cx0();for(const q of[[330,'#231E44'],[252,'#2C2553'],[172,'#352D66']])el(c,x,310,q[0],q[0],q[1]);
  c.fillStyle='#F28A2E';c.fillRect(0,532,VW,28);c.fillStyle='#C66A17';c.fillRect(0,532,VW,5)}
 function karCiz(){zemin1();const o=oran();
  el(c,cx0()+gx,545,WB+30,8,'#8E3F0C');
  c.save();c.translate(cx0()+gx,GY);kabarBuhar(-1);c.restore();
  const on=[];kay.forEach((k,i)=>{if(k.a>.02)on.push(i)});
  [0,1,2].filter(i=>!on.includes(i)).forEach(kayCiz);
  /* akış kabın arkasından değil içinden: önce kap gövdesi, akış cam ile sıvı arasında */
  kabCiz(cx0()+gx,GY,ga,1);
  c.save();c.beginPath();c.rect(0,0,VW,GY+(dolu>.004?yuz(0)+16:10));c.clip();akisCiz();c.restore();
  on.forEach(kayCiz);
  c.save();c.translate(cx0()+gx,GY);kabarBuhar(1);c.restore();
  if(dolu<.01&&akan<0&&klav<0){c.fillStyle='#F6E7B4';c.textAlign='center';c.font='700 16px '+GOV;c.fillText('Bir kaynağa',cx0()+gx-22,GY-92);c.fillText('basılı tut',cx0()+gx-22,GY-72)}}
 function kabarBuhar(y){if(dolu<.1)return;const o=oran(),g=(o[0]*.7+o[1])*sik(dolu*2,0,1);if(g<.1)return;for(let i=0;i<4;i++)if((i%2?1:-1)===y)buhar(c,-66+i*44,-dolu*DOL-kopuk-14,130+i%2*40,22,t,i*1.9,'#F6E7B4',(y>0?.2:.3)*g)}
 function kayCiz(i){const p=kayPoz(i);[kase,karton,kupa][i](p);const k=1-kay[i].a*2;if(k>0){c.globalAlpha=k;c.fillStyle='#FFF1C9';c.textAlign='center';c.font='17px '+DELA;c.fillText(AD[i],kon(i)[0],kon(i)[1]+70);c.globalAlpha=1}}

 /* ---- sarma animasyonu ---- */
 const TS=[1.15,2.15,2.75,3.6];let kesS=0;
 function tepsi(i){return[62,96+i*76]}
 function sarCiz(){const T=mt,x=cx0();zemin1();
  // krem daire süpürmesi
  const q=yum(T/.8);el(c,x,330,q*VW*1.1+1,q*VW*1.1+1,R.kopuk);if(q>=1){c.save();zemin2(0,sek((T-.8)/.5));c.restore()}
  const lx=x+10,ly=372,lw=Math.min(400,VW*.8),gir=sek(T/.55),ro=yum((T-TS[0])/(TS[1]-TS[0])),lh=170*(1-ro);
  if(T<TS[2]+.05){c.save();c.translate(lx,lerp(VH+160,ly,sik(gir,0,1.1)));
   // yaprak
   if(lh>4){const top=-85+170*ro;c.beginPath();c.moveTo(-lw/2,top);const n=11;for(let i=1;i<=n;i++)c.lineTo(-lw/2+lw*i/n,top+(i%2?-7:0)*(1-ro));c.quadraticCurveTo(lw/2+26,(top+85)/2,lw/2,85);for(let i=1;i<=n;i++)c.lineTo(lw/2-lw*i/n,85+(i%2?7:0));c.quadraticCurveTo(-lw/2-26,(top+85)/2,-lw/2,top);c.closePath();c.fillStyle='#5F8A24';c.fill();
    c.save();c.clip();c.fillStyle='#76A332';c.fillRect(-lw,-120,lw*2,118);c.strokeStyle='#B9DB5C';c.lineWidth=4;c.beginPath();c.moveTo(-lw/2-20,0);c.lineTo(lw/2+20,0);c.stroke();c.lineWidth=2;c.beginPath();for(let i=-6;i<7;i++){c.moveTo(i*lw/12,0);c.lineTo(i*lw/12+34,-90);c.moveTo(i*lw/12,0);c.lineTo(i*lw/12+34,90)}c.stroke();
    // dolgu
    const d=yum((T-.45)/.65);if(d>0){const r=K.rng(5);c.fillStyle=karis(RENK,.85);c.beginPath();c.ellipse(0,38,lw*.44*d,30*Math.sqrt(d),0,0,TAU);c.fill();c.lineCap='round';for(let i=0;i<70*d;i++){c.strokeStyle=css(RENK[[0,0,1,2][i%4]&&mik[[0,0,1,2][i%4]]>0?[0,0,1,2][i%4]:mik[0]>0?0:mik[1]>0?1:2],.8+r()*.5);c.lineWidth=3;const a=(r()*2-1)*lw*.42*d,b=38+(r()*2-1)*24*d;c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(a+8,b-6+r()*10,a+18,b+r()*6-3);c.stroke()}}c.restore()}
   // rulo
   if(ro>0){const ry=-85+170*ro,rr=10+20*Math.sqrt(ro);const ay=yum((T-TS[1])/(TS[2]-TS[1])),yy=lerp(ry-4,20,ay);const n=6,pw=lw/n;for(let i=0;i<n;i++){const kk=sik((T-TS[1]-i*.06)/.16,0,1),dx=(i-2.5)*(pw+ay*7);if(ay<=0&&i)continue;if(ay<=0){c.fillStyle='#4F7A22';c.beginPath();c.ellipse(-lw/2,yy,rr*.45,rr,0,Math.PI/2,-Math.PI/2);c.ellipse(lw/2,yy,rr*.45,rr,0,-Math.PI/2,Math.PI/2);c.fill();c.fillStyle='#76A332';c.fillRect(-lw/2,yy-rr*.82,lw,rr*.7);c.strokeStyle='#B9DB5C';c.lineWidth=2;const o=(T*160)%36;c.beginPath();for(let q=-lw/2;q<lw/2;q+=36){c.moveTo(q,yy-rr*.8);c.lineTo(q+20,yy+rr*.8)}c.stroke();el(c,lw/2,yy,rr*.45,rr*.92,'#35571A');el(c,lw/2,yy,rr*.32,rr*.7,karis(RENK))}
      else{sarma(c,dx,yy-Math.sin(kk*Math.PI)*16,0,pw/88,karis(RENK),0);if(kk>0&&kk<1&&i<5){c.fillStyle=R.nar;c.fillRect(dx+pw/2,yy-90,5,170)}}}}
   c.restore()}
  // kap döküyor
  const kc=yum((T-.8)/.4),ge=yum(T/.42),gx1=lerp(x,x+Math.min(105,VW*.2),ge)+kc*VW,gy1=lerp(GY,250,ge)-kc*160,an=-1.95*yum((T-.12)/.5);
  if(kc<1){const d=T<.2?undefined:sik(1-(T-.35)/.6,0,1)*dolu;kabCiz(gx1,gy1,an,lerp(1,.58,ge),d);if(T>.42&&T<1.02){c.strokeStyle=karis(RENK);c.lineWidth=20*Math.sin((T-.42)/.6*Math.PI)+3;c.lineCap='round';const ax=gx1-170*.95*lerp(1,.9,ge),ay=gy1+58;c.beginPath();c.moveTo(ax+6,ay-4);c.quadraticCurveTo(ax-26,ay+14,ax-30,408);c.stroke();c.strokeStyle=karis(KOPR);c.lineWidth=3;c.stroke()}}
  // parçalar tepsiye
  const u=(T-TS[2])/(TS[3]-TS[2]);if(u>0){kurtSahne(lerp(VW+190,kurtX(),sek(u)));tepsiCiz(cik(u*1.6));const pw=lw/6;for(let i=0;i<6;i++){const k=yum((u-i*.05)/.7),b=tepsi(i),sx=lx+(i-2.5)*(pw+7),sy=ly+20;sarma(c,lerp(sx,b[0],k),lerp(sy,b[1],k)-Math.sin(k*Math.PI)*90,k*TAU,lerp(pw/88,1,k),karis(RENK),0)}}
  const ks=T>TS[1]?Math.min(5,Math.floor((T-TS[1])/.07)):0;if(ks>kesS){kesS=ks;ses('tik')}
  if(T>TS[3])asama2()}
 function asama2(){mod='yer';mt=0;asamaEl[0].hidden=true;asamaEl[1].hidden=false;yaz('Dozaj: göz kararı','Altı sarma, altı oyuk. Prospektüste “vücudun ihmal edilmiş bölgeleri” yazıyor, o yüzden önce emekliyi aramışlar.','Tıkıştırmak için sürükle ya da düğmeye bas')}

 /* ---- yerleştirme ---- */
 const KS=3.95,KY=522,kurtX=()=>VW-148;
 let kO={ul:0,kos:0,x:0};
 function nokYer(n,kx,ky,o){let x=n.x,y=n.y;const b=o.boost||0,f=t*(9+b*7),k=o.kos||0,eg=.28*k,don=(px,py,a)=>{const co=Math.cos(a),si=Math.sin(a),dx=x-px,dy=y-py;x=px+dx*co-dy*si;y=py+dx*si+dy*co};let r=n.r;if(n.kafa){const a=-eg*.8-(o.uluma||0)*.9+Math.sin(f*.5)*.04*k;don(4,-89,a);r+=a}don(-4,-40,eg);r+=eg;y-=Math.abs(Math.sin(f))*4*k;return[kx+x*KS,ky+y*KS,r]}
 function zemin2(g,b){b=b===undefined?1:Math.max(0,b);c.fillStyle=R.kopuk;c.fillRect(0,0,VW,VH);const kx=kurtX()-10;el(c,kx,270,(212+g*26)*b,(212+g*26)*b,'#F0C24B');
  // hız çizgileri
  if(g>.02){const r=K.rng(11),n=Math.round(6+g*34);for(let i=0;i<n;i++){const y=r()*520+6,sp=.6+r()*1.2,l=(60+r()*170)*(.4+g),x=VW+l-((t*(260+g*1300)*sp+r()*2000)%(VW+l*2)),h=2+r()*5*g;c.fillStyle=['#8DB03A','#F28A2E','#5F8A24'][i%3];yol(c,[x,y,x+l,y-h/2,x+l,y+h/2],c.fillStyle)}}
  c.fillStyle='#2F4A1E';c.fillRect(0,512,VW,48);if(g>0){c.fillStyle='#8DB03A';for(let i=0;i<7;i++){const x=((i*113-t*g*620)%(VW+120)+VW+120)%(VW+120)-100;c.fillRect(x,532,70,6)}}}
 function tepsiCiz(k){const x=lerp(-130,0,k);c.fillStyle='#1B1733';c.fillRect(x,46,124,476);c.fillStyle='#F28A2E';c.fillRect(x+124,46,6,476);c.fillStyle='#FFF1C9';c.textAlign='center';c.font='15px '+DELA;c.fillText('6 doz',x+62,36);if((mod==='yer'||mod==='dol'||mod==='pat')&&!sarmalar.some(s=>s.d==='tepsi'||s.d==='sur')){c.fillStyle='#F0C24B';c.font='19px '+DELA;c.fillText('Bitti',x+62,272);c.fillStyle='#FFF1C9';c.font='700 14px '+GOV;c.fillText('Zamlısı',x+62,296);c.fillText('yolda',x+62,314)}}
 function kurtSahne(kx,o){o=o||{};const b=o.boost===undefined?gaz:o.boost,g=b;const ky=KY+(o.dy||0);
  el(c,kx,KY+5,96,8,'#1C2E12');c.save();c.translate(kx,ky);c.scale(o.ex||1,o.ey||1);c.translate(-kx,-ky);
  if(b>.02&&!o.kos){ // kabaran arka kürk
   c.save();c.translate(kx,ky);c.scale(KS,KS);c.lineWidth=2.1;const dal=1+Math.sin(t*14)*.08*b;K.tuy(c,-3,-60,15,25,(3+b*13)*dal,70,R.kurkK,21,3*b,1.6,5.2);K.tuy(c,2,-91,13,13,(3+b*12)*dal,54,R.kurkK,22,3*b,1.9,5);K.tuy(c,-3,-60,14,24,(1+b*8)*dal,56,R.kurkA,23,3*b,1.8,5);c.restore()}
  K.kurt(c,kx,ky,KS,{t,kos:o.kos||0,boost:b,uluma:o.uluma||0,hava:o.hava});
  const oo={boost:b,uluma:o.uluma,kos:o.kos};
  for(const s of sarmalar)if(s.d==='takili'){const n=NOKTA[s.n],q=nokYer(n,kx,ky,oo);
    if(n.id==='yanak'){el(c,q[0]-4,q[1]+4,30+s.ez*8,25+s.ez*8,R.kurkA);c.save();c.beginPath();c.rect(q[0]+2,q[1]-60,90,120);c.clip();sarma(c,q[0]+2,q[1]+5,q[2],.84,karis(RENK),s.ez);c.restore();c.lineWidth=5;K.tuy(c,q[0]-6,q[1]+4,22,18,12,20,R.kurk,31,0,1.7,4.4)}
    else{sarma(c,q[0],q[1],q[2],.88,karis(RENK),s.ez);const ux=q[0]-Math.cos(q[2])*37,uy=q[1]-Math.sin(q[2])*37;c.lineWidth=5.2;const kr=n.id==='gogus'?R.kurkA:n.id==='cep'?R.yelek:R.kurk;if(n.id==='cep'){c.save();c.translate(ux,uy);c.rotate(q[2]+Math.PI/2);c.fillStyle='#8E5E18';c.fillRect(-21,-6,42,30);c.fillStyle=R.yelek;c.fillRect(-19,-3,38,25);c.strokeStyle=R.kopuk;c.lineWidth=1.6;c.setLineDash([4,3]);c.strokeRect(-15,1,30,17);c.setLineDash([]);c.restore()}else{K.tuy(c,ux,uy,13,13,17,24,kr,40+s.n,0);K.tuy(c,ux-3,uy+3,8,8,14,14,n.id==='gogus'?R.kurk:R.kurkA,50+s.n,0)}}}
  c.restore();
  if(b>.02)for(let i=0;i<Math.ceil(b*8);i++){const q=[[-50,-250],[30,-330],[-90,-170],[60,-240],[-20,-400],[-120,-120],[80,-120],[10,-180]][i];buhar(c,kx+q[0],ky+q[1],110+b*70,13+b*7,t*1.4,i*2.1,i%2?'#8DB03A':'#5F8A24',.5+.3*Math.sin(t*2+i))}}
 function yerGun(dt){if(sakin())titre=0;titre=Math.max(0,titre-dt*2.6);gaz+=(gazH-gaz)*Math.min(1,dt*5);
  for(const s of sarmalar){s.ez*=Math.exp(-dt*7);const b=tepsi(s.i);
   if(s.d==='tepsi'){const k=Math.min(1,dt*12);if(!s.x)s.x=b[0],s.y=b[1];s.x+=(b[0]-s.x)*k;s.y+=(b[1]+Math.sin(t*2+s.i)*2-s.y)*k;s.r+=((secili===s.i?Math.sin(t*9)*.1:0)-s.r)*k;s.s+=(1-s.s)*k}
   else if(s.d==='sur'){const k=Math.min(1,dt*26);const ox=s.x;s.x+=(surP[0]-s.x)*k;s.y+=(surP[1]-s.y)*k;s.r+=(sik((s.x-ox)*.03,-.6,.6)-s.r)*k*.5;s.s+=((hedef>=0?.86:1.12)-s.s)*k}
   else if(s.d==='ucus'){s.u+=dt/(sakin()?.2:.42);const q=nokYer(NOKTA[s.n],kurtX(),KY,{boost:gaz}),k=yum(s.u);s.x=lerp(s.x0,q[0],k);s.y=lerp(s.y0,q[1],k)-Math.sin(k*Math.PI)*s.yk;s.r=lerp(s.r0,q[2]+(s.yk>40?TAU:0),k);s.s=lerp(1,.88,k);if(s.u>=1)tak(s)}}
  parGun(dt)}
 function parGun(dt){pat=pat.filter(p=>{p.o-=dt;p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.va*dt;return p.o>0})}
 function parCiz(){for(const p of pat){const k=Math.min(1,p.o/p.T*2);c.save();c.translate(p.x,p.y);c.rotate(p.a);if(p.y0)yol(c,[-p.r*2.2,0,0,-p.r*.8,p.r*2.2,0,0,p.r*.8],p.c);else el(c,0,0,p.r*k,p.r*k,p.c);c.restore()}}
 function puf(x,y,n,h){if(sakin())n=Math.ceil(n/4);for(let i=0;i<n;i++){const a=Math.random()*TAU,v=h*(.3+Math.random());pat.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:420,a,va:(Math.random()-.5)*12,r:4+Math.random()*6,y0:i%2,c:['#5F8A24','#8DB03A','#F28A2E','#2F4A1E'][i%4],o:.9,T:.9})}}
 function tak(s){s.d='takili';s.ez=1;titre=1;const k=sarmalar.filter(q=>q.d==='takili').length,n=NOKTA[s.n];gazH=k/6;puf(s.x,s.y,22,260);ses('kase');gazI[k-1].classList.add('dol');yz.textContent=k===6?'%100':'%'+Math.round(k/6*100);const m=n.s[Math.floor(Math.random()*n.s.length)];yaz(n.ad,m,'Yan etki '+k+'/6, itiraz süresi 0 gün');
  if(k===6){mt=0;mod='dol'}}
 function yolla(s,ni,yk){s.d='ucus';s.n=ni;s.u=0;s.x0=s.x;s.y0=s.y;s.r0=s.r;s.yk=yk;yer[ni]=1;nokB[ni].disabled=true;nokB[ni].blur&&0;secili=-1;ses('zipla');dur()}
 function otomatik(ni){if(mod!=='yer'||yer[ni])return;const s=secili>=0&&sarmalar[secili].d==='tepsi'?sarmalar[secili]:sarmalar.find(q=>q.d==='tepsi');if(!s)return;const b=tepsi(s.i);if(!s.x){s.x=b[0];s.y=b[1]}yolla(s,ni,120)}
 function yakin(x,y,m){let e=-1,d=m;NOKTA.forEach((n,i)=>{if(yer[i])return;const q=nokYer(n,kurtX(),KY,{boost:gaz}),h=Math.hypot(q[0]-x,q[1]-y);if(h<d){d=h;e=i}});return e}
 let vurgu=-1;
 function yerCiz(){c.save();if(titre>0)c.translate(Math.sin(t*70)*titre*6,Math.cos(t*61)*titre*4);zemin2(gaz);tepsiCiz(1);const ez=titre*.06;kurtSahne(kurtX(),{ex:1+ez,ey:1-ez});
  NOKTA.forEach((n,i)=>{if(yer[i]||mod!=='yer')return;const q=nokYer(n,kurtX(),KY,{boost:gaz}),h=i===hedef||i===vurgu,r=(h?25:15)+Math.sin(t*4+i)*2;c.lineWidth=h?5:4;c.strokeStyle='#1B1733';el(c,q[0],q[1],r,r,h?'#F28A2E':'#FFF1C9');c.stroke();c.fillStyle='#1B1733';c.fillRect(q[0]-6,q[1]-1.7,12,3.4);c.fillRect(q[0]-1.7,q[1]-6,3.4,12)});
  const e=hedef>=0?hedef:vurgu;if(e>=0&&!yer[e]&&mod==='yer'){const q=nokYer(NOKTA[e],kurtX(),KY,{boost:gaz});c.font='17px '+DELA;c.textAlign='center';const w=c.measureText(NOKTA[e].ad).width+22,x=sik(q[0],w/2+136,VW-w/2-6),y=q[1]-56;c.fillStyle='#1B1733';c.fillRect(x-w/2,y-19,w,29);yol(c,[x-7,y+9,x+7,y+9,q[0],y+22],'#1B1733');c.fillStyle='#FFF1C9';c.fillText(NOKTA[e].ad,x,y+2)}
  for(const s of sarmalar)if(s.d==='tepsi'||s.d==='ucus')sarma(c,s.x,s.y,s.r,s.s,karis(RENK),s.ez);for(const s of sarmalar)if(s.d==='sur')sarma(c,s.x,s.y,s.r,s.s,karis(RENK),0);parCiz();c.restore()}

 /* ---- patlama → uluma → fırlama ---- */
 let pB=0,uB=0,fB=0;
 function yildiz(x,y,r,n,k,col,ro){c.beginPath();for(let i=0;i<n*2;i++){const a=ro+i*Math.PI/n,q=r*(i%2?k:1)*(1+((i*7)%5)*.05);c[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fillStyle=col;c.fill()}
 const P1=.85,P2=1.35,P3=3.1,P4=3.45;
 function patCiz(){const T=mt,kx=kurtX(),sk=sakin();c.save();
  const ti=sk?0:T<P1?T*7:T<P2+.5?9*(1-(T-P1)/1):T<P3?1.6:4;c.translate(Math.sin(t*83)*ti,Math.cos(t*71)*ti);zemin2(1);
  if(T>P1){const u=cik((T-P1)/.45),b=sk?0:t*.35;yildiz(kx-14,250,u*560,15,.66,'#8DB03A',b);yildiz(kx-14,250,u*430,13,.62,'#F28A2E',-b*1.3);yildiz(kx-14,250,u*300,12,.7,'#FFF1C9',b*1.6)}
  tepsiCiz(1-yum((T-P1)/.3));
  let o={boost:Math.max(gaz,.9),kos:0};if(T<P1){const k=yum(T/P1);o.ex=1+k*.16+Math.sin(t*60)*.02*k;o.ey=1-k*.2}else if(T<P2){const k=sek((T-P1)/.35);o.ex=lerp(1.16,1,k);o.ey=lerp(.8,1.04,k);o.dy=-Math.sin(sik((T-P1)/.5,0,1)*Math.PI)*70}
  else if(T<P3){o.uluma=yum((T-P2)/.3)*(1-yum((T-P3+.2)/.2))*.95;o.ey=1+Math.sin(t*22)*.008}else{const k=yum((T-P3)/(P4-P3));o.ex=1-k*.1;o.ey=1-k*.08;kx}
  if(!ust){if(T>P2&&T<P3){const mxx=kx+70,my=KY-470;c.strokeStyle='#1B1733';for(let i=0;i<4;i++){const r=((T-P2)*190+i*56)%224;c.lineWidth=9*(1-r/224)+1;c.beginPath();c.arc(kx+58,my+62,r+26,-1.75,-.25);c.stroke()}}
   kurtSahne(kx-(T>P3?yum((T-P3)/(P4-P3))*46:0),o)}
  if(T>P1+.05&&T<P3+.2){const k=sek((T-P1-.05)/.35)*(1-yum((T-P3)/.2));if(k>0){c.save();c.translate(Math.min(VW*.27,150),122);c.rotate(-.1);c.scale(k,k);c.textAlign='center';c.font='54px '+DELA;c.lineJoin='round';c.lineWidth=14;c.strokeStyle='#1B1733';for(const z of[0,1]){for(const q of[['TAM',-8],['GAZ',48]]){c.fillStyle='#F0C24B';z?c.fillText(q[0],0,q[1]):c.strokeText(q[0],0,q[1])}}c.fillStyle='#1B1733';c.fillRect(-74,62,148,30);c.fillStyle='#FFF1C9';c.font='15px '+DELA;c.fillText('KDV hariç',0,82);c.restore()}}
  parCiz();if(!sk&&T>P1&&T<P1+.09){c.fillStyle='#fff';c.fillRect(-20,-20,VW+40,VH+40)}c.restore()}
 function patGun(dt){gaz+=(1-gaz)*Math.min(1,dt*4);parGun(dt);titre=0;const T=mt;
  if(T>P1&&!pB){pB=1;ses('dokul');ses('boost');puf(kurtX(),250,90,620)}if(T>P2&&!uB){uB=1;ses('uluma');yaz('Uluma','“Auuu” dedi. Mahalle grubunda on iki kişi “bizim sokak mı” diye yazdı, biri de satılık koltuk attı.','Gaz %100, fren %0')}
  if(T>P4&&!fB){fB=1;firla()}}
 function firla(){ses('boost');const k=kok.getBoundingClientRect(),r=sahne.getBoundingClientRect(),gen=document.documentElement.clientWidth,sk=sakin();const d=document.createElement('div');d.className='lab-ust';d.setAttribute('aria-hidden','true');d.style.cssText='left:'+(-k.left)+'px;top:'+(r.top-k.top)+'px;width:'+gen+'px;height:'+r.height+'px';const v=document.createElement('canvas'),q=Math.min(1.5,window.devicePixelRatio||1);v.width=gen*q;v.height=r.height*q;v.style.cssText='width:'+gen+'px;height:'+r.height+'px';d.appendChild(v);kok.appendChild(d);
  ust={d,v,q,x:v.getContext('2d'),T:0,bx:r.left/U+kurtX()-46,gen:gen/U,sk,toz:[],bitti:false}}
 function ustCiz(dt){const o=ust;o.T+=dt;const T=o.T,x=o.bx+90*T+(o.sk?700:2300)*T*T,an=c;c=o.x;c.setTransform(o.q*U,0,0,o.q*U,0,0);c.clearRect(0,0,o.gen,VH);
  const boy=Math.min(620,(x-o.bx)*.8);if(boy>20){const r=K.rng(4);for(let i=0;i<20;i++){const y=60+r()*440,l=boy*(.4+r()*.7),h=3+r()*9;yol(c,[x-70-l-r()*80,y,x-60,y-h,x-60,y+h],['#FFF1C9','#1B1733','#F28A2E','#5F8A24'][i%4])}}
  if(x<o.gen+260&&!o.sk)for(let i=0;i<2;i++)o.toz.push({x:x-90,y:500+Math.random()*24,r:12+Math.random()*24,o:.6});o.toz=o.toz.filter(p=>{p.o-=dt;p.x-=130*dt;p.y-=40*dt;return p.o>0});for(const p of o.toz)el(c,p.x,p.y,p.r*Math.sqrt(p.o/.6),p.r*Math.sqrt(p.o/.6),'#FFF1C9');
  if(x<o.gen+300)kurtSahne(x,{kos:1,boost:1,ex:1.1,ey:.95});c=an;
  if(x>o.gen+160&&!o.bitti){o.bitti=true;mod='son';mt=0;window.Lab.dolu=true;sonYaz();if(typeof ay.boost==='function')try{ay.boost(100)}catch(e){console.error(e)}}
  if(o.bitti&&x>o.gen+1100){o.d.remove();ust=null}}
 function sonYaz(){yaz('Gitti','Hız sabit, istikamet Gabar. HGS bakiyesi yetersiz; ceza kendisinden önce tepeye vardı.','Kurt sahadan ayrıldı, gazı üstünde');$('.lab-nok').hidden=true;yeniB.hidden=false}
 function sonCiz(){zemin2(.25*Math.max(0,1-mt));c.fillStyle='#1B1733';const x=VW/2;for(let i=0;i<7;i++){const u=sik((mt-i*.06)*5,0,1),px=60+i*(VW-90)/6.4,py=462-(i%2)*30;c.save();c.translate(px,py);c.scale(u,u);c.rotate(.2);el(c,0,0,13,10,'#1B1733');for(const q of[[8,-13],[17,-6],[18,5],[10,13]])el(c,q[0]+2,q[1],5,4,'#1B1733');c.restore()}
  c.textAlign='center';c.font=Math.min(88,VW*.17)+'px '+DELA;c.fillStyle='#C2273D';c.save();c.translate(x,236);const k=sek(mt*2.4);c.scale(k,k);c.fillText('VIJJJT',0,0);c.restore();c.fillStyle='#1B1733';c.font='700 20px '+GOV;c.fillText('Arkasında altı doz nem,',x,300);c.fillText('bir adet radar cezası bıraktı.',x,326)}

 /* ---- döngü ---- */
 function gun(dt){t+=dt;mt+=dt;if(mod==='kar'){karFizik(dt);if(t-aSon>.12){aSon=t;kiv+=((dolu>.02?ak.ayrim(oran()):0)-kiv)*.35;arayuz()}}else if(mod==='yer')yerGun(dt);else if(mod==='dol'){yerGun(dt);if(mt>.75){mod='pat';mt=0;pB=uB=fB=0}}else if(mod==='pat')patGun(dt);else if(mod==='son')parGun(dt)}
 function ciz(dt){if(!W)return;c.setTransform(dpr*U,0,0,dpr*U,0,0);if(mod==='kar'){ak.ciz();karCiz()}else if(mod==='sar')sarCiz();else if(mod==='yer'||mod==='dol')yerCiz();else if(mod==='pat')patCiz();else sonCiz();if(ust)ustCiz(dt||0)}
 function kare(z){raf=0;if(!gorunur||document.hidden)return;const dt=Math.min(.05,son?(z-son)/1000:.016);son=z;for(let k=dt;k>1e-5;k-=.02)gun(Math.min(k,.02));ciz(dt);raf=requestAnimationFrame(kare)}
 function dur(){if(!raf&&gorunur&&!document.hidden){son=0;raf=requestAnimationFrame(kare)}}
 new IntersectionObserver(e=>{gorunur=e[e.length-1].isIntersecting;if(!gorunur)birak();dur()},{rootMargin:'40px'}).observe(sahne);document.addEventListener('visibilitychange',()=>{birak();dur()});
 if(window.ResizeObserver)new ResizeObserver(boyut).observe(sahne);else addEventListener('resize',boyut);

 /* ---- giriş ---- */
 const kN=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/U,(e.clientY-r.top)/U]};
 function kayBul(x,y){for(let i=0;i<3;i++){const k=kon(i);if(Math.abs(x-k[0])<Math.min(66,VW*.17)&&y>k[1]-90&&y<k[1]+82)return i}return-1}
 const kapta=(x,y)=>Math.abs(x-cx0()-gx)<WT+50&&y>GY-GH-14&&y<VH;
 const sarBul=(x,y)=>{let e=-1,d=62;sarmalar.forEach(s=>{if(s.d!=='tepsi')return;const h=Math.hypot((s.x-x)*.8,(s.y-y)*1.5);if(h<d){d=h;e=s.i}});return e};
 const degdi=(x,y)=>mod==='kar'?kayBul(x,y)>=0||kapta(x,y):mod==='yer'&&(sarBul(x,y)>=0||yakin(x,y,40)>=0);
 cv.addEventListener('touchstart',e=>{const p=kN(e.touches[0]);if((pid!==null||degdi(p[0],p[1]))&&e.cancelable)e.preventDefault()},{passive:false});
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 let pid=null,bas0=null;
 function birak(){akan=-1;klav=-1;tut=null;kayB.forEach(b=>b.classList.remove('bas'));if(surI>=0){sarmalar[surI].d='tepsi';surI=-1;hedef=-1}pid=null}
 cv.addEventListener('pointerdown',e=>{if(pid!==null||e.button>0)return;const[x,y]=kN(e);if(!degdi(x,y))return;pid=e.pointerId;try{cv.setPointerCapture(pid)}catch(q){}bas0=[x,y];dur();
  if(mod==='kar'){const k=kayBul(x,y);if(k>=0){akan=k;kayB[k].classList.add('bas');ses('tik')}else tut={x,h:gx,g:gx};cv.style.cursor='grabbing'}
  else{const s=sarBul(x,y);if(s>=0){surI=s;sarmalar[s].d='sur';surP=[x,y];ses('tik');cv.style.cursor='grabbing'}else{const n=yakin(x,y,40);if(n>=0)otomatik(n)}}});
 cv.addEventListener('pointermove',e=>{const[x,y]=kN(e);if(pid===null){if(e.pointerType==='mouse'){vurgu=mod==='yer'?yakin(x,y,30):-1;cv.style.cursor=degdi(x,y)?(mod==='kar'&&kayBul(x,y)<0?'grab':'pointer'):'default'}return}if(e.pointerId!==pid)return;if(tut)tut.h=tut.g+x-tut.x;if(surI>=0){surP=[x,y];hedef=yakin(x,y,58)}});
 function up(e){if(e.pointerId!==pid)return;pid=null;cv.style.cursor='default';kayB.forEach(b=>b.classList.remove('bas'));akan=-1;tut=null;if(surI>=0){const s=sarmalar[surI],h=hedef,k=Math.hypot(surP[0]-bas0[0],surP[1]-bas0[1]);surI=-1;hedef=-1;s.d='tepsi';if(e.type==='pointerup'){if(h>=0)yolla(s,h,8);else secili=k<8?(secili===s.i?-1:s.i):-1}}}
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 kayB.forEach((b,i)=>{const ac=()=>{if(mod!=='kar')return;klav=i;b.classList.add('bas');ses('tik');dur()},ka=()=>{if(klav===i)klav=-1;b.classList.remove('bas')};
  b.addEventListener('pointerdown',e=>{if(e.button>0)return;try{b.setPointerCapture(e.pointerId)}catch(q){}ac()});['pointerup','pointercancel','lostpointercapture','blur'].forEach(q=>b.addEventListener(q,ka));b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('touchstart',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
  b.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)ac()}});b.addEventListener('keyup',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();ka()}})});
 $('.lab-salla').addEventListener('click',()=>{if(mod!=='kar')return;salla=1.5;ses('dokul');dur()});
 sarB.addEventListener('click',()=>{if(mod!=='kar'||dolu<.999)return;birak();mod='sar';mt=0;kesS=0;sarB.disabled=true;sarB.textContent='Sarılıyor';ses('zipla');yaz('Sarım','Yaprak yerli, sarma tekniği milli, bıçak ithal. Tasarruf tedbirleri gereği altıdan fazla kesilmiyor.','');dur()});
 nokB.forEach((b,i)=>{b.addEventListener('click',()=>{otomatik(i);vurgu=-1});b.addEventListener('pointerenter',()=>{vurgu=i});b.addEventListener('pointerleave',()=>{vurgu=-1});b.addEventListener('focus',()=>{vurgu=i});b.addEventListener('blur',()=>{vurgu=-1})});
 yeniB.addEventListener('click',()=>{if(ust){ust.d.remove();ust=null}sifirla();dur()});
 const eb=$('.lab-et .bas');eb.addEventListener('click',()=>{const a=$('.lab-et').classList.toggle('acik');eb.setAttribute('aria-expanded',a)});
 sifirla();boyut();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>ciz());
 return{kok}}
window.Lab={kur,dolu:false};
})();
