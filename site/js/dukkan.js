(function(){
const $=(s,k)=>(k||document).querySelector(s),TL=n=>n.toLocaleString('tr-TR',{maximumFractionDigits:0})+' TL';
let bz;window.Bildir=(b,m,s)=>{const e=$('.bildirim');e.innerHTML='<b></b><span></span>';e.firstChild.textContent=b;e.lastChild.textContent=m;e.classList.add('ac');clearTimeout(bz);bz=setTimeout(()=>e.classList.remove('ac'),s||5600)};
/* z:zemin y:yazı k:kutu rengi e:etiket(satırlar) s:süs */
const U=[
{a:'İtibar Serisi, 30 gram',m:'Dışı 1.150 parça el işi varak, içi 30 gram toz. Kutuyu açınca bir kutu daha çıkıyor. İtibardan tasarruf etmedik, matchadan ettik.',f:18400,z:'#F6E7B4',y:'#1B1733',k:'#C2273D',e:['İtibar','Serisi'],s:'tac',g:1},
{a:'Asgari Matcha',m:'Tam bir çay kaşığı. Komisyon üç kez toplandı, masada çay vardı. Fiyatı tesadüfen bir maaş.',f:36521,z:'#8DB03A',y:'#1B1733',k:'#1B1733',e:['Asgari'],s:'kasik'},
{a:'Geçiş garantili matcha',m:'İçmesen de ödüyorsun. Günlük 45 bin yudum garantisi verildi, eksik kalanı torunun tamamlayacak.',f:795,z:'#F28A2E',y:'#1B1733',k:'#2F4A1E',e:['Garantili'],s:'kopru'},
{a:'Kayyum harmanı',m:'Sen başka çay seçmiştin. O çay görevden alındı. Bunu iç, seçimin için teşekkür ederiz.',f:4210,z:'#1B1733',y:'#FFF1C9',k:'#E8A317',e:['Atanmış','Harman'],s:'kravat'},
{a:'Mülakat blend',m:'Yazılı tadımdan 98 aldı. Mülakatta “kendini tanıt” dediler, köpürdü, elendi. Raftaki kutu müdürün yeğeni.',f:6500,z:'#FFF1C9',y:'#1B1733',k:'#8DB03A',e:['Mülakat'],s:'soru'},
{a:'YENİ Matcha',m:'Eski matchadan ayrıldılar, adını YENİ koydular. Farkı soruldu: “Bunu kurultayda konuşacağız.” Kapağı açmak için tüzük değişikliği gerekiyor.',f:3080,z:'#E8A317',y:'#1B1733',k:'#C2273D',e:['YENİ'],s:'yildiz'},
{a:'Mutlak butlan latte',m:'İçtin, bitirdin, bardağı yıkadın. Mahkeme içmemiş saydı. Hesap yine de geçerli.',f:2027,z:'#C2273D',y:'#FFF1C9',k:'#FFF1C9',e:['Butlan'],s:'capraz',g:1},
{a:'Baz etkisi, 100 gram',m:'Pakette 31 gram görünüyor. Geçen yıl 12 gram görünüyordu, demek ki sen zenginleştin.',f:3008,z:'#2F4A1E',y:'#FFF1C9',k:'#F28A2E',e:['100 g','(31 g)'],s:'ok'},
{a:'Elde tutmalık matcha',m:'İçilmez, taşınır. Yanında okunmayan feminist kitap, kablolu kulaklık ve bez çanta. Fotoğraf çekildikten sonra bardak kendini imha eder.',f:940,z:'#8DB03A',y:'#1B1733',k:'#FFF1C9',e:['Tutmalık'],s:'kalp'},
{a:'Kuruduk karışık personel',m:'Dondurulmuş, kurutulmuş, kadroya alınmış. Paketin yarısı hava, yarısı müdür yardımcısı. Nemli ortamda istifa eder.',f:7196,z:'#F28A2E',y:'#1B1733',k:'#3d4526',e:['Kuruduk','A.Ş.'],s:'migfer'}];
const SUS={tac:'<path d="M70 62l-6-34 20 16 16-26 16 26 20-16-6 34z" fill="#F0C24B"/>',kasik:'<ellipse cx="164" cy="190" rx="16" ry="9" fill="#FFF1C9"/><path d="M176 186L214 150" stroke="#FFF1C9" stroke-width="6" stroke-linecap="round"/>',kopru:'<path d="M0 218h200M30 218V120M170 218V120M0 176Q30 150 30 122Q100 214 170 122Q172 150 200 176" stroke="#1B1733" stroke-width="6" fill="none"/>',kravat:'<path d="M92 92h16l5 12-6 8 12 58-19 18-19-18 12-58-6-8z" fill="#C2273D"/>',capraz:'<path d="M20 30L180 215M180 30L20 215" stroke="#1B1733" stroke-width="15"/>',soru:'<text x="172" y="86" font-size="86" font-family="Dela Gothic One" fill="#C2273D" transform="rotate(14 172 86)">?</text>',yildiz:'<path d="M164 14l9 20 22 2-16 15 5 22-20-11-19 11 5-22-17-15 22-2z" fill="#1B1733"/>',ok:'<path d="M6 226L64 190l34 18 88-92m0 0l-30 4m30-4l2 30" stroke="#C2273D" stroke-width="9" fill="none"/>',kalp:'<path d="M160 96c-30-24-26-52-8-52 9 0 10 9 10 12 2-6 6-13 15-11 18 4 14 32-17 51z" fill="#C2273D"/>',migfer:'<path d="M42 62C44 6 156 6 158 62z" fill="#55602f"/><ellipse cx="100" cy="62" rx="70" ry="9" fill="#3d4526"/><path d="M100 24l4 9 10 1-8 6 3 10-9-6-9 6 3-10-8-6 10-1z" fill="#FFF1C9"/>'};
const kutu=u=>{const ac=['#FFF1C9'].includes(u.k)?'#1B1733':'#FFF1C9',et=ac==='#1B1733'?'#8DB03A':'#FFF1C9',b=Math.min(u.e.length>1?21:27,136/Math.max(...u.e.map(q=>q.length)));
 return'<svg viewBox="-10 0 220 230" aria-hidden="true"><path d="M44 62v140c0 14 112 14 112 0V62z" fill="'+u.k+'"/><path d="M132 66v144c14-2 24-5 24-9V62z" fill="#000" opacity=".16"/><ellipse cx="100" cy="62" rx="56" ry="11" fill="'+u.k+'"/><ellipse cx="100" cy="62" rx="56" ry="11" fill="#fff" opacity=".3"/><path d="M44 98c0 13 112 13 112 0v66c0 13-112 13-112 0z" fill="'+et+'"/>'+u.e.map((q,i)=>'<text x="100" y="'+(u.e.length>1?133+i*24:148)+'" text-anchor="middle" font-family="Dela Gothic One" font-size="'+b+'" fill="#1B1733">'+q+'</text>').join('')+(SUS[u.s]||'')+'</svg>'};
const raf=$('#raf');let mod='resmi',C={resmi:1,pazar:2.6,his:5.4},sep=[],adim=0;
const NOT={resmi:'Kuruma göre ucuzladı.',pazar:'“Abi biz de zararına satıyoruz.”',his:'Hissedilen. Oturarak okuyun.'};
U.forEach((u,i)=>{const d=document.createElement('article');d.className='urun'+(u.g?' genis':'');d.style.cssText='--z:'+u.z+';--y:'+u.y;d.innerHTML=kutu(u)+'<h3></h3><p></p><div class="fiyat"><span></span><small></small></div><button type="button">Sepete ekle</button>';$('h3',d).textContent=u.a;$('p',d).textContent=u.m;$('button',d).onclick=()=>ekle(u,$('button',d));u.d=d;raf.append(d)});
const yaz=()=>U.forEach(u=>{$('.fiyat span',u.d).textContent=TL(u.f*C[mod]);$('small',u.d).textContent=NOT[mod]});yaz();
document.querySelectorAll('.fiyatsec input').forEach(r=>r.onchange=()=>{mod=r.value;yaz();Ses.cal('para')});
let gor=false;new IntersectionObserver(e=>gor=e[0].isIntersecting).observe(raf);
setInterval(()=>{if(!gor||document.hidden)return;const u=U[Math.random()*U.length|0];u.f*=1+Math.random()*.03;yaz();$('.fiyat',u.d).animate([{color:'#C2273D',transform:'scale(1.07)'},{transform:'none'}],{duration:500})},1100);
const OLAY=[
['Sepete eklendi','Eklendiği anda %30,08 zamlandı. Sen hâlâ buna bakıyorsun.'],
['Sepetine kayyum atandı','Ürünü o seçecek. Endişe etme, damak tadın gözetim altında güvende.'],
['Kargo garantili geçiyor','Paket gelmese de kargo ücreti dövizle ödenecek. 25 yıl. Mücbir sebep: sen.'],
['Güvenlik sorusu','Kayınçonun üyesi olduğu dernek hangisi? Yanlış cevap. Doğru cevap da yanlıştı.'],
['Stok tükendi','Sincaplar stokçuluk yapıyormuş. Denetim ekipleri palamut dolu bir ağaca baskın düzenledi.'],
['Müjde','Bugün saat 17.00\'de müjde verilecek. Müjdenin müjdesini şimdi verdik. Yarın eleştirisi yasak.'],
['Sepet üç harfliye devredildi','Aynı matcha, etiketi Almanca, gramajı eksik, adı “Gut & Yeşil”.'],
['Tarife uygulandı','Okyanusun öbür yakası sepetine %145 gümrük koydu. Öğleden sonra kaldırdı, dostluk mesajı attı, akşam %150 yaptı.'],
['Yapay zekâ sepetini düzenledi','Daha verimli olsun diye ürünleri çıkardı, yerine özür metni koydu. Aylık aboneliğin başladı.'],
['Muhalefetten açıklama','“Bu sepeti ilk biz eleştirmiştik.” Ardından sepetin adayı kim olacak diye altı saat toplandılar.'],
['Randevu alındı','Ürünü görmek için vize randevun 14 Mart 2031, 06.45, Edirne. Yanında banka dökümü ve çekingen bir gülümseme getir.'],
['Porsiyon küçültüldü','Sağlığın için. Bizimki aynı kaldı, onu da itibar için.'],
['Bravo','On üç kez denedin ve hiçbir şey alamadın. Artık orta sınıfsın.']];
function ekle(u,b){sep.push(u);const o=OLAY[adim++%OLAY.length];Bildir(o[0],o[1]);Ses.cal(adim%3?'kase':'para');b.textContent=['Bir daha dene','Yine mi?','Israr et','Kart limitine sor','Dayını ara'][adim%5];$('.sepetdugme b').textContent=sep.length;if(adim===4&&window.Bant)setTimeout(Bant,1500)}
const S=$('.sepet'),T=$('.tamamla');let kac=0;
function ac(){S.hidden=false;const L=$('.liste');L.innerHTML='';T.hidden=false;T.textContent='Siparişi tamamla';T.style.transform='';kac=0;
 const sat=(a,b,k)=>{const d=document.createElement('div');d.className='satir '+(k||'');d.innerHTML='<span></span><span></span>';d.firstChild.textContent=a;d.lastChild.textContent=b;L.append(d)};
 if(!sep.length){L.innerHTML='<p>Sepetin boş. Şu an ülkenin mali açıdan en sağlam sepeti bu. Bozmak istersen raflar yukarıda.</p>';T.hidden=true}else{let t=0;const g={};sep.forEach(u=>{const q=u.f*C[mod];t+=q;(g[u.a]=g[u.a]||[0,0])[0]++;g[u.a][1]+=q});for(const k in g)sat(k+(g[k][0]>1?' ('+g[k][0]+' adet)':''),TL(g[k][1]));
  const v=[['ÖTV',.8],['ÖTV\'nin KDV\'si',.36],['KDV\'nin gönlü kalmasın payı',.1],['İzlemediğin kanal payı',.04],['Kullanmadığın köprü',.27],['Hoşgörü bedeli',.05]];v.forEach(q=>sat(q[0],TL(t*q[1])));const s=v.reduce((a,q)=>a+q[1],1)*t;sat('Sadakat indirimi','−1 TL');sat('Toplam',TL(s-1),'top');const n=document.createElement('p');n.className='not';n.textContent='Bu tutarla '+(s/36521).toLocaleString('tr-TR',{maximumFractionDigits:1})+' ay asgari ücretle çalışırsın. Yemek yemeden. Taksit yok, tesbih var.';L.append(n)}
 $('.kapat').focus()}
$('.sepetdugme').onclick=ac;$('.kapat').onclick=()=>{S.hidden=true;$('.sepetdugme').focus()};addEventListener('keydown',e=>{if(e.key==='Escape')S.hidden=true});
T.onclick=()=>{kac++;Ses.cal('kase');if(kac===1){T.style.transform='translateX(-34px) rotate(-3deg)';T.textContent='Sistem yoğun, tekrar bas';return}if(kac===2){T.style.transform='translateX(24px) rotate(2deg)';T.textContent='Önünde 85.279.552 kişi var';return}if(kac===3){T.style.transform='scale(.86)';T.textContent='Sıra sana geldi. Yemek arasındayız';return}
 T.hidden=true;$('.liste').innerHTML='<p><b>Siparişin iptal edildi, tebrikler.</b></p><p>Gerekçe: talep, talep edenin talebi üzerine talep edilmemiş sayıldı. İtiraz süresi dün doldu.</p><p>Kartından para çekilmedi. Zaten kart da sormadık. Bugün seni soymayan tek ekran buydu.</p>';sep=[];adim=0;$('.sepetdugme b').textContent=0;Ses.cal('kaybet')};
})();
