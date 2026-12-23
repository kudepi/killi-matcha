/* Gabar'a tırmanış — yokuş yukarı koşu oyunu. window.Oyun.kur(kap,{kazan,hizli}) */
(function(){
'use strict';
const K=window.K,R=K.R,TAU=Math.PI*2;
const BAS="'Dela Gothic One',Impact,sans-serif",GOV="'Instrument Sans Variable','Instrument Sans',system-ui,sans-serif";
const ZIRVE=2114,YOL=27000,CUZDAN=36521,BOOST=5;
const cal=a=>{try{window.Ses&&window.Ses.cal(a)}catch(e){}};
const sinir=(v,a,b)=>v<a?a:v>b?b:v,kar=(a,b,t)=>a+(b-a)*t;
const bin=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const hash=n=>{let x=Math.imul(n|0,374761393)+668265263|0;x=Math.imul(x^x>>>13,1274126177);return((x^x>>>16)>>>0)/4294967296};

/* ---------- metinler ---------- */
const RET=[
`Dağ, siz tırmanırken %27,83 oranında yeniden değerlenmiştir. Kaldığınız yer artık daha aşağıdadır.`,
`Tırmanışınız mutlak butlanla yok hükmündedir. Hiç tırmanmadınız. Yorgunluğunuz şahsi kanaatinizdir.`,
`Kahramanlık yazılısından 98 aldınız. Mülakatta “Neden dağ?” sorusuna içten cevap verdiğiniz görülmüştür.`,
`Eksik evrak: dolunayın ıslak imzası yok. E-imzalı ay kabul edilmemektedir.`,
`Kurtarma yetkiniz kayyuma devredilmiştir. Kayyum dağı bulamadı, makamı buldu.`,
`Kuyruğunuz yurt dışından getirilmiş görünüyor. IMEI kaydı yapılana kadar sallanamaz. Harcı kuyruktan uzundur.`,
`Kıllarınız ÖTV matrahını aşmıştır. ÖTV'nin KDV'si ayrıca kabarmış, taranması için ihale açılmıştır.`,
`Düşüşünüzün arkasında dış güçler tespit edilmiştir. Önünde bir üzüm vardı, onu kayda geçirmedik.`,
`Vize randevunuz bulunmamaktadır. En yakın tarih 2031, o gün de bayram.`,
`“Gereğini arz ederim” yazmışsınız. Gereği düşünülmüş, sonra çay gelince konu değişmiştir.`,
`Birleşmiş Milletler durumunuzdan derin endişe duymuştur. Endişe ektedir. Yardım ekte değildir.`,
`Kadronuza bir yapay zekâ alınmıştır. O da aynı yerde düştü ama özür dilemesi çok kurumsaldı.`,
`İtirazınız muhalefete iletilmiştir. Muhalefet itirazınız konusunda ikiye bölünmüş, ikisi de sizi kendi üyesi sanmaktadır.`,
`Sabır kotanız dolmuştur. Ek sabır paketi 36 ay taahhütlüdür, cayma bedeli sabırdır.`,
`Düşmediniz. Basın bültenine “kontrollü irtifa normalleşmesi” olarak geçtiniz.`,
`Gruptan çıkamadınız ama son metreyi güzel koştunuz. Havalimanında çiçekle karşılanacak, sonra konu kapatılacaktır.`,
`Sistem güncelleniyor. Sistem 2009'dan beri güncelleniyor. Güncelleyen emekli oldu.`,
`Sıra numaranız 4.812, çağrılan numara 7. Yedi numara da kendini memur sanan bir incir.`,
`Kanınızda gümrük tarifesine tabi americano bulunmuştur. Karşı taraf misilleme olarak ayranı geri çekti.`,
`Dağın bu yüzü siz çıkarken imara açılmıştır. Üzerine düştüğünüz yer artık 3+1, manzarası sizsiniz.`
];
const TABELA=[
[150,0,`Hoş geldiniz. Bu dağdan günde 85 bin varil çıkar. Pompaya yansıması: manzara.`],
[310,0,`Geçiş garantili patika. Geçmeseniz de teşekkür ederiz, dekontu yolda.`],
[470,1,`Bant daraltma çalışması. Daralan bant bulundu, çalışan aranıyor.`],
[630,0,`Bu bir zam değildir. Rakım güncellenmiştir.`],
[790,1,`Müjde! İçeriği akşam açıklanacak, faturası sabah gelecek.`],
[960,0,`Kuruduk kantini. Porsiyonlar küçülmedi, tabaklar vizyon kazandı.`],
[1150,0,`Burada itibardan tasarruf edilmez. Oda sayısı kadar basamak var, asansör tasarrufta.`],
[1310,0,`Üç harfli market. Dağın bu yüzüne açtık. Öbür yüzüne de. Tam karşısına da.`],
[1460,1,`Kiralık mağara, 1+0, yarasa eşyalı. Üç depozito, bir kefil, kurt adama verilmez.`],
[1620,0,`Muhalefet kampı. Dört çadır, beş genel başkan. Ateşi yakmak kurultaya kaldı.`],
[1780,0,`Asgari ücret buraya kadar. Bundan sonrası taksitle dağ.`],
[1920,1,`Yapay zekâ rehberiniz: “Haklısınız, orası uçurummuş. Güzel yakaladınız.”`],
[2030,0,`Kurtarıcı kabul saatleri 09.00–12.00. Randevusuz kahraman alınmaz.`]
];
const LAF={
ez:[`Çıtırlığım gitti komutanım`,`Net 40 gramdım, brüt ezildim`,`Emekliliğime üç gün vardı`,`Bu hareket tutanağa girer`,`Pestil terfi sayılır mı?`,`Komisyon kuralım, sonra ezil`,`Yaprak döktüm, tazminat isterim`,`Beni mülakatla aldılar zaten`,`Kariyer planım dümdüz oldu`,`Dayım arasın seni`],
islak:[`Nem aldım, malulen ayrılıyorum`,`Komutanım, komposto oluyorum`,`Salya mevzuatta yok!`,`Rutubet dış mihraklıdır`,`Poşetim açıkmış, haber veren yok`,`Hoşaf statüsüne geçtim`,`Tekrar taze olmak istemiyorum!`,`Kuru temizlemeye sevk edin`,`Silika jelim nerede?`],
carp:[`Dilekçesiz çarptı`,`Dur, kaşen eksik`,`Randevun var mıydı?`,`Bugün git, yarın düş`,`Sabrın kayda alındı`,`Tüylü ama evraksız`,`Bir üst makama düş`],
boost:[`Bu tarifede yok!`,`Çok yeşil geldi!`,`Rüzgârı vergilendirin!`,`Radara takılmadı komutanım`]
};
const KOLI=['Numune','KDV’li','İade','Çok gizli','Zarf içinde zarf'];

/* ---------- renk evreleri: gece → şafak ---------- */
const ANAHTAR=['ust','ic','uzak','uzakI','sis','tepe','sis2','yakin','yakinI','zemin','patika','ot','ay'];
const EVRE=[
[0,  '#171330','#54427F','#3F3570','#5A4D92','#4A3F7C','#2A2352','#372E63','#1F1A3D','#2B2450','#120F24','#6A5C97','#4E6A2C','#F6E7B4'],
[.42,'#241C49','#8A4378','#54397A','#7B5398','#6B4585','#3A2759','#4C3069','#291D47','#3A2759','#170F2A','#8A5E98','#5C762F','#F9DDA6'],
[.74,'#5B2F66','#E9764A','#8E4470','#C2657A','#B4576F','#5F2F5C','#7A3A62','#3B204B','#532B5A','#1F1230','#C77872','#7F8E35','#FFE0A0'],
[1,  '#B94A6B','#FFC27A','#D9686B','#F59A72','#F2A382','#8C3D61','#C2627A','#582A52','#7A3859','#2A1535','#F3AE7C','#9DB03E','#FFF3D2']
].map(e=>[e[0]].concat(e.slice(1).map(h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)))));
const rgb=a=>'rgb('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+')',krs=(a,b,t)=>[kar(a[0],b[0],t),kar(a[1],b[1],t),kar(a[2],b[2],t)];
function palet(p){let i=0;while(i<EVRE.length-2&&p>EVRE[i+1][0])i++;const a=EVRE[i],b=EVRE[i+1],t=sinir((p-a[0])/(b[0]-a[0]),0,1),o={};
 ANAHTAR.forEach((k,j)=>{o['_'+k]=krs(a[j+1],b[j+1],t);o[k]=rgb(o['_'+k])});return o}

/* ---------- eşya çizimleri: x,y merkez, s=1 iken ~44px ---------- */
function esya(c,tip,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';
 if(tip==='matcha'){ // çatlak sırlı kâse, köpük girdabı, bambu çırpıcı
  c.save();c.translate(9,-9);c.rotate(.5);c.fillStyle='#D9B777';c.fillRect(-3.5,-19,7,13);c.strokeStyle='#D9B777';c.lineWidth=1.5;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i,-7);c.lineTo(i*2.2,6);c.stroke()}c.fillStyle='#8E5E18';c.fillRect(-4,-9,8,2.4);c.restore();
  c.beginPath();c.moveTo(-22,-5);c.bezierCurveTo(-21,14,-12,19,0,19);c.bezierCurveTo(12,19,21,14,22,-5);c.closePath();c.fillStyle='#E7D7B0';c.fill();
  c.beginPath();c.moveTo(-22,-5);c.bezierCurveTo(-21.6,3,-19,9,-16,12);c.lineTo(-7,6);c.lineTo(0,13);c.lineTo(9,5);c.lineTo(15,12.5);c.bezierCurveTo(20,8,21.6,3,22,-5);c.closePath();c.fillStyle=R.matchaK;c.fill();
  c.fillStyle='#B99E63';c.fillRect(-8,18,16,3.4);K.el(c,0,-5,22,6.4,'#F4E9CC');K.el(c,0,-4.6,19.4,5,R.matcha);
  c.strokeStyle='#C4DC72';c.lineWidth=1.7;c.beginPath();c.ellipse(-2,-4.6,10,2.4,0,.3,5.2);c.stroke();K.el(c,8,-4.4,2.2,.9,'#DDEBA0')
 }else if(tip==='amerikano'){
  K.yol(c,[-14,-13,14,-13,10.5,21,-10.5,21],'#FFF6DF');K.yol(c,[6,-13,14,-13,10.5,21,5,21],'#E4D3A8');
  K.yol(c,[-13.3,-6,13.3,-6,11.4,12,-11.4,12],R.kahve);c.fillStyle=R.kayisi;c.beginPath();c.moveTo(0,-3);c.bezierCurveTo(6,-1,5,8,0,9.4);c.bezierCurveTo(-5,8,-6,-1,0,-3);c.fill();c.strokeStyle=R.kahve;c.lineWidth=1.5;c.beginPath();c.moveTo(.8,-2.6);c.quadraticCurveTo(-2.4,3,.6,9);c.stroke();
  K.yol(c,[-16,-13,-14.4,-18,14.4,-18,16,-13],'#2A1710');K.yol(c,[-11.5,-18,-10.4,-22,10.4,-22,11.5,-18],'#4A2B1F');c.fillStyle='#120a07';c.fillRect(4,-21.4,4.4,1.6)
 }else if(tip==='cay')cay(c,0,-1,1.5,1);
 else{
  c.strokeStyle='#F7D58A';c.lineWidth=5;c.beginPath();c.moveTo(11,-8);c.bezierCurveTo(25,-9,25,13,11,11);c.stroke();
  K.yol(c,[-15,-13,13,-13,11,20,-13,20],R.bira);K.yol(c,[-15,-13,-9,-13,-8,20,-13,20],'#F6C653');K.yol(c,[7,-13,13,-13,11,20,6,20],'#BF7D0C');
  c.fillStyle='#F9DB93';for(const q of[[-3,12],[2,4],[-1,-3],[4,13],[-5,3]])K.el(c,q[0],q[1],1.4,1.4,'#F9DB93');c.fillRect(-14,18,26,3.6);
  c.fillStyle=R.kopuk;c.beginPath();c.arc(-12,-14,6,0,TAU);c.arc(-5,-18,7,0,TAU);c.arc(4,-18,7,0,TAU);c.arc(11,-14,5.6,0,TAU);c.fill();c.fillRect(-16,-14,31,5);c.beginPath();c.moveTo(-14,-10);c.lineTo(-7,-10);c.lineTo(-8,0);c.quadraticCurveTo(-11,4,-12.6,0);c.fill()
 }c.restore()}
