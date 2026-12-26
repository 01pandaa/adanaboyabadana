import { DISTRICTS } from './site.mjs';
import { faqBlock, quoteForm, relatedLinks, pageHero, serviceSchema } from './layout.mjs';
import { priceTable } from './pages-main.mjs';
import { photoSections } from './photos.mjs';

// Her ilçenin kendi tasarımı: giriş düzeni, renk teması ve metin içi fotoğraf
const DESIGN = {
  seyhan: { photo: 'seyhan-eski-daire', design: 'kemer', eyebrow: 'Eski merkez · Yüksek tavanlar', photos: { "Seyhan'da Binalar Ne İster?": ['kartonpiyer', 'Eski dairelerde açılan kartonpiyer ek yerleri yenilenir.'], "Seyhan'da Fiyatı Etkileyen Yerel Etkenler": ['tavan-badana', 'Yüksek tavan, boyanacak yüzeyi artırır.'] } },
  cukurova: { photo: 'cukurova-boya', design: 'tam-ters', eyebrow: 'Site ve rezidans daireleri', photos: { "Çukurova'da Daireler Ne İster?": ['saten-alci', 'Yan ışık alan salonlarda saten alçı pürüzsüz zemin verir.'], 'Sitelerde Çalışma Düzeni': ['renk-secimi', 'Renkler işe başlamadan önce duvarda denenir.'] } },
  yuregir: { photo: 'yuregir-mustakil', design: 'kenar-ters', eyebrow: 'Müstakil evler · Aile apartmanları', photos: { "Yüreğir'de Evler Ne İster?": ['rutubet-kazima', 'Rutubetli duvarda kabaran katman önce kazınır.'], 'Müstakil Evlerde Dış Cephe ve Badana': ['kara-siva', 'Dökülen sıva yenilenmeden boyaya geçilmez.'] } },
  saricam: { photo: 'saricam-villa', design: 'kart-sag', eyebrow: 'Yeni siteler · Dubleks villalar', photos: { "Sarıçam'da Konutlar Ne İster?": ['catlak-file-bant', 'Oturma çatlakları file bantla onarılır.'], 'Villa ve Müstakil Evlerde Dış Cephe': ['dis-cephe-boya', 'Dış cephe iskele kurularak boyanır.'] } },
};

