# Blog yazım kuralları ve konu sırası

Bu dosya, siteye her gün eklenen blog yazıları için tek kaynaktır. Yeni yazı ekleyen kişi ya da otomatik görev önce burayı okur.

## Bir yazı nasıl eklenir

1. `src/posts/` içine `YYYY-AA-GG-slug.mjs` adında yeni bir dosya açın. En son eklenen yazıyı örnek alın; alanların tamamı zorunludur (`slug, date, dateText, read, title, desc, h1, lead, summary, photo, eyebrow, job, faqTitle, waText, jump, photos, content, faq`).
2. `node build.mjs` çalıştırın. Üretici hata ya da `!` uyarısı verirse düzeltin (başlık en çok 65, açıklama en çok 165 karakter; tek `<h1>`; kırık iç link yok).
3. Aşağıdaki konu sırasında ilgili satırı `- [x]` yapıp yanına tarihi yazın.
4. Yalnızca şu dosyalar değişmiş olmalı: yeni yazı dosyası, o gün büyütülen sayfanın kaynak dosyası (ve `src/site.mjs` içindeki `pageUpdated`), `BLOG.md`, üretilen `.html` dosyaları ve `sitemap.xml`. Sonra commit ve push.

Alan notları:
- `photo` (kapak) yalnızca `assets/img/og/` içinde `.jpg` karşılığı olan fotoğraflardan seçilir. `photos` içindeki bölüm fotoğrafları `src/photos.mjs` → `PHOTOS` listesindeki herhangi bir ad olabilir; anahtar, `<h2>` başlığının metniyle birebir aynı olmalıdır. Bir önceki yazıyla aynı kapak kullanılmaz.
- `job`: teklif formunda seçili gelecek iş türü (`Boya`, `Badana`, `Alçı`, `Sıva`, `Tadilat`).
- Fiyat yazılacaksa rakam elle yazılmaz; `src/site.mjs` içindeki `FLAT_TYPES` / `UNIT_PRICES` değerlerinden okunur ve yanında `SITE.priceUpdated` gösterilir.

## İçerik kuralları

- **Özgünlük:** Başka sitelerden metin alınmaz, yeniden yazılarak da kopyalanmaz. Her yazı, sitedeki önceki yazılardan ve hizmet sayfalarından farklı bir soruyu yanıtlar; aynı anahtar kelimeyi hedefleyen ikinci bir yazı yazılmaz.
- **Arama niyeti:** Başlık gerçek bir soruya ya da ihtiyaca karşılık gelir. Yazı “Kısa Cevap” bölümüyle başlar ve soruyu ilk paragrafta yanıtlar.
- **Uzunluk ve yapı:** 700–1.100 kelime; 6–9 `<h2>` bölümü; uygun yerde tablo, numaralı adımlar ya da kontrol listesi; sonda 4–5 soruluk SSS.
- **Yerellik:** Adana'ya özgü, doğru bilgi (iklim, yapı stoğu, ilçeler). Mahalle ve ilçe adları yalnızca emin olunanlar. Yerellik zorlama olmasın; her paragrafa “Adana” eklenmez.
- **Doğruluk:** Rakam, süre, standart ve ürün bilgisi yazmadan önce güvenilir kaynaktan (üretici teknik föyü, resmi kurum) doğrulanır. Doğrulanamayan bilgi yazılmaz. Resmi veri kullanılırsa kaynağa bağlantı verilir.
- **Uydurma yok:** Müşteri yorumu, referans, iş sayısı, tecrübe yılı, garanti süresi, ödül, “şu mahallede geçen hafta yaptığımız iş” gibi doğrulanamayan iddialar yazılmaz. Marka tavsiyesi ve rakip kötülemesi yapılmaz.
- **Güvenlik:** Kimyasal, elektrik, yüksekte çalışma ve yapısal çatlak gibi konularda güvenlik uyarısı verilir; gerektiğinde mühendis, tesisatçı ya da avukata yönlendirilir.
- **Dil:** Sade, doğal Türkçe; “siz” hitabı. “Günümüzde”, “Sonuç olarak”, “Bu yazımızda” gibi kalıplar ve anahtar kelime doldurma yok.
- **İç bağlantı:** En az üç iç bağlantı: ilgili hizmet sayfası, `/fiyatlar` ve bir ilçe sayfası ya da önceki bir blog yazısı. Yazı `ctaButtons(...)` ile biter.
- **Fiyat dili:** Rakamlar her zaman “tahmini aralık”tır; kesin fiyat keşif sonrası yazılı verilir. “Kesin fiyat”, “en ucuz”, “garantili” ifadeleri kullanılmaz.