const ESYA=['matcha','amerikano','bira'];
/* ince belli çay: sabır göstergesi. dolu 0..1 */
function cay(c,x,y,s,dolu){c.save();c.translate(x,y);c.scale(s,s);const g=()=>{c.beginPath();c.moveTo(-7,-13);c.bezierCurveTo(-6,-5,-3.6,-3,-4.4,1);c.bezierCurveTo(-7.4,6,-6.4,10,-4,12);c.lineTo(4,12);c.bezierCurveTo(6.4,10,7.4,6,4.4,1);c.bezierCurveTo(3.6,-3,6,-5,7,-13);c.closePath()};
 g();c.fillStyle='rgba(255,241,201,.2)';c.fill();if(dolu>0){c.save();g();c.clip();c.fillStyle='#B5321B';c.fillRect(-9,12-21*dolu,18,30);c.fillStyle='#E0552B';c.fillRect(-9,12-21*dolu,18,2.2);c.restore()}
 g();c.strokeStyle=R.kopuk;c.lineWidth=1.5;c.stroke();K.el(c,0,14,9.6,2.4,dolu>0?R.kopuk:'rgba(255,241,201,.45)');c.restore()}

/* ---------- stil ---------- */
const CSS=`.oyn{position:relative;width:100%;height:min(78vh,680px);min-height:440px;overflow:hidden;background:#171330;color:${R.kopuk};font-family:${GOV};user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;outline:none}
.oyn canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.oyn.aktif canvas{touch-action:none}
.oyn button{font-family:${BAS};border:0;border-radius:0;cursor:pointer;line-height:1.1;word-spacing:.14em;touch-action:manipulation}
.oyn button:focus-visible{outline:3px solid ${R.kopuk};outline-offset:3px}
.oyn-ana{background:${R.kayisi};color:${R.gece};font-size:20px;padding:17px 26px 18px;transition:transform .14s,background .14s}
.oyn-ana:hover{background:${R.altin};transform:translateY(-3px)}.oyn-ana:active{transform:translateY(1px)}
.oyn-kat{position:absolute;inset:0;display:none}
.oyn-bas{padding:clamp(22px,4.4vw,60px);pointer-events:none}.oyn-bas>*{pointer-events:auto}
.oyn h3{word-spacing:.1em}.oyn-bas h3{font:400 clamp(38px,6.1vw,84px)/.98 ${BAS};margin:0 0 .28em;max-width:9ch;letter-spacing:-.01em;pointer-events:none}
.oyn-bas dl{display:grid;grid-template-columns:auto 1fr;gap:7px 16px;margin:0 0 24px;font-size:17px;line-height:1.35;max-width:min(440px,34vw);pointer-events:none}
.oyn-bas dt{font-weight:750;color:${R.altin}}.oyn-bas dd{margin:0}
.oyn-hz.var{font-weight:700;color:#C4DC72}
.oyn-ret{place-items:center;background:rgba(18,15,36,.62)}
.oyn-kag{position:relative;width:min(500px,calc(100% - 32px));box-sizing:border-box;background:${R.kopuk};color:${R.gece};padding:30px 32px 30px;clip-path:polygon(0 1.2%,34% 0,70% 1.4%,100% .2%,99.2% 48%,100% 99%,61% 100%,28% 98.8%,.6% 100%)}
.oyn-kag h3{font:400 clamp(25px,3.4vw,34px)/1.08 ${BAS};margin:0 0 14px;max-width:11ch}
.oyn-kag p{margin:0 0 14px;font-size:18px;line-height:1.42;font-weight:550;text-wrap:pretty}
.oyn-kag small{display:block;font-size:14px;line-height:1.45;margin:0 0 20px;padding-top:12px;border-top:2px solid ${R.gece}}
.oyn-kag .oyn-ana{background:${R.nar};color:${R.kopuk}}.oyn-kag .oyn-ana:hover{background:${R.gece}}
.oyn-dmg{position:absolute;right:26px;top:22px;font:400 38px/1 ${BAS};color:${R.nar};border:5px solid ${R.nar};padding:9px 15px 12px;transform:rotate(11deg);animation:oynd .34s .12s cubic-bezier(.2,1.5,.5,1) both}
@keyframes oynd{from{transform:rotate(24deg) scale(2.6);opacity:0}}
.oyn-kaz .oyn-kag{background:${R.matchaK};color:${R.kopuk};width:min(430px,calc(100% - 32px))}.oyn-kaz .oyn-kag small{border-color:${R.matcha}}
.oyn-kaz{background:none;align-items:center;justify-items:end;padding:0 clamp(16px,5vw,80px) 0 0;box-sizing:border-box}
.oyn-kaz .oyn-ana{background:${R.matcha};color:${R.gece}}
.oyn-sil{position:absolute;right:18px;bottom:26px;background:${R.gece};color:${R.kopuk};font-size:18px;padding:19px 22px;display:none;overflow:hidden;box-shadow:0 0 0 3px ${R.kopuk};touch-action:none!important}
.oyn-sil i{position:absolute;inset:0;background:#2D6C86;transform-origin:left;z-index:0}.oyn-sil span{position:relative}
.oyn-dur{position:absolute;left:18px;bottom:26px;background:${R.gece};width:46px;height:46px;display:none;padding:0}
.oyn-dur:before,.oyn-dur:after{content:"";position:absolute;top:14px;width:6px;height:18px;background:${R.kopuk};left:14px}.oyn-dur:after{left:26px}
.oyn.aktif .oyn-sil,.oyn.aktif .oyn-dur{display:block}
@media(max-width:640px){.oyn-kaz{align-items:end;justify-items:center;padding:0 0 20px}.oyn-kaz .oyn-kag{width:calc(100% - 28px);padding:18px 20px}.oyn-kaz .oyn-kag h3{font-size:22px;margin-bottom:7px;max-width:none}.oyn-kaz .oyn-kag p{font-size:15.5px;margin-bottom:8px}.oyn-kaz .oyn-kag small{margin-bottom:12px;padding-top:8px}.oyn{height:min(70vh,640px);min-height:450px}.oyn-bas dl{font-size:15px;margin-bottom:16px;max-width:none;gap:5px 12px}.oyn-bas h3{font-size:36px}.oyn-kag{padding:24px 22px}.oyn-kag p{font-size:16.5px}.oyn-dmg{font-size:27px;right:18px;top:20px;border-width:4px;padding:7px 11px 9px}.oyn-ana{font-size:18px;padding:15px 22px}}
@media(prefers-reduced-motion:reduce){.oyn-dmg{animation:none}.oyn-ana{transition:none}}`;