// Her ilçenin içeriği ayrı yazılmıştır; yeni ilçe eklemek için buraya bir kayıt
// ve site.mjs içindeki DISTRICTS listesine bir satır eklemek yeterlidir.
const CONTENT = {
  seyhan: {
    title: 'Seyhan Boya Badana | Adana Seyhan Boyacı, Alçı ve Tadilat',
    desc: 'Seyhan\'da uygun fiyatlı boya badana, saten alçı ve tadilat. Reşatbey, Kurtuluş, Cemalpaşa, Gazipaşa, Yeşilyurt ve tüm mahallelere ücretsiz keşif.',
    h1: 'Seyhan Boya Badana, Alçı ve Tadilat İşleri',
    lead: 'Adana\'nın eski merkezinde yüksek tavanlı apartmanlardan çarşı içindeki işyerlerine kadar boya, badana ve alçı işleri. Seyhan\'ın tüm mahallelerine ücretsiz keşif.',
    sections: `
    <h2>Seyhan'da Binalar Ne İster?</h2>
    <p>Seyhan, Adana'nın en eski yerleşimi. Reşatbey, Kurtuluş, Cemalpaşa ve Çınarlı'daki apartmanların önemli bir kısmı onlarca yıllık; tavanlar yüksek, duvarlarda üst üste atılmış boya ve badana katmanları var. Bu binalarda iş çoğu zaman “sadece boya” ile bitmez: eski kireç badanalı tavanlar yeni boyayı tutmaz, kat kat boya yer yer pullanır, kartonpiyer ek yerleri açılmıştır.</p>
    <p>Bu yüzden Seyhan'daki keşiflerde önce yüzeyin sağlamlığına bakıyoruz. Gevşek katman kazınır, bağlayıcı astar atılır, gerekirse <a href="/hizmetler/alci-siva">saten alçı</a> ile yüzey toparlanır; ardından <a href="/hizmetler/boya-badana">boya</a> yapılır. Yüksek tavanlar boyanacak yüzeyi artırdığı için aynı metrekaredeki yeni bir daireye göre malzeme ihtiyacı biraz daha fazladır; bunu teklifte açıkça gösteriyoruz.</p>

    <h2>Seyhan Mahallelerinde Sık Yaptığımız İşler</h2>
    <h3>Reşatbey, Kurtuluş, Cemalpaşa, Çınarlı, Gazipaşa</h3>
    <p>Geniş, yüksek tavanlı eski dairelerde komple boya, tavan badanası ve kartonpiyer onarımı. Muayenehane, ofis ve büroya dönüştürülen dairelerde hafta sonu ya da mesai dışı çalışma.</p>
    <h3>Tepebağ, Kayalıbağ ve Büyüksaat çevresi</h3>
    <p>Eski Adana evlerinde ve çarşı içindeki dükkânlarda kalın sıva tamiri, rutubetli duvar hazırlığı ve badana. Bu yapılarda duvarın nefes alması önemli olduğu için malzemeyi yapıya göre seçiyoruz.</p>
    <h3>Ziyapaşa, Atatürk Caddesi ve iş merkezleri</h3>
    <p>Mağaza, kafe ve ofislerde işi aksatmamak için akşam ve gece vardiyasında boya; düşük kokulu ve hızlı kuruyan boyalar.</p>
    <h3>Yeşilyurt, Gürselpaşa, Barbaros, Pınar, Sümer, Yenibaraj, Mithatpaşa, Narlıca</h3>
    <p>Aile apartmanlarında kiracı değişimi boyası, ekonomik tavan badanası, zemin katlarda rutubet ve küf hazırlığı.</p>

    <h2>Seyhan'da Fiyatı Etkileyen Yerel Etkenler</h2>
    <ul>
      <li><strong>Tavan yüksekliği:</strong> eski binalarda 3 metreye yaklaşan tavanlar yüzeyi ve işçiliği artırır.</li>
      <li><strong>Eski katmanlar:</strong> kazıma ve bağlayıcı astar ihtiyacı.</li>
      <li><strong>Asansörsüz binalar ve dar sokaklar:</strong> malzeme taşıma süresi.</li>
      <li><strong>İşyerlerinde mesai dışı çalışma:</strong> süre kısıtı planlamayı etkiler.</li>
    </ul>`,
    faq: [
      ['Seyhan\'da hangi mahallelere hizmet veriyorsunuz?', 'Reşatbey, Kurtuluş, Cemalpaşa, Çınarlı, Gazipaşa, Ziyapaşa, Döşeme, Tepebağ, Kayalıbağ, Sümer, Yeşilyurt, Barbaros, Pınar, Gürselpaşa, Yenibaraj, Mithatpaşa, Fevzipaşa ve Narlıca başta olmak üzere Seyhan\'ın tüm mahallelerine geliyoruz.'],
      ['Eski binada tavandaki kireç badananın üzerine boya atılır mı?', 'Doğrudan atılırsa çoğu zaman tutmaz ve pul pul dökülür. Gevşek badana kazınır, yüzey bağlayıcı astarla sağlamlaştırılır, sonra tavan boyası uygulanır.'],
      ['Seyhan\'daki işyerimi mesai dışında boyatabilir miyim?', 'Evet. Mağaza, ofis ve muayenehanelerde akşam, gece ya da hafta sonu çalışıp işinizi aksatmadan teslim ediyoruz.'],
      ['Seyhan\'da keşif ne kadar sürede yapılır?', 'Çoğu zaman aynı hafta içinde gün verebiliyoruz. Keşif yaklaşık 20–30 dakika sürer ve ücretsizdir.'],
    ],
  },
  cukurova: {
    title: 'Çukurova Boya Badana | Adana Çukurova Boyacı ve Saten Alçı',
    desc: 'Çukurova\'da site ve rezidans daireleri için uygun fiyatlı boya badana, silinebilir boya ve saten alçı. Güzelyalı, Toros, Yurt, Belediye Evleri\'ne ücretsiz keşif.',
    h1: 'Çukurova Boya Badana ve Saten Alçı İşleri',
    lead: 'Turgut Özal Bulvarı çevresindeki site dairelerinden göl kıyısındaki konutlara: silinebilir boya, renk yenileme ve pürüzsüz saten alçı. Çukurova\'nın tüm mahallelerine ücretsiz keşif.',
    sections: `
    <h2>Çukurova'da Daireler Ne İster?</h2>
    <p>Çukurova, Adana'nın görece yeni ve yüksek katlı yüzü. Güzelyalı, Toros, Yurt ve Belediye Evleri'ndeki site dairelerinde duvarlar çoğunlukla sağlamdır; burada beklenti kaba tamirden çok <em>bitiş kalitesidir</em>. Geniş salonlar, büyük pencereler ve spot aydınlatma duvardaki en küçük dalgayı bile ortaya çıkarır.</p>
    <p>Bu nedenle Çukurova'da en çok talep gören işler tam silinebilir <a href="/hizmetler/boya-badana">iç cephe boyası</a>, renk değişimi ve salon ile koridorda <a href="/hizmetler/alci-siva">saten alçı</a>. Müteahhit teslimi dairelerde ilk boya genellikle ince ve tek kattır; birkaç yıl içinde duvar izleri belirginleşir. Doğru astar ve iki kat kaliteli boyayla bu daireler uzun süre yeniden boya istemez.</p>

    <h2>Çukurova Mahallelerinde Sık Yaptığımız İşler</h2>
    <h3>Güzelyalı, Kurttepe, Karslılar</h3>
    <p>Seyhan Baraj Gölü'ne yakın konutlarda göl tarafına bakan cephelerde nem daha fazla hissedilir. Balkon tavanları, pencere çevreleri ve kuzey odalarda küf dirençli boya ve izolasyon astarı uyguluyoruz.</p>
    <h3>Toros, Yurt, Belediye Evleri, Huzurevleri</h3>
    <p>Site içi 3+1 ve 4+1 dairelerde komple boya, çocuk odalarında silinebilir boya, salonlarda saten alçı ve kartonpiyer yenileme.</p>
    <h3>Mahfesığmaz, Beyazevler, Yüzüncüyıl</h3>
    <p>Kiracı değişimi boyası, ofis ve muayenehane boyası, taşınma öncesi hızlı yenileme.</p>
    <h3>Turgut Özal ve Kenan Evren bulvarları çevresi</h3>
    <p>Rezidans daireleri ve işyerlerinde düşük kokulu boyalarla, bina yönetiminin belirlediği saatlere uygun çalışma.</p>

    <h2>Sitelerde Çalışma Düzeni</h2>
    <p>Çukurova'daki sitelerin çoğunda tadilat için çalışma saatleri, yük asansörü kullanımı ve ortak alanların korunmasına dair kurallar bulunur. Keşifte yönetimin kurallarını öğrenir, planı buna göre yaparız: malzeme belirlenen saatte taşınır, asansör ve koridor zemini korunur, gün sonunda ortak alan temiz bırakılır.</p>

    <h2>Çukurova'da Fiyatı Etkileyen Yerel Etkenler</h2>
    <ul>
      <li><strong>Daire büyüklüğü:</strong> geniş 3+1 ve 4+1 planlar duvar yüzeyini artırır.</li>
      <li><strong>Boya segmenti:</strong> tam silinebilir ve ipek mat boyalar ekonomik boyalara göre daha pahalıdır.</li>
      <li><strong>Renk değişimi ve aksan duvarlar:</strong> ek kat ve ayrı renk kesimi.</li>
      <li><strong>Site kuralları:</strong> kısıtlı çalışma saatleri iş gününü uzatabilir.</li>
    </ul>`,
    faq: [
      ['Çukurova\'da hangi mahallelere hizmet veriyorsunuz?', 'Güzelyalı, Toros, Yurt, Belediye Evleri, Huzurevleri, Mahfesığmaz, Beyazevler, Kurttepe, Karslılar ve Yüzüncüyıl başta olmak üzere Çukurova\'nın tüm mahallelerine geliyoruz.'],
      ['Site yönetimi tadilat saatlerini kısıtlıyor, yine de çalışabilir misiniz?', 'Evet. Çalışma planını yönetimin izin verdiği saatlere göre yapıyoruz; zımpara gibi gürültülü işleri gündüz saatlerine, boya gibi sessiz işleri kalan zamana yerleştiriyoruz.'],
      ['Yeni teslim aldığım daireye saten alçı gerekir mi?', 'Müteahhit teslimi dairelerde duvarlar genellikle düzgündür ama ilk boya ince olur. Yan ışıkta dalga görünüyorsa salon ve koridora saten alçı önerilir; diğer odalarda astar ve iki kat boya çoğu zaman yeterlidir.'],
      ['Göl tarafındaki dairemde pencere kenarları küfleniyor, çözümü nedir?', 'Önce küf temizlenir ve yüzey kurutulur, ardından izolasyon astarı ve küf dirençli boya uygulanır. Düzenli havalandırma da en az boya kadar önemlidir; keşifte nemin kaynağını birlikte değerlendiririz.'],
    ],
  },
  yuregir: {
    title: 'Yüreğir Boya Badana | Adana Yüreğir Boyacı, Badana ve Sıva',
    desc: 'Yüreğir\'de uygun fiyatlı boya badana, sıva ve rutubet tamiri. Cumhuriyet, Kışla, Yavuzlar, Sinanpaşa, Atakent ve tüm mahallelere ücretsiz keşif.',
    h1: 'Yüreğir Boya Badana, Sıva ve Rutubet Tamiri',
    lead: 'Seyhan Nehri\'nin doğu yakasında müstakil evler, aile apartmanları ve yeni bloklar için ekonomik badana, sağlam sıva ve rutubet hazırlığı. Yüreğir\'in tüm mahallelerine ücretsiz keşif.',
    sections: `
    <h2>Yüreğir'de Evler Ne İster?</h2>
    <p>Yüreğir'in yapı stoğu karışıktır: bir yanda bahçeli müstakil evler ve iki–üç katlı aile apartmanları, diğer yanda kentsel dönüşümle yükselen yeni bloklar. Müstakil ve az katlı yapılarda en sık karşılaştığımız sorun nemdir; zeminden yükselen rutubet duvarın alt kısmında boyayı kabartır, düz damlı evlerde ise tavanda su lekesi bırakır.</p>
    <p>Bu evlerde yalnızca boya yapmak parayı boşa harcamaktır. Önce kabaran sıva ve boya kazınır, gerekiyorsa <a href="/hizmetler/alci-siva">sıva tamiri</a> yapılır, izolasyon astarı atılır; sonra <a href="/hizmetler/boya-badana">boya ya da badana</a> uygulanır. Bütçesi sınırlı olanlar için en çok kullanılan odaları silinebilir boyayla, tavanları ve az kullanılan alanları ekonomik badanayla çözen karma teklifler hazırlıyoruz. Ayrıntılar için <a href="/blog/rutubetli-duvar-nasil-boyanir">rutubetli duvar nasıl boyanır</a> yazımıza bakabilirsiniz.</p>

    <h2>Yüreğir Mahallelerinde Sık Yaptığımız İşler</h2>
    <h3>Cumhuriyet, Kışla, Yavuzlar, Sinanpaşa, Akıncılar</h3>
    <p>Aile apartmanlarında komple boya, tavan badanası, merdiven boşluğu ve bina girişi boyası. Zemin katlarda rutubetli duvar hazırlığı.</p>
    <h3>Köprülü, Levent, PTT Evleri, Yamaçlı</h3>
    <p>Müstakil ve bahçeli evlerde dış cephe boyası, bahçe duvarı badanası, dam altı tavanlarda su lekesi onarımı.</p>
    <h3>Atakent, Kazım Karabekir, Serinevler, Dadaloğlu, Güzelevler</h3>
    <p>Yeni bloklarda ilk boya yenileme, taşınma öncesi hızlı boya ve saten alçı.</p>
    <h3>Sanayi ve ticaret alanları</h3>
    <p>Dükkân, atölye ve depo duvarlarında dayanıklı, kolay temizlenen boyalar; tabela arkası ve vitrin çevresi tamirleri.</p>

    <h2>Müstakil Evlerde Dış Cephe ve Badana</h2>
    <p>Yüreğir'deki müstakil evlerde dış cephe çoğunlukla sıva üzeri boyadır. Çatlaklardan giren yağmur suyu içeride rutubete dönüşür; bu nedenle iç boyadan önce dış cephedeki çatlakların kapatılmasını öneririz. Bahçe duvarları, depo ve müştemilat gibi alanlarda ise kireç ya da plastik esaslı ekonomik badana hem hesaplı hem yeterlidir.</p>

    <h2>Yüreğir'de Fiyatı Etkileyen Yerel Etkenler</h2>
    <ul>
      <li><strong>Rutubet ve sıva durumu:</strong> kazıma ve tamir gerektiren alanın büyüklüğü.</li>
      <li><strong>Dam ve dış cephe kaynaklı su:</strong> kaynağı çözülmeden yapılan iç boya kalıcı olmaz.</li>
      <li><strong>Malzeme tercihi:</strong> ekonomik badana ile silinebilir boya arasındaki fark bütçeyi belirgin biçimde değiştirir.</li>
      <li><strong>Müstakil evlerde dış cephe:</strong> iskele ihtiyacı ve cephe yüzeyi.</li>
    </ul>`,
    faq: [
      ['Yüreğir\'de hangi mahallelere hizmet veriyorsunuz?', 'Cumhuriyet, Kışla, Yavuzlar, Sinanpaşa, Akıncılar, Köprülü, Levent, PTT Evleri, Atakent, Kazım Karabekir, Serinevler, Dadaloğlu, Yamaçlı, Güzelevler ve 19 Mayıs başta olmak üzere Yüreğir\'in tüm mahallelerine geliyoruz.'],
      ['Zemin kattaki evimde duvarın alt kısmı sürekli kabarıyor, neden?', 'Büyük olasılıkla zeminden yükselen nem söz konusudur. Kabaran sıva kazınıp neme dayanıklı tamir harcı ve izolasyon astarı uygulanmalıdır. Sorunun büyüklüğüne göre dışarıdan su yalıtımı da gerekebilir; keşifte durumu açıkça anlatırız.'],
      ['Badana mı boya mı, hangisi daha uygun?', 'Badana daha ucuzdur ve tavan, depo, bahçe duvarı gibi alanlar için yeterlidir. Oturma odası, mutfak ve çocuk odası gibi sık temas edilen duvarlarda ise silinebilir boya daha uzun ömürlüdür. İkisini birlikte kullanarak bütçeyi dengeleyebiliriz.'],
      ['Müstakil evimin dış cephesini de boyuyor musunuz?', 'Evet. Çatlak tamiri, dış cephe astarı ve boyasını yapıyoruz. İskele ihtiyacı binaya göre değiştiği için dış cephe fiyatı keşiften sonra verilir.'],
    ],
  },
  saricam: {
    title: 'Sarıçam Boya Badana | Adana Sarıçam Boyacı, Villa ve Dış Cephe',
    desc: 'Sarıçam\'da yeni daire, villa ve müstakil evler için uygun fiyatlı boya badana, saten alçı ve dış cephe boyası. Orhangazi, Yıldırım Beyazıt, Gültepe: ücretsiz keşif.',
    h1: 'Sarıçam Boya Badana, Villa ve Dış Cephe Boyası',
    lead: 'Yeni teslim daireler, dubleks villalar ve öğrenci evleri için boya, saten alçı ve dış cephe. Sarıçam\'ın tüm mahallelerine ücretsiz keşif.',
    sections: `
    <h2>Sarıçam'da Konutlar Ne İster?</h2>
    <p>Sarıçam, Adana'nın en hızlı büyüyen ilçelerinden. Orhangazi, Yıldırım Beyazıt ve Mehmet Akif Ersoy'da yeni siteler ve dubleks villalar yükselirken, Balcalı ve üniversite çevresinde öğrenci ve kiralık daireler yoğunlaşıyor. Bu iki grup birbirinden çok farklı işler ister.</p>
    <p>Yeni teslim konutlarda sık gördüğümüz durum şudur: bina oturdukça ilk bir–iki yılda kapı ve pencere köşelerinde kılcal çatlaklar çıkar, müteahhidin attığı ince boya da bu izleri örtmez. Bu aşamada çatlakların file bantla onarılıp <a href="/hizmetler/alci-siva">saten alçı</a> ve iki kat kaliteli <a href="/hizmetler/boya-badana">boya</a> yapılması, daireyi uzun yıllar sorunsuz taşır. Kiralık dairelerde ise öncelik hız ve maliyettir: boş evde iki–üç günde biten, kolay rötuşlanan açık tonlarda ekonomik boya.</p>

    <h2>Sarıçam Mahallelerinde Sık Yaptığımız İşler</h2>
    <h3>Orhangazi, Yıldırım Beyazıt, Mehmet Akif Ersoy, Osmangazi</h3>
    <p>Yeni sitelerde taşınma öncesi boya, oturma çatlaklarının onarımı, salonlarda saten alçı. Dubleks ve villalarda merdiven boşluğu gibi yüksek duvarlar için iskeleli çalışma.</p>
    <h3>Gültepe, Remzi Oğuz Arık, Çarkıpare, Göztepe</h3>
    <p>Aile apartmanlarında komple boya ve tavan badanası, kiracı değişimi yenilemeleri.</p>
    <h3>Balcalı ve üniversite çevresi</h3>
    <p>Öğrenci evlerinde dönem arası hızlı boya; ev sahipleri için birden fazla daireyi kapsayan toplu teklif.</p>
    <h3>Buruk, İncirlik, Sofulu, Kürkçüler</h3>
    <p>Müstakil ev ve bahçeli konutlarda dış cephe boyası, bahçe duvarı badanası ve rutubet hazırlığı.</p>

    <h2>Villa ve Müstakil Evlerde Dış Cephe</h2>
    <p>Sarıçam'daki villalarda dış cephe, Adana güneşini gün boyu alır. Cephe boyasında UV dayanımı yüksek, silikonlu ya da akrilik ürünler kullanıyoruz; açık renkler hem daha az solar hem evi serin tutmaya yardımcı olur. Yazın cephe öğle saatlerinde boyanmaz; sabah erken ve ikindi saatlerinde, gölgede kalan yüzeyden başlayarak çalışırız. Havuz çevresi ve teras duvarları gibi suyla temas eden yüzeylerde neme dayanıklı ürünler tercih edilir.</p>

    <h2>Sarıçam'da Fiyatı Etkileyen Yerel Etkenler</h2>
    <ul>
      <li><strong>Dubleks ve yüksek duvarlar:</strong> merdiven boşluğu ve galeri katlarda iskele ihtiyacı.</li>
      <li><strong>Oturma çatlakları:</strong> file bantlı onarım ve alçı gerektiren alan.</li>
      <li><strong>Dış cephe yüzeyi:</strong> villa ve müstakil evlerde cephe metrekaresi ve iskele.</li>
      <li><strong>Toplu iş:</strong> birden fazla daire ya da daire + dış cephe birlikte yapıldığında birim fiyat düşer.</li>
    </ul>`,
    faq: [
      ['Sarıçam\'da hangi mahallelere hizmet veriyorsunuz?', 'Orhangazi, Yıldırım Beyazıt, Mehmet Akif Ersoy, Gültepe, Remzi Oğuz Arık, Osmangazi, Çarkıpare, Göztepe, Balcalı, Buruk, İncirlik, Sofulu ve Kürkçüler başta olmak üzere Sarıçam\'ın tüm mahallelerine geliyoruz.'],
      ['Yeni binada çatlaklar çıktı, hemen boyatmalı mıyım?', 'Yeni binalarda ilk bir–iki yıl oturma çatlakları normaldir. Çatlaklar ince ve sabitse file bantla onarılıp boyanabilir. Çatlaklar genişliyorsa önce müteahhide ya da bir inşaat mühendisine gösterilmesini öneririz.'],
      ['Villamın dış cephesi ne sıklıkla boyanmalı?', 'Kullanılan boyanın kalitesine ve cephenin güneş alma durumuna göre değişir; Adana güneşinde kaliteli bir dış cephe boyası genellikle yıllarca dayanır, güneye ve batıya bakan cepheler ise daha erken solabilir. Solma, tebeşirlenme ya da çatlak görüldüğünde yenileme zamanı gelmiştir.'],
      ['Birden fazla kiralık dairem var, toplu fiyat alabilir miyim?', 'Evet. Aynı binada ya da yakın konumdaki daireler birlikte planlandığında ekip ve malzeme verimli kullanılır; bu da birim fiyata yansır.'],
    ],
  },
};

