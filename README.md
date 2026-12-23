# Kıllı Matcha

Ayın 15'inde kıllanan Patrik Cemal'in Gabar'a tırmanma hikâyesi. Tek sayfa, tamamı kodla çizilmiş animasyonlar, oynanabilir bir oyun, bir karışım laboratuvarı ve hiçbir şey satmayan bir matcha dükkânı.

## Web Sitesi

https://killi-matcha.streamlit.app/

API anahtarı, veritabanı ya da ek ayar gerekmiyor.

## Bilgisayarında aç

```
pip install -r requirements.txt
streamlit run app.py
```

Streamlit'siz bakmak için `site/index.html` dosyasını tarayıcıda açman yeterli.

## Neyi nereden değiştirirsin

| Ne | Dosya |
|---|---|
| Giriş metinleri, delil fotoğrafı yazıları, alt bilgi | `site/index.html` |
| Ürünler, fiyatlar, sepet olayları | `site/js/dukkan.js` |
| Bahane makinesi, ülke tepkileri | `site/js/dunya.js` |
| Tırmanış oyunu, tabelalar, ret gerekçeleri | `site/js/oyun.js` |
| Matbirano laboratuvarı, tadım notları, yan etkiler | `site/js/lab.js` |
| Prenses diyaloğu ve sonlar | `site/js/final.js` |
| Karakter çizimleri | `site/js/karakter.js` |
| Kıl motoru ve dönüşüm sahnesi | `site/js/kil.js` |
| Renkler, yazı tipi, düzen | `site/style.css` |

Klavyede `kurt` yazınca küçük bir sürpriz var.

## Notlar

- Karakterler, şirketler ve kurumlar uydurmadır. Metinlerde gerçek siyasetçi adı ya da gerçek marka yoktur.
- Rakamlar 22 Aralık 2026 tarihlidir. Asgari ücret 36.521 TL, yıllık enflasyon %30,08, yeniden değerleme %27,83, Gabar günlük yaklaşık 85 bin varil. Eskiyince `dukkan.js`, `oyun.js` ve `index.html` içinde ara, değiştir.
- Fotoğraflar Unsplash lisanslıdır: Andrii Solok, Marc-Olivier Jodoin, Elena Mozhvilo, Yoav Farhi, Nils Huenerfuerst.
- Yazı tipleri: Dela Gothic One ve Instrument Sans (SIL OFL).