function kur(kap,ops){ops=ops||{};
 if(!document.getElementById('oyn-stil')){const s=document.createElement('style');s.id='oyn-stil';s.textContent=CSS;document.head.appendChild(s)}
 const sakin=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 kap.innerHTML='';const kok=document.createElement('div');kok.className='oyn';kok.tabIndex=-1;
 kok.innerHTML=`<canvas role="img" aria-label="Kurt adam Gabar yokuşunu koşarak çıkıyor, kurutulmuş meyve askerleri yolunu kesiyor"></canvas>
<div class="oyn-kat oyn-bas"><h3>Gabar’a tırmanış</h3><dl><dt>Zıpla</dt><dd>Boşluk ya da dokun. Havada bir daha. Basılı tutarsan yüksek.</dd><dt>Silkelen</dt><dd>Aşağı ok ya da düğme. Islanan asker çöker.</dd><dt>Üç bardak</dt><dd class="oyn-hz"></dd></dl><button type="button" class="oyn-ana">Tırmanışa başla</button></div>
<div class="oyn-kat oyn-ret" role="dialog" aria-label="Başvuru sonucu"><div class="oyn-kag"><div class="oyn-dmg">Ret</div><h3>Başvurunuz reddedildi</h3><p></p><small></small><button type="button" class="oyn-ana">Yeniden başvur</button></div></div>
<div class="oyn-kat oyn-ret oyn-mola" role="dialog" aria-label="Oyun durdu"><div class="oyn-kag"><h3>Çay molası</h3><p>Tırmanış durdu. Enflasyon sizi bekliyor, o mola vermez.</p><button type="button" class="oyn-ana">Devam et</button></div></div>
<div class="oyn-kat oyn-kaz" role="dialog" aria-label="Zirve"><div class="oyn-kag"><h3>2.114 m, zirve</h3><p>Kapı zaten açıkmış. Zile basmak kimsenin aklına gelmemiş.</p><small></small><button type="button" class="oyn-ana">Bir daha tırman</button></div></div>
<button type="button" class="oyn-dur" aria-label="Duraklat" tabindex="-1"></button><button type="button" class="oyn-sil" tabindex="-1"><i></i><span>Silkelen</span></button>`;
 kap.appendChild(kok);
 const $=q=>kok.querySelector(q),tuval=$('canvas'),c=tuval.getContext('2d'),silB=$('.oyn-sil'),silD=$('.oyn-sil i');
 const kat={bas:$('.oyn-bas'),ret:$('.oyn-ret:not(.oyn-mola)'),mola:$('.oyn-mola'),kaz:$('.oyn-kaz')};
 // kâğıt kesiği kontur için yardımcı tuvaller
 const oA=document.createElement('canvas'),oB=document.createElement('canvas'),cA=oA.getContext('2d'),cB=oB.getContext('2d');
 let G=800,Y=600,dpr=1,ol=1,W=1200,H=600,KX=250,GY=440,mob=false,sprite={};
 let ayK=0,kalite=1,yavas=0,sayac=0,rnd=Math.random,S=null,durum='bas',T=0,rafId=0,son=0,oran=0,sonRet=-1,ekrT=0,kilit=0,kombo=0;
 const yer=d=>d*.15+15*Math.sin(d*.0045)+6*Math.sin(d*.011),egim=d=>.15+.0675*Math.cos(d*.0045)+.066*Math.cos(d*.011);
 const sec=a=>a[Math.floor(rnd()*a.length)];

 function boyut(){const r=kok.getBoundingClientRect();if(!r.width)return;G=r.width;Y=r.height;dpr=Math.min(2,window.devicePixelRatio||1)*kalite;tuval.width=Math.round(G*dpr);tuval.height=Math.round(Y*dpr);
  mob=G<640;ol=Math.min(Y/600,G/610);W=G/ol;H=Y/ol;sprite={};[KX,GY,ayK]=yerlesim();
  const m=Math.ceil(210*ol*dpr);oA.width=oB.width=m;oA.height=oB.height=m;if(S)ciz()}

 function yerlesim(){const b=durum==='bas',z=durum==='kaz'||S&&S.bitis>0;return[mob?118:b?Math.min(W*.42,520):Math.min(W*.24,330),H*(mob?(z?.53:.7):.76),b&&mob?H*.2:0]}
 function sifirla(){S={d:0,h:0,vh:0,ziplama:0,coyote:0,tampon:0,bas:false,hiz:0,carp:1,sabir:3,para:CUZDAN,taksit:0,takT:0,dok:0,silT:0,sil:0,boost:0,topl:{matcha:0,amerikano:0,bira:0},var_:[],par:[],laf:[],yazi:[],iz:[],sars:0,sonra:1150,esyaD:700,gise:0,cayN:0,tab:0,tabela:null,bilgi:null,ezilen:0,islanan:0,sure:0,camY:yer(0),bitis:0,uluma:0,flas:0,buyuk:0,kosT:0,don:0,ezY:1};}
 function dekor(){const u=mob?[330,405,480]:[W*.62,W*.69,W*.76,W*.83];['kayisi','incir','uzum','cilek'].slice(0,u.length).forEach((t,i)=>S.var_.push({k:'asker',tur:'dekor',tip:t,d:u[i]-KX,y:0,v:0,h:66,g:20,islak:0,t:i,s:.85}))}

 /* ---------- doğurma ---------- */
 const MT=Object.keys(K.MEYVE);
 const asker=(d,tur,v)=>{const e={k:'asker',tur,tip:sec(MT),d,v,h:64,g:19,islak:0,t:rnd()*5,s:.85,at:0};S.var_.push(e);return e};
 function kalip(d,p){
  const r=rnd();const sn=S.sure;
  if(sn<9){asker(d,'yuru',38);return 0}
  if(p<.22){ if(r<.5)asker(d,'yuru',50+rnd()*20);else if(r<.75)S.var_.push({k:'evrak',d,h:50,g:24});else asker(d,'kurdan',0);return 0}
  if(r<.17){asker(d,'yuru',60+rnd()*40);return 0}
  if(r<.33){asker(d,'yuru',55);asker(d+58,'yuru',55);if(p>.6&&rnd()<.5)asker(d+116,'yuru',55);return 60}
  if(r<.50){asker(d,'kurdan',0);return 60}
  if(r<.66){S.var_.push({k:'koli',d,h:34,g:25,kat:1,kurT:0,et:[sec(KOLI),sec(KOLI)]});const a=asker(d+62,'barikat',0);a.siper=1;return 70}
  if(r<.78){S.var_.push({k:'kase',d,h:58,g:27,dus:0,y:560,et:sec(['Ret','Eksik','Yarın gel','Olmaz'])});return 0}
  if(r<.88){S.var_.push({k:rnd()<.5?'evrak':'sira',d,h:rnd()<.5?50:58,g:24,no:4812+Math.floor(rnd()*900)});return 0}
  S.var_.push({k:'bant',d,h:0,g:74});asker(d+250,'yuru',40);return 230}
 function dogur(){const p=S.d/YOL,ileri=S.d+W-KX+90;
  const G_=[.155,.30,.445,.59,.735,.875];
  if(S.gise<G_.length&&G_[S.gise]*YOL<ileri){const d=Math.max(G_[S.gise]*YOL,ileri-10);S.var_.push({k:'gise',d,h:38,g:10,ucret:[1250,1490,1780,2130,2540,3036][S.gise],kol:0});S.gise++;S.sonra=Math.max(S.sonra,d+S.hiz*1.15)}
  if(S.sonra<ileri&&S.sonra<YOL-900){const d=Math.max(S.sonra,ileri-10);const ek=kalip(d,p);
   const v=300+140*p,ara=S.sure<7?3.5:sinir(1.95-.95*p,1.02,1.95)*(.88+rnd()*.38);S.sonra=d+ek+v*ara}
  if(S.cayN<2&&p>[.36,.68][S.cayN]&&S.sabir<3&&S.boost<=0){S.cayN++;S.var_.push({k:'esya',tip:'cay',d:ileri+60,y:92,g:28,h:0,t:0})}
  if(S.esyaD<ileri&&S.esyaD<YOL-700){let eks=ESYA.filter(e=>!S.topl[e]&&!S.var_.some(q=>q.k==='esya'&&q.tip===e&&q.d>S.d));if(!eks.length||rnd()<.12)eks=ESYA;
   S.var_.push({k:'esya',tip:sec(eks),d:ileri,y:S.sure<4?46:sec([48,96,128,150]),g:26,h:0,t:rnd()*6});S.esyaD=ileri+(300+140*p)*(3.5+rnd()*1.7)}
 }

 /* ---------- yardımcılar ---------- */
 const say=n=>sakin?Math.ceil(n*.4):n;
 function sac(n,d,y,f){for(let i=0;i<say(n);i++)S.par.push(f(i,d,y))}
 function kirinti(d,h,renk,n){sac(n,d,yer(d)+h,(i,x,y)=>({x:x+(rnd()-.5)*30,y:y+(rnd()-.5)*30,vx:S.hiz*.5+(rnd()-.35)*420,vy:120+rnd()*380,g:1200,o:0,m:.6+rnd()*.5,r:3+rnd()*6,c:rnd()<.7?renk[0]:renk[1],k:1,a:rnd()*6,w:(rnd()-.5)*14}))}
 function toz(d,n){sac(n,d,yer(d),(i,x,y)=>({x:x-10+rnd()*20,y:y+4,vx:-60+rnd()*110,vy:20+rnd()*70,g:-20,o:0,m:.35+rnd()*.3,r:5+rnd()*7,c:'patika',k:2}))}
 function lafEt(e,tur){if(S.laf.length>2)S.laf.shift();let m,i=0;do m=sec(LAF[tur]);while(m===S.sonLaf&&i++<5);S.sonLaf=m;S.laf.push({d:e.d,y:yer(e.d)+(e.h||60)+40,m,o:0})}
 const yaz=(m,d,h,r,b)=>S.yazi.push({m,d,y:yer(d)+h,o:0,r,b:b||22});
 const sars=n=>{if(!sakin)S.sars=Math.max(S.sars,n)};
 function ode(n){if(S.para>0){S.para-=n;if(S.para<=0){S.para=0;S.taksit=1;S.bilgi={o:0,m:'Para bitti. Taksitle devam.'}}}else{S.taksit+=3}cal('para')}
 function silkele(){if(durum!=='oyna'||S.sil>0||S.bitis)return;S.sil=1.5;S.silT=.42;cal('dokul');
  sac(46,S.d,yer(S.d)+S.h+50,(i,x,y)=>{const a=(i/46-.12)*Math.PI*1.1,q=220+rnd()*430;return{x:x+10,y,vx:S.hiz+Math.cos(a)*q,vy:Math.sin(a)*q*.8+60,g:900,o:0,m:.55+rnd()*.35,r:2.4+rnd()*4.5,c:rnd()<.75?'#9FD8E8':'#E3F6F5',k:0}});
  let n=0;for(const e of S.var_){const u=e.d-S.d;if(u<-70||u>345)continue;if(e.k==='asker'&&!e.coktu&&e.tur!=='kac'){e.coktu=1;e.tasma=1;e.v=0;n++;S.islanan++;if(n<3)lafEt(e,'islak')}else if(e.k==='koli'&&!e.coktu){e.coktu=1;e.islakK=1}else if(e.k==='mizrak'){e.k='yok';kirinti(e.d,e.y,['#D9B777','#8E5E18'],3)}}
  if(n)cal('ez')}
 function zipla(){if(durum!=='oyna'||S.bitis)return;S.bas=true;S.tampon=.13}
 const birak=()=>{if(S)S.bas=false};
 function boostla(){S.boost=BOOST;S.topl={matcha:0,amerikano:0,bira:0};S.buyuk=1.25;S.flas=.16;sars(9);cal('boost');S.iz=[];
  sac(30,S.d,yer(S.d)+S.h+45,(i,x,y)=>{const a=i/30*TAU;return{x,y,vx:S.hiz+Math.cos(a)*360,vy:Math.sin(a)*360,g:0,o:0,m:.55,r:5+rnd()*5,c:sec([R.matcha,R.bira,R.kopuk,'#C4DC72']),k:0}})}
 function carp(e,laf){if(S.dok>0||S.boost>0)return;S.sabir--;S.dok=1.5;S.carp=.35;S.vh=Math.max(S.vh,260);S.h=Math.max(S.h,2);sars(13);S.don=.07;cal('kase');if(laf)lafEt(e,'carp');yaz('−1 sabır',S.d+30,118,R.kopuk,26);if(S.sabir<=0){durum='dus';S.dusT=0;S.vh=420;kok.classList.remove('aktif');cal('kaybet')}}
 function ez(e,boost){e.coktu=1;e.v=0;e.ezik=1;S.ezilen++;kirinti(e.d,34,K.MEYVE[e.tip],boost?16:11);sars(boost?5:8);if(!boost||rnd()<.5)lafEt(e,boost?'boost':'ez');cal('ez')}

 /* ---------- güncelleme (sabit adım) ---------- */
 function adim(dt){const p=S.d/YOL;S.kosT+=dt;
  if(durum==='dus'){S.dusT+=dt;S.vh-=1500*dt;S.h+=S.vh*dt;S.d-=110*dt*Math.max(0,1-S.dusT);if(S.h<0){S.h=0;S.vh=-S.vh*.35;if(S.vh<60)S.vh=0}S.hiz=0;if(S.dusT>1.05&&!S.bildi){S.bildi=1;kaybet()}parca(dt);return}
  if(durum==='bas'){parca(dt);return}
  if(S.don>0){S.don-=dt;return}
  if(!S.bitis)S.sure+=dt;
  S.carp=Math.min(1,S.carp+dt*.95);S.dok=Math.max(0,S.dok-dt);S.sil=Math.max(0,S.sil-dt);S.silT=Math.max(0,S.silT-dt);S.buyuk=Math.max(0,S.buyuk-dt);S.flas=Math.max(0,S.flas-dt);
  let v=(300+140*p)*S.carp;
  if(S.boost>0){S.boost-=dt;v*=kar(1,1.62,sinir(S.boost*2,0,1));if(S.boost<=0){S.boost=0;S.dok=Math.max(S.dok,1)}
   S.iz.push([S.d,yer(S.d)+S.h+42+Math.sin(T*16)*5]);if(S.iz.length>70)S.iz.shift();
   if(rnd()<dt*34)S.par.push({x:S.d-8+rnd()*26,y:yer(S.d)+S.h+40+rnd()*50,vx:S.hiz*.35,vy:50+rnd()*60,g:-60,o:0,m:.7,r:6+rnd()*8,c:rnd()<.6?'#C4DC72':R.kopuk,k:2})}
  else if(S.iz.length)S.iz.splice(0,2);
  if(S.bitis){S.bitis+=dt;v=0;S.uluma=sinir((S.bitis-.35)*3,0,1)*sinir((2.4-S.bitis)*3,0,1);if(!S.ulu&&S.bitis>.35){S.ulu=1;cal('uluma')}
   if(S.bitis<4&&rnd()<dt*40)S.par.push({x:S.d-KX+rnd()*W,y:S.camY+GY+10,vx:-40-rnd()*50,vy:-60-rnd()*70,g:12,o:0,m:6,r:5+rnd()*5,c:sec([R.kayisi,R.matcha,R.kopuk,R.nar]),k:1,a:rnd()*6,w:(rnd()-.5)*6});
   if(S.bitis>2.1&&durum==='oyna')zirve();
   if(durum==='kaz'&&!S.cagri&&S.bitis>4.4){S.cagri=1;try{ops.kazan&&ops.kazan()}catch(e){console.error(e)}}}
  S.hiz=v;S.d+=v*dt;
  if(S.d>=YOL&&!S.bitis){S.d=YOL;S.bitis=.001;S.boost=0;kok.classList.remove('aktif');if(S.tabela)S.tabela.o=Math.max(S.tabela.o,3.9);S.var_=S.var_.filter(e=>e.k!=='esya');cal('kazan')}
  // zıplama: coyote + tampon + değişken yükseklik
  const yerde=S.h<=0;if(yerde){S.coyote=.1;S.ziplama=0}else S.coyote-=dt;
  S.tampon-=dt;
  if(S.tampon>0){if(S.coyote>0&&S.ziplama===0){S.vh=800;S.ziplama=1;S.tampon=0;S.coyote=0;S.h=Math.max(S.h,.1);S.ezY=1.22;toz(S.d,6);cal('zipla')}
   else if(S.ziplama<2){S.vh=710;S.ziplama=2;S.tampon=0;S.takla=.38;toz2();cal('zipla')}}
  S.takla=Math.max(0,(S.takla||0)-dt);S.ezY+=(1-S.ezY)*Math.min(1,dt*11);
  if(S.h>0||S.vh>0){const g=S.vh>0?(S.bas?1650:3300):2500;S.vh-=g*dt;S.h+=S.vh*dt;if(S.h<=0){if(S.vh<-380){toz(S.d,7);S.ezY=.76}S.h=0;S.vh=0}}
  // para erir
  if(!S.bitis){if(S.para>0){S.para-=(290+260*p)*dt;if(S.para<=0){S.para=0;S.taksit=1;S.bilgi={o:0,m:'Para bitti. Taksitle devam.'}}}else{S.takT+=dt;if(S.takT>1.1){S.takT=0;S.taksit++}}}
  // tabela
  const irt=ZIRVE*S.d/YOL;if(S.tab<TABELA.length&&irt>=TABELA[S.tab][0]){S.tabela={b:TABELA[S.tab],o:0};S.tab++;cal('tik')}
  if(S.tabela){S.tabela.o+=dt;if(S.tabela.o>4.3)S.tabela=null}
  if(S.bilgi){S.bilgi.o+=dt;if(S.bilgi.o>2.2)S.bilgi=null}
  if(!S.bitis)dogur();
  // varlıklar
  const kx0=S.d-15,kx1=S.d+21,kh0=S.h+3,kh1=S.h+72;
  for(const e of S.var_){e.t=(e.t||0)+dt;const u=e.d-S.d;
   if(e.k==='asker'){
    if(e.tur==='kac'){e.d+=620*dt;continue}
    if(e.coktu){e.islak=Math.min(1,e.islak+dt*(e.ezik?9:3.4));continue}
    e.d-=e.v*dt;
    if(e.tur==='kurdan'){if(!e.at&&u<sinir(W*.62,400,640)&&u>210){e.at=1;e.atT=.34}if(e.atT>0){e.atT-=dt;if(e.atT<=0)S.var_.push({k:'mizrak',d:e.d-26,y:36,v:120+90*p,h:8,g:24})}}
   }else if(e.k==='mizrak')e.d-=e.v*dt;
   else if(e.k==='koli'){if(e.coktu){e.cok=Math.min(1,(e.cok||0)+dt*4);continue}if(e.kat<2&&u<sinir(W*.6,380,560)){e.kurT+=dt;if(e.kurT>.25){e.kat=2;e.h=62;e.zip=1;cal('tik')}}e.zip=Math.max(0,(e.zip||0)-dt*6)}
   else if(e.k==='kase'){if(e.y>0&&u<sinir(W*.55,430,600)){e.dus+=dt;e.y-=(300+4200*e.dus)*dt;if(e.y<=0){e.y=0;sars(7);cal('kase');toz(e.d,12)}}if(e.y>70)continue}
   else if(e.k==='gise'){if(!e.gecti&&u<-6){e.gecti=1;const at=S.h>e.h-6;ode(e.ucret);yaz('−'+bin(e.ucret)+' TL',S.d+36,186,R.altin,30);yaz(e.kirik?'Kırdığınız kol dahil':at?'Üstünden geçtiniz, garantiye dahil':'Geçiş garantili',S.d+36,160,R.kopuk,17)}}
   else if(e.k==='esya'){if(e.alindi)continue;const ey=e.y+Math.sin(e.t*3.4)*6;const ky=S.h+44,cek=S.boost>0?70:0;if(Math.abs(u-4)<e.g+20+cek&&Math.abs(ey-ky)<e.g+36+cek){e.alindi=1;if(e.tip==='cay'){S.sabir=Math.min(3,S.sabir+1);yaz('+1 sabır, demli',S.d+30,ey+40,R.altin,24);cal('tik');continue}const yeni=!S.topl[e.tip];S.topl[e.tip]=1;S.slotT={tip:e.tip,o:.4};cal('tik');const rk={matcha:R.matcha,amerikano:'#7A4630',bira:R.bira}[e.tip];sac(12,e.d,yer(e.d)+ey,(i,x,y)=>({x,y,vx:S.hiz*.8+(rnd()-.5)*340,vy:(rnd()-.3)*340,g:700,o:0,m:.5,r:3+rnd()*4,c:rnd()<.6?rk:R.kopuk,k:0}));
     if(yeni&&ESYA.every(q=>S.topl[q])&&S.boost<=0)boostla();else if(S.boost<=0)yaz({matcha:'Matcha',amerikano:'Americano',bira:'Bira'}[e.tip],e.d+20,ey+34,R.kopuk,20)}continue}
   // çarpışma
   if(S.bitis||durum!=='oyna'||e.gectiC)continue;
   const ge=e.g;if(kx1<e.d-ge||kx0>e.d+ge)continue;
   if(e.k==='bant'){if(kh1>126&&kh0<176&&!e.vur){e.vur=1;if(S.boost<=0){S.vh=Math.min(S.vh,-240);const z=427;ode(z);yaz('Yükseklik cezası −'+z+' TL',S.d+30,190,R.altin,20);sars(5)}}continue}
   const ta=(e.k==='mizrak'?e.y-5:(e.y||0)),tu=e.k==='mizrak'?e.y+6:e.h+(e.y||0);
   if(kh0>tu||kh1<ta)continue;
   if(S.boost>0){if(e.k==='asker')ez(e,1);else if(e.k==='mizrak'||e.k==='kase'||e.k==='evrak'||e.k==='sira'){kirinti(e.d,30,e.k==='kase'?[R.nar,'#8E5E18']:[R.kopuk,'#D9B777'],12);e.k='yok';sars(4)}else if(e.k==='koli'){e.coktu=1;kirinti(e.d,30,['#C79A5B','#8E6A38'],10)}else if(e.k==='gise'&&!e.kirik){e.kirik=1;kirinti(e.d,30,[R.nar,R.kopuk],8)}continue}
   if(e.k==='gise'){if(!e.kirik){e.kirik=1;S.carp=Math.min(S.carp,.6);kirinti(e.d,30,[R.nar,R.kopuk],8);sars(6);cal('kase');e.ucret=Math.round(e.ucret*1.5)}continue}
   if(e.k==='mizrak'){if(S.dok<=0){carp(e);e.k='yok'}continue}
   const ust=S.vh<0&&S.h>e.h*.45;
   if(ust){S.vh=S.bas?760:600;S.ziplama=1;S.h=Math.max(S.h,e.h*.6);S.ezY=.8;S.takla=0;
    if(e.k==='asker'){ez(e);S.don=.035}
    else if(e.k==='koli'){e.coktu=1;toz(e.d,8);cal('ez')}else{e.gectiC=1;toz(e.d,5);yaz('Üst makama çıktınız',e.d,100,R.kopuk,17);cal('kase')}}
   else if(S.dok<=0){carp(e,e.k==='asker');if(e.k==='asker'){e.gectiC=1}else e.gectiC=1}
  }
  S.var_=S.var_.filter(e=>e.k!=='yok'&&!e.alindi&&e.d>S.d-KX-160&&e.d<S.d+W+600);
  if(!S.bitis&&yerde&&rnd()<dt*11)toz(S.d-14,1);
  S.par.length>260&&S.par.splice(0,S.par.length-260);parca(dt);
 }
 function toz2(){sac(8,S.d,yer(S.d)+S.h,(i,x,y)=>({x,y,vx:S.hiz*.6+(i/8-.5)*300,vy:-60-rnd()*80,g:0,o:0,m:.35,r:5+rnd()*4,c:R.kopuk,k:2}))}
 function parca(dt){for(const q of S.par){q.o+=dt;q.vy-=q.g*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.a!==undefined)q.a+=q.w*dt;if(q.k===0&&q.g&&q.y<yer(q.x))q.o=q.m}
  S.par=S.par.filter(q=>q.o<q.m);for(const l of S.laf)l.o+=dt;S.laf=S.laf.filter(l=>l.o<1.75);for(const l of S.yazi){l.o+=dt;l.y+=34*dt;l.d+=S.hiz*dt*.82}S.yazi=S.yazi.filter(l=>l.o<1.35);
  S.sars*=Math.exp(-dt*9);if(durum!=='bas'){const q=yerlesim(),z=Math.min(1,dt*2.6);KX+=(q[0]-KX)*z;GY+=(q[1]-GY)*z;ayK+=(q[2]-ayK)*z}const hed=yer(S.d)+S.h*.22;S.camY+=(hed-S.camY)*Math.min(1,dt*9);if(S.slotT){S.slotT.o-=dt;if(S.slotT.o<=0)S.slotT=null}}

 /* ---------- çizim ---------- */
 const X=d=>d-S.d+KX,YY=y=>GY-(y-S.camY);
 let P=palet(0);
 function kesik(x,y,kal,renk,f){ // f(ctx) ayak noktası (0,0); beyaz-kâğıt konturla basar
  const m=oA.width,o=ol*dpr,ax=m*.5,ay=m*.78;cA.setTransform(1,0,0,1,0,0);cA.clearRect(0,0,m,m);cA.setTransform(o,0,0,o,ax,ay);f(cA);
  cB.setTransform(1,0,0,1,0,0);cB.globalCompositeOperation='source-over';cB.clearRect(0,0,m,m);cB.drawImage(oA,0,0);cB.globalCompositeOperation='source-in';cB.fillStyle=renk;cB.fillRect(0,0,m,m);
  const b=m/o,bx=x-ax/o,by=y-ay/o;for(let i=0;i<8;i++){const a=i/8*TAU;c.drawImage(oB,bx+Math.cos(a)*kal,by+Math.sin(a)*kal,b,b)}c.drawImage(oA,bx,by,b,b)}
 function esyaS(tip){if(sprite[tip])return sprite[tip];const o=document.createElement('canvas'),q=ol*dpr,m=Math.ceil(64*q);o.width=o.height=m;const z=o.getContext('2d');const t=document.createElement('canvas');t.width=t.height=m;const u=t.getContext('2d');u.setTransform(q,0,0,q,m/2,m/2);esya(u,tip,0,2,1);const t2=document.createElement('canvas');t2.width=t2.height=m;const u2=t2.getContext('2d');u2.drawImage(t,0,0);u2.globalCompositeOperation='source-in';u2.fillStyle=R.kopuk;u2.fillRect(0,0,m,m);for(let i=0;i<12;i++)z.drawImage(t2,Math.cos(i/12*TAU)*2.6*q,Math.sin(i/12*TAU)*2.6*q);z.drawImage(t,0,0);return sprite[tip]=o}

 function gok(p){const mx=W*(mob?.6:.655),my=H*(mob?.4:.37)+p*H*.07+ayK,r=mob?W*.235:H*.225;
  c.fillStyle=P.ust;c.fillRect(0,0,W,H);const uz=Math.hypot(Math.max(mx,W-mx),Math.max(my,H-my))*.92,N=7;
  for(let i=N-1;i>=0;i--){const u=i/N;c.fillStyle=rgb(krs(P._ic,P._ust,Math.pow(u,.72)));c.beginPath();c.arc(mx,my,r*1.22+(uz-r)*Math.pow(u,1.25),0,TAU);c.fill()}
  // yıldız
  const ya=sinir(1-p*1.25,0,1);if(ya>0)for(let i=0;i<64;i++){const sx=hash(i*7+1)*W,sy=hash(i*7+2)*H*.55,q=(hash(i*7+3)*1.5+.7)*(sakin?1:.8+.3*Math.sin(T*2+i));if(Math.hypot(sx-mx,sy-my)<r*1.15)continue;c.globalAlpha=ya*(.45+hash(i)*.55);if(i%9===0){c.fillStyle=R.kopuk;c.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,z=k%2?q*.8:q*3.4;c.lineTo(sx+Math.cos(a)*z,sy+Math.sin(a)*z)}c.fill()}else K.el(c,sx,sy,q,q,R.kopuk)}c.globalAlpha=1;
  K.el(c,mx,my,r,r,P.ay);
  // kraterler: aynı kâğıttan bir ton koyu
  const kr=rgb(krs(P._ay,P._ic,.2));c.save();c.beginPath();c.arc(mx,my,r,0,TAU);c.clip();for(const q of[[-.42,-.3,.24],[.3,.38,.32],[.45,-.42,.13],[-.2,.42,.12],[.02,-.05,.09],[-.72,.2,.14]])K.el(c,mx+q[0]*r,my+q[1]*r,q[2]*r,q[2]*r*.93,kr);
  c.restore()}
 function sirt(kay,ad,taban,yuk,tohum,renk,isik){const i0=Math.floor(kay/ad)-2,i1=i0+Math.ceil(W/ad)+5,v=[];for(let i=i0;i<=i1;i++){const t=i&1;v.push([i*ad+(hash(i*3+tohum)-.5)*ad*.7-kay,taban-yuk*(t?.52+.48*hash(i*5+tohum):.05+.28*hash(i*5+tohum)),t])}
  c.fillStyle=renk;c.beginPath();c.moveTo(v[0][0],H+5);for(const q of v)c.lineTo(q[0],q[1]);c.lineTo(v[v.length-1][0],H+5);c.fill();
  c.fillStyle=isik;for(let i=1;i<v.length-1;i++)if(v[i][2]){const a=v[i],b=v[i+1],y=b[1]-a[1],w=b[0]-a[0],h=hash(i0+i+tohum*9);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.lineTo(a[0]+w*.56,a[1]+y*(.86+.1*h));c.lineTo(a[0]+w*.34,a[1]+y*.62);c.lineTo(a[0]+w*.2,a[1]+y*(.74+.12*h));c.lineTo(a[0]+w*.03,a[1]+y*.4);c.fill()}}
 function sis(kay,y,r,renk,tohum){const i0=Math.floor(kay/(r*1.5))-1;c.fillStyle=renk;c.beginPath();c.moveTo(-60,H+5);for(let i=i0;;i++){const x=i*r*1.5-kay;if(x>W+r*2)break;const q=r*(.7+.55*hash(i+tohum)),yy=y+(hash(i*2+tohum)-.5)*r*.7;c.ellipse(x,yy,q*1.35,q*.62,0,Math.PI,0)}c.lineTo(W+90,H+5);c.fill()}
 function arka(p){const D=S.d+(sakin?0:0),mt=durum==='bas'&&!sakin?T*9:0,tb=mob?H*.66:H*.7;
  gok(p);
  sirt(D*.035+mt*.3,W>800?128:104,tb+p*46,H*(mob?.2:.32),11,P.uzak,P.uzakI);
  // hedef: zirvedeki kule, yaklaştıkça büyür
  sis(D*.05+T*7,tb-26+p*46,54,P.sis,3);
  // pompalı tepeler
  const kay=D*.12+mt,te=x=>tb+22+p*52-(mob?46:58)*Math.sin(x*.0043)-20*Math.sin(x*.0101+2);
  const n0=Math.floor(kay/235)-1;for(let i=n0;i*235-kay<W+160;i++){const x=i*235+hash(i+5)*90,s=.62+hash(i+9)*.5;if(hash(i+77)<.86){K.pompa(c,x-kay,te(x)+3,s,sakin?i:T*(.8+hash(i)*.5)+i*2,P.tepe);if(i%2){c.fillStyle=R.nar;K.el(c,x-kay,te(x)-52*s,2.6,2.6,(sakin||Math.sin(T*3+i)>0)?'#FF6A4D':P.tepe)}}}
  c.fillStyle=P.tepe;c.beginPath();c.moveTo(0,H+5);for(let x=0;x<=W+14;x+=14)c.lineTo(x,te(x+kay));c.lineTo(W+14,H+5);c.fill();
  sis(D*.17+T*13,tb+44+p*46,62,P.sis2,31);
  sirt(D*.3+mt*2,96,tb+104,H*.2,57,P.yakin,P.yakinI)}
 function zeminCiz(){const a=S.d-KX,ad=14;const kap=(o,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(-10,H+20);for(let x=-14;x<=W+ad;x+=ad)c.lineTo(x,YY(yer(a+x))+o(a+x));c.lineTo(W+20,H+20);c.fill()};
  kap(()=>0,P.patika);kap(d=>8+2.4*Math.sin(d*.05),rgb(krs(P._zemin,P._patika,.3)));kap(d=>17+4*Math.sin(d*.021)+2*Math.sin(d*.09),P.zemin);
  const kt=rgb(krs(P._zemin,P._patika,.13));kap(d=>74+13*Math.sin(d*.013)+5*Math.sin(d*.047),kt);kap(d=>98+15*Math.sin(d*.011+1)+4*Math.sin(d*.05),P.zemin);kap(d=>158+16*Math.sin(d*.009+3),kt);kap(d=>172+18*Math.sin(d*.0088+3.2),P.zemin);
  const i0=Math.floor(a/64)-1;for(let i=i0;i*64-a<W+60;i++){const h=hash(i+400),d=i*64+h*50,x=d-a,y=YY(yer(d));if(h<.42){c.fillStyle=P.ot;const n=3+(i&1)*2;c.beginPath();for(let k=0;k<n;k++){const q=(k-(n-1)/2)*4.4,l=9+hash(i*9+k)*13;c.moveTo(x+q-2.3,y+3);c.lineTo(x+q*1.7+Math.sin(T*2.2+d)*1.6,y-l);c.lineTo(x+q+2.3,y+3)}c.fill()}
   else if(h<.6){const q=7+hash(i+8)*10;K.yol(c,[x-q,y+4,x-q*.7,y-q*.5,x+q*.1,y-q*.8,x+q,y+4],rgb(krs(P._zemin,P._patika,.45)));K.yol(c,[x+q*.1,y-q*.8,x+q,y+4,x+q*.2,y+4],P.zemin)}
   else if(h>.8){const yy=y+40+hash(i+3)*120;K.yol(c,[x-9,yy,x,yy-6,x+13,yy-2,x+7,yy+6,x-4,yy+7],kt)}}
  // yüz metrelik taşlar
  const m=YOL/ZIRVE*100,j0=Math.max(1,Math.ceil(a/m));for(let j=j0;j*m-a<W+40;j++){if(j*100>ZIRVE)break;const x=j*m-a,y=YY(yer(j*m));const b=j>9?6:0;K.yol(c,[x-19-b,y+4,x-17-b,y-26,x-9-b,y-33,x+10+b,y-33,x+17+b,y-26,x+19+b,y+4],R.kopuk);c.fillStyle=R.nar;c.fillRect(x-17.6-b,y-9,35.4+b*2,5);c.fillStyle=R.gece;c.font='400 13px '+BAS;c.textAlign='center';c.fillText(bin(j*100),x,y-14)}}
 function varlik(e){const x=X(e.d),y=YY(yer(e.d));if(x<-170||x>W+190)return;
  if(e.k==='asker'){const g=e.atT>0?e.atT*1.4:0;kesik(x,y+2,1.9,R.kopuk,z=>{z.save();z.rotate(g);if(e.tur==='kac')z.scale(-1,1);K.asker(z,0,0,e.s,{tip:e.tip,t:e.tur==='kac'?e.t*2.4:e.t,islak:e.islak,yuru:e.v>0||e.tur==='kac'?1:0});z.restore()});
   if(e.tasma){c.globalAlpha=.85;K.el(c,x,y+4,34*e.islak,5*e.islak,'#9FD8E8');c.globalAlpha=1}
   if(e.atT>0){c.fillStyle=R.nar;c.font='400 30px '+BAS;c.textAlign='center';c.fillText('!',x,y-104)}
  }else if(e.k==='mizrak'){const a=-egim(e.d)*.8;c.save();c.translate(x,y-e.y);c.rotate(-a*.6);c.fillStyle=R.kopuk;K.yol(c,[-36,0,-14,-5,34,-4.6,34,4.6,-14,5],R.kopuk);K.yol(c,[-31,0,-13,-2.6,31,-2.4,31,2.4,-13,2.6],'#D9A24E');c.restore()
  }else if(e.k==='koli'){const w=e.cok||0;const kutu=(yy,b,h,et,rot)=>{c.save();c.translate(x,y-yy);c.rotate(rot);c.fillStyle=R.kopuk;c.fillRect(-b/2-2,-h-2,b+4,h+4);c.fillStyle=e.islakK?'#8F6B3C':'#C79A5B';c.fillRect(-b/2,-h,b,h);c.fillStyle='#E5C48B';c.fillRect(-4,-h,8,h);c.fillStyle='#8E6A38';c.fillRect(-b/2,-h,b,3.4);c.fillStyle=R.gece;c.fillRect(-b/2+3,-h*.62,b-6,h*.42);c.fillStyle=R.kopuk;let f=11;c.font='700 '+f+'px '+GOV;const m=c.measureText(et).width;if(m>b-10){f*=(b-10)/m;c.font='700 '+f+'px '+GOV}c.textAlign='center';c.fillText(et,0,-h*.33);c.restore()};
   kutu(-3,56,kar(34,13,w),e.et[0],w*.06);if(e.kat>1)kutu(kar(31,8,w)+(e.zip||0)*26,48,kar(31,12,w),e.et[1],-.05+w*-.3)
  }else if(e.k==='kase'){const yy=y-e.y;if(e.y>0){c.globalAlpha=.55;K.el(c,x,y+2,34*(1-e.y/700),5,R.nar);c.globalAlpha=1}if(e.y>540)return;c.fillStyle=R.kopuk;c.fillRect(x-31,yy-27,62,32);c.beginPath();c.ellipse(x,yy-55,17,17,0,0,TAU);c.fill();c.fillRect(x-11,yy-48,22,24);
   c.fillStyle='#8E5E18';c.fillRect(x-8.5,yy-46,17,24);K.el(c,x,yy-55,14.4,14.4,'#A86F22');K.el(c,x-4,yy-60,4.6,3.6,'#D49A45');c.fillStyle='#5E3C10';c.fillRect(x-28.5,yy-25,57,8);c.fillStyle=R.nar;c.fillRect(x-28.5,yy-17,57,19);c.fillStyle=R.kopuk;c.font='400 12px '+BAS;c.textAlign='center';c.fillText(e.et,x,yy-3)
  }else if(e.k==='evrak'){const rk=['#F6E7B4','#C2273D','#FFF1C9','#2D6C86','#F6E7B4','#C98B2B','#FFF1C9'];c.fillStyle=R.kopuk;c.fillRect(x-29,y-52,58,55);for(let i=0;i<7;i++){const s=(hash(i+(e.d|0))-.5)*7;c.fillStyle=rk[i];c.fillRect(x-25+s,y-5-i*7.2,50,6.6);c.fillStyle='rgba(27,23,51,.35)';c.fillRect(x-25+s,y+.4-i*7.2,50,1.2);c.fillStyle=R.gece;c.fillRect(x-20+s,y-3-i*7.2,12,2)}K.yol(c,[x-18,y-49,x+15,y-53,x+19,y-68,x-12,y-65],R.kopuk);c.fillStyle=R.gece;c.font='700 9px '+GOV;c.textAlign='center';c.save();c.translate(x+1,y-55);c.rotate(-.1);c.fillText('eksik',0,0);c.restore()
  }else if(e.k==='sira'){c.fillStyle=R.kopuk;c.fillRect(x-25,y-64,50,67);c.fillStyle='#2D6C86';c.fillRect(x-22.5,y-61.5,45,63);c.fillStyle='#12222B';c.fillRect(x-18,y-56,36,27);c.textAlign='center';c.fillStyle='#FF8A5C';c.font='400 14px '+BAS;c.fillText('7',x,y-37.5);c.fillStyle=R.kopuk;c.font='650 8px '+GOV;c.fillText('sıradaki',x,y-49);K.yol(c,[x-13,y-22,x+13,y-22,x+11,y-1,x+3,y-4,x-5,y-1,x-12,y-3],R.kopuk);c.fillStyle=R.gece;c.font='700 11px '+GOV;c.fillText(bin(e.no||4812),x,y-10)
  }else if(e.k==='gise'){const dk=(q,yy)=>{c.fillStyle=R.kopuk;c.fillRect(x+q-3,yy-172,13,176);c.fillStyle=R.gece2;c.fillRect(x+q,yy-170,7,172)};dk(-52,YY(yer(e.d-52)));dk(66,YY(yer(e.d+66)));
   c.save();c.translate(x+10,y-172);c.rotate(-.05);c.fillStyle=R.kopuk;c.fillRect(-92,-27,184,54);c.fillStyle='#1E6B52';c.fillRect(-88,-23,176,46);c.fillStyle=R.kopuk;c.textAlign='center';c.font='400 16px '+BAS;c.fillText('Geçiş garantili',0,-3);c.font='650 11.2px '+GOV;c.fillText('Geçmeyen '+bin(e.ucret)+' TL, geçen de',0,14);c.restore();
   // kulübe
   const bx=x+34,by=YY(yer(e.d+34));c.fillStyle=R.kopuk;c.fillRect(bx-19,by-82,38,86);c.fillStyle=R.nar;c.fillRect(bx-16,by-79,32,81);c.fillStyle=R.altin;c.fillRect(bx-11,by-70,22,24);c.save();c.beginPath();c.rect(bx-11,by-70,22,24);c.clip();K.asker(c,bx+2,by-18,.52,{tip:'incir',t:T,yuru:0});c.restore();c.fillStyle=R.kopuk;c.fillRect(bx-16,by-44,32,4);
   // kol
   c.save();c.translate(x+18,y-34);c.rotate(e.kirik?-1.1:0);const L=e.kirik?22:66;c.fillStyle=R.kopuk;c.fillRect(-L-2,-6,L+6,12);for(let i=0;i<L/11;i++){c.fillStyle=i&1?R.kopuk:R.nar;c.fillRect(-i*11-11,-4,11,8)}c.restore()
  }else if(e.k==='bant'){for(const q of[-74,74]){const yy=YY(yer(e.d+q));c.fillStyle=R.kopuk;c.fillRect(x+q-5,yy-182,10,186);c.fillStyle=R.gece2;c.fillRect(x+q-2.6,yy-180,5.2,182)}const e0=YY(yer(e.d-74))-178,e1=YY(yer(e.d+74))-178;const rt=Math.atan2(e1-e0,148);c.save();c.translate(x,(e0+e1)/2+26+(e.vur?Math.sin(T*20)*2:0));c.rotate(rt);c.fillStyle=R.kopuk;c.fillRect(-83,-23,166,46);c.fillStyle=R.altin;c.fillRect(-80,-20,160,40);c.save();c.beginPath();c.rect(-80,-20,160,40);c.clip();c.fillStyle=R.gece;for(let i=-8;i<10;i++){K.yol(c,[i*18,12,i*18+9,12,i*18+3,20,i*18-6,20],R.gece)}c.restore();c.fillStyle=R.gece;c.textAlign='center';c.font='400 13.5px '+BAS;c.fillText('Yükselmek yasaktır',0,2);c.restore()
  }else if(e.k==='esya'){const yy=y-e.y-Math.sin(e.t*3.4)*6;c.save();c.translate(x,yy);c.rotate(Math.sin(e.t*2.2)*.12);const q=esyaS(e.tip),b=68;c.strokeStyle=R.altin;c.lineWidth=3;c.lineCap='round';if(!sakin)for(let i=0;i<8;i++){const a=i*TAU/8+e.t*.7;c.beginPath();c.moveTo(Math.cos(a)*36,Math.sin(a)*36);c.lineTo(Math.cos(a)*42,Math.sin(a)*42);c.stroke()}c.drawImage(q,-b/2,-b/2,b,b);c.restore()}}
 function parCiz(k){for(const q of S.par){if((q.k===2)!==k)continue;const x=X(q.x),y=YY(q.y),u=1-q.o/q.m;c.fillStyle=q.c==='patika'?P.patika:q.c;if(q.k===1){c.save();c.translate(x,y);c.rotate(q.a);c.fillRect(-q.r/2,-q.r/3,q.r,q.r*.7);c.restore()}else if(q.k===2){c.globalAlpha=.75;K.el(c,x,y,q.r*(.5+u*.6),q.r*(.5+u*.6));c.fill();c.globalAlpha=1}else{const a=Math.atan2(-q.vy,q.vx-S.hiz);K.el(c,x,y,q.r*1.35*(.4+u*.6),q.r*.8*(.4+u*.6),null,a);c.fill()}}}
 function kurtCiz(){const x=KX,y=YY(yer(S.d)+S.h);const kos=durum==='bas'||S.bitis?0:durum==='dus'?.2:1,hava=S.h>4;
  // gölge
  const g=sinir(1-S.h/260,.25,1);c.globalAlpha=.5;K.el(c,x+4,YY(yer(S.d))+5,34*g,5*g,'#0B0918',-egim(S.d)*.8);c.globalAlpha=1;
  if(S.iz.length>3){const cz=(kal,f)=>{c.fillStyle=f;c.beginPath();const n=S.iz.length;for(let i=0;i<n;i++)c.lineTo(X(S.iz[i][0]),YY(S.iz[i][1])-kal*i/n);for(let i=n-1;i>=0;i--)c.lineTo(X(S.iz[i][0]),YY(S.iz[i][1])+kal*i/n);c.fill()};cz(33,R.matchaK);cz(26,R.matcha);cz(11,'#D6E88E')}
  if(S.dok>0&&S.boost<=0&&durum==='oyna'&&!sakin&&Math.sin(S.dok*34)>.35)c.globalAlpha=.35;
  const sl=S.silT>0?Math.sin(S.silT*70)*.24:0,rot=durum==='dus'?-Math.min(1.5,S.dusT*3.4):(-egim(S.d)*.55*(hava?.4:1)+(hava?sinir(-S.vh*.00028,-.2,.24):0)+sl);
  const tk=S.takla>0&&!sakin?(1-S.takla/.38)*TAU:0;
  kesik(x,y+3,2.3,S.boost>0?'#DDF08F':R.kopuk,z=>{z.save();if(tk){z.translate(4,-52);z.rotate(tk);z.translate(-4,52)}if(durum==='dus')z.translate(-S.dusT*14,-8*Math.min(1,S.dusT*3));z.rotate(rot);z.scale(1/Math.sqrt(S.ezY)*(sl?1.06:1),S.ezY);
   K.kurt(z,-6,0,.98,{t:S.kosT*(kos?1.22:.45),kos,hava:hava&&!sl,boost:S.boost>0?1:0,uluma:Math.max(S.uluma,durum==='dus'?.5:0)});
   if(S.boost>0){for(const q of[[-12,-58,-.9],[4,-66,-.5],[12,-48,.3],[2,-88,-1.1],[-2,-44,.6]]){z.save();z.translate(q[0],q[1]);z.rotate(q[2]);z.fillStyle=R.kopuk;z.fillRect(-2.6,-15,5.2,17);z.fillStyle=R.matcha;z.fillRect(-2.6,-17,5.2,4);z.fillStyle='#FF6A4D';z.fillRect(-2.6,-19,5.2,2.4);z.restore()}}
   z.restore()});c.globalAlpha=1}
 function sar(m,en){const k=m.split(' '),o=[];let s='';for(const w of k){const d=s?s+' '+w:w;if(c.measureText(d).width>en&&s){o.push(s);s=w}else s=d}o.push(s);return o}
 function lafCiz(){const dolu=[];for(const l of S.laf.slice().reverse()){c.font='700 17px '+GOV;const st=sar(l.m,168),b=Math.max(...st.map(q=>c.measureText(q).width))+24,h=st.length*20+15,u=sinir(l.o*9,0,1),x=sinir(X(l.d),b/2+8,W-b/2-8),y0=Math.max(YY(l.y)-l.o*10,h+(mob?120:90));let y=y0;for(const q of dolu)if(Math.abs(q[0]-x)<(q[2]+b)/2+6&&y>q[1]-q[3]-12&&y-h<q[1]+14)y=q[1]-q[3]-18;dolu.push([x,y,b,h]);c.save();c.translate(x,y);c.scale(kar(.5,1,u),kar(.5,1,u));if(l.o>1.55)c.globalAlpha=(1.75-l.o)/.2;K.yol(c,[-b/2-2,-h-1,b/2,-h+2,b/2+3,-1,8,0,-3,13,-6,0,-b/2+1,1],R.kopuk);c.fillStyle=R.gece;c.textAlign='center';st.forEach((q,i)=>c.fillText(q,0,-h+20+i*20));c.restore()}
  for(const l of S.yazi.slice().reverse()){const u=sinir(l.o*8,0,1);c.globalAlpha=sinir((1.35-l.o)*4,0,1);c.font='400 '+l.b*kar(1.5,1,u)+'px '+BAS;const m=c.measureText(l.m).width/2,x=sinir(X(l.d),m+10,W-m-10),yh=l.b*1.05;let y=YY(l.y);for(let t=0;t<3;t++)for(const q of dolu)if(Math.abs(q[0]-x)<q[2]/2+m+4&&y>q[1]-q[3]-4&&y-yh<q[1]+4)y=q[1]-q[3]-9;dolu.push([x,y,m*2,yh]);c.textAlign='center';c.lineJoin='round';c.lineWidth=6;c.strokeStyle=R.gece;c.strokeText(l.m,x,y);c.fillStyle=l.r;c.fillText(l.m,x,y);c.globalAlpha=1}}
 function zirveCiz(){const d=YOL,x=X(d);if(x>W+500)return;const y=q=>YY(yer(d+q));const kx=x+(mob?150:235),ky=y(mob?150:235);
  // kapısı açık kule
  const by=ky+20;K.yol(c,[kx-46,by,kx-40,by-214,kx+76,by-214,kx+84,by],R.kopuk);K.yol(c,[kx-42,by,kx-36.5,by-210,kx+72.5,by-210,kx+80,by],P.yakin);K.yol(c,[kx+38,by,kx+36,by-210,kx+72.5,by-210,kx+80,by],P.zemin);
  c.fillStyle=R.kopuk;for(let i=0;i<4;i++)c.fillRect(kx-46+i*34,by-238,24,28);c.fillStyle=P.yakin;for(let i=0;i<4;i++)c.fillRect(kx-43+i*34,by-235,18,27);
  c.fillStyle=R.altin;c.beginPath();c.moveTo(kx-20,by);c.lineTo(kx-20,by-58);c.arc(kx+3,by-58,23,Math.PI,0);c.lineTo(kx+26,by);c.fill();K.yol(c,[kx+26,by,kx+26,by-70,kx+46,by-60,kx+46,by+6],R.nar);
  c.beginPath();c.moveTo(kx+4,by-120);c.arc(kx+18,by-138,13,Math.PI,0);c.lineTo(kx+31,by-114);c.lineTo(kx+5,by-114);c.fillStyle=R.altin;c.fill();
  // bayrak: kira ilanı
  c.fillStyle=R.kopuk;c.fillRect(kx+16,by-318,4,84);const w=Math.sin(T*3)*4;K.yol(c,[kx+20,by-316,kx+104,by-312+w,kx+96,by-292+w,kx+104,by-272+w,kx+20,by-276],R.nar);c.fillStyle=R.kopuk;c.font='400 17px '+BAS;c.textAlign='left';c.fillText('Kiralık',kx+27,by-289+w*.5);
  const px=x+(mob?88:128),py=y(mob?88:128)+3;kesik(px,py,2.2,R.kopuk,z=>K.prenses(z,0,0,1.02,{t:T,ruzgar:.5,uzun:56}))}
 function onplan(){if(sakin)return;const k=S.d*1.45,i0=Math.floor(k/820)-1;c.fillStyle='#0C0A1A';for(let i=i0;i*820-k<W+200;i++){const x=i*820+hash(i+900)*300-k,y=H+6;c.beginPath();for(let j=0;j<9;j++){const q=(j-4)*13,l=44+hash(i*11+j)*62;c.moveTo(x+q-8,y);c.quadraticCurveTo(x+q,y-l*.6,x+q*1.9+Math.sin(T*1.6+j)*4,y-l);c.quadraticCurveTo(x+q+6,y-l*.5,x+q+9,y)}c.fill()}}
 function hizCiz(){if(S.boost<=0||sakin)return;const g=sinir(S.boost*2,0,1);for(let i=0;i<26;i++){const sv=1500+hash(i+50)*1500,L=150+hash(i+51)*330,x=W+L-((T*sv+hash(i)*3000)%(W+L*2+500)),y0=hash(i+52)*H,y=y0-(x-W/2)*.15,k=(1.4+hash(i+53)*3.4)*g;c.fillStyle=i%3?R.kopuk:'#C4DC72';c.globalAlpha=y0>H*.2&&y0<H*.72&&x<W*.5?.25:.7;c.beginPath();c.moveTo(x,y);c.lineTo(x+L,y-L*.15-k);c.lineTo(x+L,y-L*.15+k);c.fill()}c.globalAlpha=1}
 function hud(p){if(durum==='bas')return; // css pikselinde
  const irt=Math.min(ZIRVE,ZIRVE*S.d/YOL),b=mob?28:44,m=mob?12:22;c.textAlign='left';c.textBaseline='alphabetic';
  const bw=mob?176:270,bh=mob?96:134;K.yol(c,[0,0,bw+(mob?14:26),0,bw,bh-(mob?8:12),0,bh],R.gece);
  c.fillStyle=R.kopuk;c.font='400 '+b+'px '+BAS;c.fillText(bin(irt)+' m',m,m+b*.82);
  c.font='750 '+(mob?14:18)+'px '+GOV;const y2=m+b*.82+(mob?22:31);
  if(S.para>0){c.fillStyle=R.altin;const q=bin(S.para)+' TL';c.fillText(q,m,y2);const g=c.measureText(q).width;c.fillStyle=R.nar;for(let i=0;i<3;i++){const f=sakin?.5:(T*.9+i*.37)%1;K.el(c,m+g*(.2+i*.3),y2+3+f*8,1.7*(1-f)+.5,2.4*(1-f)+.6);c.fill()}}
  else{c.fillStyle='#FF8A5C';const tk=S.taksit,tp=tk>36?48:36;c.fillText('0 TL, taksit '+Math.min(tk>36?tk-36:tk,tp)+'/'+tp,m,y2)}
  for(let i=0;i<3;i++)cay(c,m+(mob?9:12)+i*(mob?24:33),y2+(mob?25:34),mob?.86:1.15,i<S.sabir?(i===S.sabir-1&&S.dok>0?.85+.15*Math.sin(T*20):1):0);
  // bardaklar
  const kb=mob?34:50,x0=G-m-kb*3;K.yol(c,[x0-(mob?26:40),0,G,0,G,kb+m+(mob?14:18),x0-(mob?14:20),kb+m+(mob?6:8)],S.boost>0?R.matchaK:R.gece);
  if(S.boost>0){c.fillStyle='#D6E88E';c.font='400 '+(mob?14:20)+'px '+BAS;c.fillText('Matbirano',x0,m+(mob?14:20));c.fillStyle=R.gece;c.fillRect(x0,m+(mob?22:32),kb*3,mob?9:13);c.fillStyle=R.matcha;c.fillRect(x0,m+(mob?22:32),kb*3*S.boost/BOOST,mob?9:13)}
  else ESYA.forEach((t,i)=>{const v=S.topl[t],z=S.slotT&&S.slotT.tip===t?1+S.slotT.o*1.1:1,q=esyaS(t),e=kb*(v?1.02:.86)*z;c.globalAlpha=v?1:.3;c.drawImage(q,x0+kb*(i+.5)-e/2,m*.6+kb/2-e/2+2,e,e);c.globalAlpha=1});
  // ilerleme şeridi
  c.fillStyle=R.gece;c.fillRect(0,Y-10,G,10);c.fillStyle=S.boost>0?R.matcha:R.kayisi;c.fillRect(0,Y-7,G*S.d/YOL,7);
  // tabela / anons
  if(S.tabela){const t=S.tabela,u=t.o<.45?1-Math.pow(1-t.o/.45,3):t.o>3.9?1-Math.pow((t.o-3.9)/.4,2):1,anons=t.b[1],en=mob?G-28:Math.min(500,G-640),f=mob?15.5:19,x=G/2;c.font='700 '+f+'px '+GOV;const st=sar(t.b[2],en-(mob?28:44)),h=st.length*f*1.28+(mob?42:56),y0=mob?112:24,y=kar(-h-30,y0,u),sal=sakin?0:Math.sin(t.o*5)*.035*Math.exp(-t.o*1.3);c.save();c.translate(x,0);c.rotate(sal);
   c.strokeStyle=R.kopuk;c.lineWidth=2.5;if(!mob){c.beginPath();c.moveTo(-en*.36,-20);c.lineTo(-en*.36,y);c.moveTo(en*.36,-20);c.lineTo(en*.36,y);c.stroke()}
   c.fillStyle=R.kopuk;c.fillRect(-en/2,y,en,h);c.fillStyle=anons?R.nar:'#1E6B52';c.fillRect(-en/2+4,y+4,en-8,h-8);c.fillStyle=anons?R.kopuk:R.altin;c.textAlign='left';c.font='400 '+(mob?15:19)+'px '+BAS;const sx=-en/2+(mob?14:22);c.fillText(bin(t.b[0])+' m'+(anons?', anons':''),sx,y+(mob?25:33));c.fillStyle=R.kopuk;c.font='700 '+f+'px '+GOV;st.forEach((q,i)=>c.fillText(q,sx,y+(mob?25:33)+(i+1)*f*1.28));c.restore()}
  if(S.buyuk>0){const u=1.25-S.buyuk,z=u<.16?kar(2.1,1,u/.16):1+u*.05;c.save();c.translate(G*(mob?.5:.58),Y*(mob?.46:.36));c.rotate(-.09);c.scale(z,z);c.globalAlpha=sinir(S.buyuk*4,0,1);c.textAlign='center';c.lineJoin='round';const f=Math.min(120,G*.135);c.font='400 '+f+'px '+BAS;c.lineWidth=f*.2;c.strokeStyle=R.matchaK;c.strokeText('Matbirano!',0,0);c.fillStyle='#DDF08F';c.fillText('Matbirano!',0,0);c.restore();c.globalAlpha=1}
  if(S.bilgi){c.textAlign='center';c.font='400 '+(mob?20:32)+'px '+BAS;c.globalAlpha=sinir((2.2-S.bilgi.o)*3,0,1);c.lineJoin='round';try{c.wordSpacing='6px'}catch(e){}c.lineWidth=8;c.strokeStyle=R.gece;c.strokeText(S.bilgi.m,G/2,Y*(mob?.5:.4));c.fillStyle=R.altin;c.fillText(S.bilgi.m,G/2,Y*(mob?.5:.4));try{c.wordSpacing='0px'}catch(e){}c.globalAlpha=1}}
 function ciz(){const p=sinir(S.d/YOL,0,1);P=palet(p);const o=ol*dpr;c.setTransform(o,0,0,o,0,0);c.textBaseline='alphabetic';
  const sx=S.sars>.3?(Math.random()-.5)*S.sars:0,sy=S.sars>.3?(Math.random()-.5)*S.sars:0;
  c.save();if(sx||sy){c.translate(W/2+sx,H/2+sy);c.scale(1.02,1.02);c.translate(-W/2,-H/2)}
  arka(p);if(S.boost>0)hizCiz();zeminCiz();zirveCiz();
  for(const e of S.var_)if(e.k!=='esya')varlik(e);parCiz(true);kurtCiz();for(const e of S.var_)if(e.k==='esya')varlik(e);parCiz(false);onplan();lafCiz();c.restore();
  if(S.flas>0&&!sakin){c.globalAlpha=S.flas*4;c.fillStyle='#DDF08F';c.fillRect(0,0,W,H);c.globalAlpha=1}
  c.setTransform(dpr,0,0,dpr,0,0);hud(p);
  if(durum==='oyna'){const v=(S.sil/1.5).toFixed(2);if(silD._v!==v){silD._v=v;silD.style.transform='scaleX('+(1-v)+')'}}}

 /* ---------- akış ---------- */
 function goster(k){for(const q in kat)kat[q].style.display=q===k?(q==='bas'?'block':'grid'):'none'}
 function icti(){try{return!!(ops.hizli&&ops.hizli())}catch(e){return false}}
 function baslat(){const ilk=durum==='bas';const kacan=ilk?S.var_:[];sifirla();if(ilk){S.var_=kacan;for(const e of kacan)e.tur='kac';if(kacan.length)S.laf.push({d:kacan[0].d+30,y:yer(kacan[0].d)+110,m:'Mevzilere! Mesai başladı!',o:0})}
  durum='oyna';kilit=0;goster(null);kok.classList.add('aktif');S.hiz=300;if(icti())boostla();try{kok.focus({preventScroll:true})}catch(e){}basla()}
 function kaybet(){durum='ret';kilit=performance.now()+350;let i;do i=Math.floor(Math.random()*RET.length);while(i===sonRet);sonRet=i;const irt=ZIRVE*S.d/YOL;$('.oyn-ret p').textContent=RET[i];
  let en=0;try{en=+localStorage.getItem('oyn-rekor')||0;if(irt>en)localStorage.setItem('oyn-rekor',Math.round(irt))}catch(e){}
  $('.oyn-ret small').textContent=`Ulaşılan rakım ${bin(irt)} m, ezilen asker ${S.ezilen}, nemlenen ${S.islanan}. ${en&&irt<=en?'Önceki başvurunuz '+bin(en)+' m ile daha umutluydu.':'Bu, dosyanızdaki en yüksek başarısızlık.'}`;
  goster('ret');try{kat.ret.querySelector('button').focus({preventScroll:true})}catch(e){}}
 function zirve(){durum='kaz';kilit=performance.now()+350;kok.classList.remove('aktif');const s=Math.round(S.sure);$('.oyn-kaz small').textContent=`${s} saniye, ${S.ezilen+S.islanan} asker, ${S.para>0?'cepte '+bin(S.para)+' TL. Dönüş yolu ayrıca ücretli.':S.taksit+' taksit borç. İlk ödeme inişte.'}`;try{localStorage.setItem('oyn-rekor',ZIRVE)}catch(e){}goster('kaz')}
 function mola(){if(durum!=='oyna'||S.bitis)return;durum='mola';S.bas=false;kok.classList.remove('aktif');goster('mola')}
 function devam(){durum='oyna';goster(null);kok.classList.add('aktif');try{kok.focus({preventScroll:true})}catch(e){}basla()}

 let birikim=0;
 function kare(z){rafId=0;const ham=z-son,dt=Math.min(.05,Math.max(0,ham/1000));son=z;if(ham<200){yavas+=ham;if(++sayac>=70){if(yavas/70>25&&kalite>.5){kalite=Math.max(.5,kalite*.75);boyut()}yavas=sayac=0}}if(durum!=='mola'){T+=dt;birikim+=dt;while(birikim>=1/120){adim(1/120);birikim-=1/120}}ciz();if(durum!=='mola')basla()}
 function basla(){if(!rafId&&oran>0&&!document.hidden){if(performance.now()-son>200)son=performance.now();rafId=requestAnimationFrame(kare)}}
 function dur(){if(rafId){cancelAnimationFrame(rafId);rafId=0}}
 const hzYaz=()=>{const e=$('.oyn-hz'),v=icti();e.textContent=v?'Kanında tespit edildi. Hızlı başlıyorsun.':'Matcha, americano, bira: Matbirano.';e.classList.toggle('var',v)};

 /* ---------- girdi ---------- */
 const yazarMi=e=>/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName||'')||e.target.isContentEditable;
 addEventListener('keydown',e=>{if(oran>.3&&!yazarMi(e)&&(durum==='dus'||(durum==='ret'||durum==='kaz')&&performance.now()<kilit+1100)&&/^(Space|Arrow(Up|Down))$/.test(e.code)){e.preventDefault();return}if(durum!=='oyna'||yazarMi(e)||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.code;
  if(k==='Space'||k==='ArrowUp'||k==='KeyW'){e.preventDefault();if(!e.repeat)zipla()}else if(k==='ArrowDown'||k==='KeyS'){e.preventDefault();if(!e.repeat)silkele()}else if(k==='Escape'||k==='KeyP')mola()});
 addEventListener('keyup',e=>{const k=e.code;if(k==='Space'||k==='ArrowUp'||k==='KeyW'){if(durum==='oyna')e.preventDefault();birak()}});
 let py=null;tuval.addEventListener('pointerdown',e=>{if(durum!=='oyna'||e.button>0)return;e.preventDefault();py=e.clientY;zipla()});
 tuval.addEventListener('pointermove',e=>{if(py!==null&&e.clientY-py>46){py=null;silkele()}});
 for(const o of['pointerup','pointercancel'])addEventListener(o,()=>{py=null;birak()});
 silB.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();silkele()});
 $('.oyn-dur').addEventListener('click',mola);
 $('.oyn-bas button').addEventListener('click',baslat);
 for(const k of['ret','kaz'])kat[k].querySelector('button').addEventListener('click',()=>{if(performance.now()<kilit)return;baslat()});
 kat.mola.querySelector('button').addEventListener('click',devam);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){mola();dur()}else basla()});
 addEventListener('blur',()=>{birak()});
 new IntersectionObserver(l=>{const q=l[l.length-1];const once=oran;oran=q.isIntersecting?Math.max(.001,q.intersectionRatio):0;if(oran<.3)mola();if(!oran)dur();else{if(!once&&durum==='bas')hzYaz();basla()}},{threshold:[0,.1,.3,.6]}).observe(kok);
 if(window.ResizeObserver)new ResizeObserver(boyut).observe(kok);else addEventListener('resize',boyut);
 if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('20px "Dela Gothic One"'),document.fonts.load('700 18px "Instrument Sans Variable"')]).then(()=>S&&ciz()).catch(()=>{});

 sifirla();boyut();dekor();hzYaz();goster('bas');ciz();
 Oyun._test={get S(){return S},get durum(){return durum},get olcu(){return{W,H,KX}},YOL,adim,ciz,baslat,zipla,birak,silkele,boostla,tohum:n=>{rnd=n===null?Math.random:K.rng(n)},dur,sayim:{ret:RET.length,tabela:TABELA.length,laf:Object.values(LAF).reduce((a,b)=>a+b.length,0)}};
}
window.Oyun={kur};
})();