export function districtPage(d) {
  const c = CONTENT[d.slug];
  const g = DESIGN[d.slug];
  const crumbs = [{ name: 'Ana Sayfa', path: '/' }, { name: `${d.name} Boya Badana`, path: d.path }];
  const loc = { yuregir: "Yüreğir'de" }[d.slug] || `${d.name}'da`;
  const others = DISTRICTS.filter((x) => x.slug !== d.slug);
  const body = `
${pageHero({ h1: c.h1, lead: c.lead, waText: `Merhaba, ${d.name} için boya badana fiyatı almak istiyorum.`, crumbs, photo: g.photo, design: g.design, eyebrow: g.eyebrow, jump: [['mahalleler', 'Mahalleler'], ['fiyat', 'Tahmini fiyatlar'], ['kesif', 'Keşif'], ['sss', 'Sorular'], ['teklif', 'Fiyat al']] })}
${photoSections(`
    ${c.sections.replace(/<h2>([^<]*Mahallelerinde)/, '<h2 id="mahalleler">$1')}
    <h2 id="fiyat">${d.name} İçin Tahmini Fiyatlar</h2>
    <p>${loc} ${d.slug === 'yuregir' ? 'de' : 'da'} aynı şeffaf fiyat mantığıyla çalışıyoruz: önce tahmini aralık, keşiften sonra kalem kalem yazılı teklif. Daireniz için <a href="/fiyatlar#hesaplayici">fiyat hesaplayıcıyı</a> kullanabilirsiniz.</p>
    ${priceTable(`${d.name} boya badana tahmini fiyatları`)}
    <h2 id="kesif">${loc} Keşif Nasıl İlerler?</h2>
    <p>WhatsApp'tan konum ve birkaç fotoğraf göndermeniz yeterli. Size uyan saatte gelir, ölçü alır ve duvarları kontrol ederiz; teklif aynı gün ya da ertesi gün yazılı olarak iletilir. Süreçle ilgili ayrıntılar için <a href="/#surec">Keşif → Teklif → Uygulama</a> adımlarına, merak ettikleriniz için <a href="/sss">sık sorulan sorulara</a> bakabilirsiniz. Komşu ilçelerde de çalışıyoruz: ${others.map((o) => `<a href="${o.path}">${o.name}</a>`).join(', ')}.</p>
`, { layout: 'yan', photos: g.photos })}
${faqBlock(c.faq, `${d.name} Boya Badana Hakkında Sorular`)}
${quoteForm({ district: d.name, title: `${d.name} Ücretsiz Keşif / Fiyat Al` })}
${relatedLinks(d.path)}`;
  return {
    path: d.path, file: d.path.slice(1) + '.html',
    title: c.title, desc: c.desc, theme: d.slug, ogPhoto: g.photo, body, crumbs, faq: c.faq,
    schemas: [serviceSchema({ name: `${d.name} Boya Badana, Alçı ve Tadilat`, description: c.desc, path: d.path, area: d.name })],
  };
}