## Sayfa büyütme

Blog yazısına ek olarak her gün sitenin bir sayfası büyütülür. Amaç sayfa sayısını şişirmek değil, arayan kişiye daha eksiksiz cevap vermektir.

**Pazartesi: yeni hizmet sayfası.** Aşağıdaki listeden sıradaki sayfa `src/hizmet/<slug>.mjs` olarak yazılır (örnek: `dis-cephe-boyama.mjs`). SSS dahil 600–1.000 kelime, 6–8 `<h2>`, bir tablo ya da adım listesi, 4–5 soruluk SSS, en az dört iç bağlantı. Ayrıca konusuyla ilgili mevcut bir sayfanın metninden yeni sayfaya bağlantı verilir. Alt bilgi, "İlgili Sayfalar" ve site haritası kendiliğinden güncellenir.

**Diğer günler: mevcut bir sayfayı genişletme.** Aşağıdaki dönüşüm listesinde sıradaki sayfaya, orada henüz yanıtlanmamış gerçek bir soruyu yanıtlayan 120–250 kelimelik yeni bir `<h2>` bölümü ya da iki yeni SSS sorusu eklenir; uygunsa yeni blog yazısına bağlantı verilir.
- Ana, hizmet ve fiyat sayfaları `src/pages-main.mjs`, ilçe sayfaları `src/pages-districts.mjs`, ayrıntılı hizmet sayfaları `src/hizmet/` içindedir.
- Değişen sayfanın tarihi güncellenir: `src/site.mjs` → `pageUpdated` (ayrıntılı hizmet sayfalarında dosyadaki `updated`).
- Sayfadaki mevcut metin, başlık (`title`), `h1`, fiyat ve telefon değiştirilmez; yalnızca ekleme yapılır. Bir sayfa 1.800 kelimeyi geçtiyse atlanır.

**Yapılmayacaklar:** Yalnızca mahalle ya da ilçe adı değiştirilerek çoğaltılan sayfalar, anahtar kelime doldurma, mevcut bir sayfayla aynı aramayı hedefleyen ikinci sayfa, gizli metin, uydurma yorum. Google bunları spam sayar ve bütün siteyi geriye düşürebilir.

Yeni hizmet sayfası sırası:
- [x] dis-cephe-boyama (2027-01-02)
- [x] ofis-dukkan-boyama (2027-01-02)
- [ ] tavan-boyama — sararma, su lekesi, kireç badanalı tavan
- [ ] kapi-pervaz-boyama — ahşap ve panel kapı, su bazlı ve solvent bazlı seçim
- [ ] kartonpiyer — yeni montaj, ek yeri onarımı, model seçimi
- [ ] villa-dubleks-boyama — merdiven boşluğu, yüksek duvar, kat kat planlama
- [ ] apartman-merdiven-boyama — ortak alan, yönetim kararı, geçişi kapatmadan çalışma
- [ ] duvar-kagidi-sokumu — söküm, tutkal temizliği, boyaya hazırlık
- [ ] alcipan-bolme-tavan — bölme duvar, asma tavan, derz
- [ ] rutubet-izolasyon-boyasi — nem kaynağına göre uygulama seçenekleri

