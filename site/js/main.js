(function(){const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let kazandi=false,boost=false;const guvenli=(ad,f)=>{try{f()}catch(e){console.error(ad,e)}};
document.fonts.ready.then(()=>Promise.all([document.fonts.load("40px 'Dela Gothic One'",'aşğıİ'),document.fonts.load("20px 'Instrument Sans Variable'",'aşğı')])).then(()=>{
 guvenli('giris',()=>Kil.giris($('#giris'),$('#giris canvas')));guvenli('cubuk',()=>Kil.cubuk($('.cubuk')));$$('h2').forEach(h=>guvenli('kil',()=>Kil.baslik(h)));
 guvenli('lab',()=>Lab.kur($('#lab'),{boost(){boost=true;Bildir('Boost cepte','Tırmanışa dolu depoyla başlıyorsun. ÖTV\'si oyunun sonunda.')}}));
 guvenli('oyun',()=>Oyun.kur($('#oyun'),{hizli:()=>boost,kazan(){kazandi=true;Bildir('Zirve göründü','Aşağı kaydır. Yukarı çıkmak için aşağı kaydırmak, yönetimle ilgili bir metafor.')}}));
 guvenli('final',()=>Final.kur($('#final'),{oyunKazandi:()=>kazandi}))});
/* bağlantılar (iframe içinde de çalışsın) */
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();$(a.getAttribute('href')).scrollIntoView()});
const sd=$('.sesdugme');sd.onclick=()=>{Ses.ac(!Ses.acik);sd.textContent=Ses.acik?'Sesi kapat':'Sesi aç';sd.setAttribute('aria-pressed',Ses.acik);if(Ses.acik)Ses.cal('tik')};
/* delil sürükleme */
let z=2;$$('figure').forEach(f=>{let x0,y0,dx=0,dy=0,t=false;f.onpointerdown=e=>{if(e.pointerType==='touch'&&innerWidth<760)return;t=true;x0=e.clientX-dx;y0=e.clientY-dy;f.setPointerCapture(e.pointerId);f.classList.add('tut');f.style.zIndex=++z};f.onpointermove=e=>{if(!t)return;dx=e.clientX-x0;dy=e.clientY-y0;f.style.setProperty('--dx',dx+'px');f.style.setProperty('--dy',dy+'px')};f.onpointerup=f.onpointercancel=()=>{if(t&&Math.hypot(dx,dy)>60&&!f.dataset.k){f.dataset.k=1;Bildir('Delil yer değiştirdi','Tutanağa “rüzgâr” yazdık. Bir şey görmedik, görmeyeceğiz.')}t=false;f.classList.remove('tut')}});
/* çerez */
const c=$('.cerez');setTimeout(()=>{if(scrollY>innerHeight*.5)c.hidden=false;else addEventListener('scroll',function s(){if(scrollY>innerHeight*4.6){c.hidden=false;removeEventListener('scroll',s)}},{passive:true})},3000);let red=0;
c.onclick=e=>{const b=e.target.dataset.c;if(!b)return;Ses.cal('tik');if(b==='3'&&red<3){red++;e.target.style.transform='translate('+[-90,40,-30][red-1]+'px,'+[-58,-40,20][red-1]+'px)';e.target.textContent=['Reddet?','Emin misin','Peki, inatçı'][red-1];return}c.hidden=true;Bildir(b==='3'?'Reddin kabul edildi':'Teşekkürler',b==='3'?'Kabul edilen reddin, kabul olarak işlendi.':'Artık seni tanıyoruz. Sen de kendini tanıyorsan bize de anlat.')};
/* bant daraltma */
const bn=$('.bant');window.Bant=()=>{bn.hidden=false;Ses.cal('kaybet');bn.querySelector('button').focus()};bn.querySelector('button').onclick=()=>{bn.hidden=true;Bildir('Bağlandın','Konumun: Hollanda. Laleler bakımlı, enflasyon %3. Alışma, geri dönüyorsun.')};
/* sekmeden kaçana */
const T=document.title;document.addEventListener('visibilitychange',()=>{document.title=document.hidden?'Nereye? Kurt uluyor':T});
/* gizli: "kurt" yaz */
let y='';addEventListener('keydown',e=>{y=(y+e.key.toLocaleLowerCase('tr-TR')).slice(-4);if(y==='kurt'){Ses.cal('uluma');document.body.animate([{filter:'none'},{filter:'invert(1) hue-rotate(180deg)'},{filter:'none'}],{duration:900});Bildir('Auuu','Gizli kelimeyi buldun. Ödül: hakkında inceleme başlatıldı.')}})})();
