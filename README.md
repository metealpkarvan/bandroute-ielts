# BandRoute

[BandRoute’u GitHub Pages’te aç](https://metealpkarvan.github.io/bandroute-ielts/)

Academic ve General Training için Türkçe yönlendirmeli IELTS hazırlık uygulaması. Tam site, bağımlılık kurulumu gerektirmeyen `dist/` klasöründedir. Proje kökünde `python3 -m http.server 4177 --directory dist` komutuyla yerel önizlemeyi başlatabilirsin.

Dersler, sorular, görevler ve çözüm gerekçeleri ilgili JavaScript modüllerinde bulunur. Ders ilerlemesi, cevaplar, oyun rekorları ve kaydedilen Speaking kayıtları kullanılan tarayıcıda site adresine bağlı olarak saklanır. `scripts/make-audio.mjs` macOS konuşma seslerinden Listening kayıtlarını, `scripts/guide.py` ReportLab ve Arial ile PDF kılavuzunu yeniden üretir.

Çıkmış Sorular arşivi, Cambridge IELTS 18–21 Reading ve Listening testlerini Engnovate üzerinden açar. BandRoute, süreli cevap kâğıdı, cevap anahtarıyla puanlama ve kişisel tekrar planı sunar. Yayıncı PDF kesitleri için Türkçe çözüm açıklamaları bulunur.

Oyun Alanı’nda Kelime Koşusu, Parafraz Hafızası ve Mağaza Telaşı oynanabilir. XP, günlük görev ödülleri ve rekorlar profilde gösterilir.

`main` dalı güncellendiğinde GitHub Actions, `dist/` klasörünü GitHub Pages’e yayımlar.

## Kapak görseli

[study-hero.webp](dist/assets/study-hero.webp), yerleşik ImageGen aracıyla üretildi. Üretim istemi:

> Use case: productivity-visual. Asset type: transparent dashboard education hero illustration to the right of text. An elegant tactile 3D product still life with an open cream-paged book resting diagonally above two closed educational books in lavender and royal violet, a small gold bookmark ribbon, subtly floating lilac and violet four-point dimensional sparkles, and a thin looping lavender ribbon suggesting a route. The single compact object cluster reads clearly at 340px wide. A front three-quarter view slightly from above. Premium soft clay and satin paper materials, realistic edge details, soft studio lighting, gentle 3D shadows. Lavender, periwinkle and rich purple with a touch of golden yellow. Centered object on truly transparent alpha background, ample transparent margins, no text, no lettering, no numbers, no watermark, no people.

## Giyim satış danışmanlığı

Giyim rotasının dersleri, alıştırmaları ve kaynakları `dist/apparel.js` içinde bulunur. `node scripts/make-audio.mjs --apparel` mağaza diyaloglarını macOS konuşma sesleriyle yeniden üretir.

[Giyim rotası kapak görseli](dist/assets/apparel-retail.webp), yerleşik ImageGen aracıyla üretildi. Üretim istemi:

> Use case: photorealistic-natural. Asset type: wide photographic header on a Turkish professional apparel retail English course. Show a close editorial still life in a refined modern clothing boutique: four garments on matching wooden hangers on a simple brushed rail, including a lavender oxford shirt, a soft ivory knit, a navy tailored blazer and dark indigo denim, with a neatly folded garment on a shelf below. Real weave, visible seams, subtle depth and soft warm daylight. Composition occupies the right-center and remains legible in a compact 4:3 crop. Sophisticated muted lavender, charcoal, indigo and cream tones, tactile and calm. No people, no visible logos, no writing, no overlaid text, no watermark.