Genişletme dönüşümü (her gün sıradaki; liste bitince başa dönülür, satırın sonundaki tarih güncellenir):
- /adana/seyhan-boya-badana — (henüz yok)
- /adana/cukurova-boya-badana — (henüz yok)
- /adana/yuregir-boya-badana — (henüz yok)
- /adana/saricam-boya-badana — (henüz yok)
- /hizmetler/alci-siva — (henüz yok)
- /hizmetler/tadilat — (henüz yok)
- /fiyatlar — (henüz yok)
- /sss — (henüz yok)
- / (ana sayfa) — (henüz yok)
- /hizmetler/boya-badana — (henüz yok)

## Konu sırası

Sıradaki işaretlenmemiş konu yazılır. Mevsime daha uygun bir konu varsa öne alınabilir. Liste bitmeden yeni konular eklenir; eklenen konular da yukarıdaki kurallara uymalıdır.

- [x] Rutubetli duvar nasıl boyanır? (2026-12-26)
- [x] 2+1 daireye kaç kova boya gider? (2026-12-30)
- [x] Eşyalı evde boya badana nasıl yapılır? Hazırlık listesi (2026-12-31)
- [x] Saten alçı mı macun mu? Hangi duvara hangisi gerekir (2027-01-01)
- [x] Boya kaç saatte kurur? Kışın ve yazın kuruma süreleri (2027-01-02)
- [ ] Kiracı çıkarken evi boyatmak zorunda mı? Pratik rehber
- [ ] Duvardaki çatlaklar: hangisi zararsız, hangisi için mühendis gerekir
- [ ] Silikonlu, plastik ve tam silinebilir boya arasındaki farklar
- [ ] Tavan boyası neden dökülür? Kireç badanalı tavanı boyama
- [ ] Astar nedir, hangi durumlarda şarttır?
- [ ] Mat, ipek mat, yarı mat: hangi odaya hangi parlaklık
- [ ] Boya ustasından teklif alırken sorulacak 10 soru
- [ ] Adana'da dış cephe boyası için en uygun aylar
- [ ] Sigara sarısı ve is lekesi olan duvar nasıl boyanır?
- [ ] Mutfak ve banyo için boya seçimi: buhar ve neme dayanım
- [ ] Yeni teslim dairede ilk boya: müteahhit boyasının üzerine ne yapılır
- [ ] Çocuk odası boyası: silinebilirlik, koku ve renk seçimi
- [ ] Küçük odayı geniş gösteren renkler ve boyama düzeni
- [ ] Kartonpiyer çatlakları nasıl onarılır?
- [ ] Kara sıva kaç günde kurur, üzerine ne zaman alçı çekilir?
- [ ] Boyadan sonra duvar neden kabarır? 6 neden
- [ ] Kapı ve pervaz boyası: su bazlı mı, solvent bazlı mı?
- [ ] Radyatör (petek) nasıl boyanır?
- [ ] Balkon tavanı ve duvarı için boya seçimi
- [ ] Zemin katta yükselen nem: boyadan önce yapılması gerekenler
- [ ] Müstakil evde dış cephe çatlağı nasıl kapatılır?
- [ ] Boya rengi kartelada başka, duvarda başka: deneme boyası nasıl yapılır
- [ ] Duvar kâğıdı sökülen duvar nasıl boyanır?
- [ ] Alçıpan duvar ve tavan boyamadan önce derz ve astar
- [ ] Koyu renkli duvarı açık renge çevirmek: kaç kat gerekir
- [ ] Boya kokusu nasıl giderilir, eve ne zaman girilir?
- [ ] Bayram öncesi boya badana: ne zaman randevu alınmalı
- [ ] Su lekesi olan tavan nasıl boyanır?
- [ ] Boya ve alçı işlerinde doğru sıra: tadilat takvimi örneği
- [ ] Bahçe duvarı ve depo için badana: kireç mi, plastik mi?
- [ ] Villa ve dubleks merdiven boşluğu nasıl boyanır?
- [ ] Kiralık daireyi en az masrafla yenileme
- [ ] Yaz sıcağında iç cephe boyası: rulo izi kalmaması için
- [ ] Duvar boyası ne sıklıkla yenilenmeli?
