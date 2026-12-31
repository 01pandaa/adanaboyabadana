import { SITE, FLAT_TYPES, CALC } from '../site.mjs';
import { ctaButtons, tl } from '../layout.mjs';

const ikiArtiBir = FLAT_TYPES.find((f) => f.id === '2+1');
const esyaliFark = Math.round((CALC.esyali - 1) * 100);

export default {
  slug: 'esyali-evde-boya-badana-nasil-yapilir',
  date: '2026-12-31', dateText: '31 Aralık 2026', read: '6 dakikalık okuma',
  title: 'Eşyalı Evde Boya Badana Nasıl Yapılır? Hazırlık Listesi',
  desc: 'Eşyalı evde boya için evi boşaltmak gerekmez. Ustadan önce neleri toplamalı, eşyalar nasıl korunur, odalar hangi sırayla boyanır? Adım adım hazırlık listesi.',
  h1: 'Eşyalı Evde Boya Badana Nasıl Yapılır?',
  lead: 'İçinde yaşadığınız evi boyatmak için taşınmanız gerekmez. İşi kolaylaştıran şey, ustalar gelmeden önce yapılan yarım günlük hazırlık ve odaların doğru sırayla boyanmasıdır.',
  summary: 'Evi boşaltmadan boya yaptırmak için önceden neleri toplamalı, eşyalar nasıl korunur, odalar hangi sırayla boyanır?',
  photo: 'ic-cephe-boya', eyebrow: 'Rehber · Hazırlık',
  job: 'Boya', faqTitle: 'Eşyalı Evde Boya Hakkında Sorular',
  waText: 'Merhaba, eşyalı evim için boya badana fiyatı almak istiyorum.',
  jump: [['kisa-cevap', 'Kısa cevap'], ['liste', 'Hazırlık listesi'], ['koruma', 'Eşyaların korunması'], ['sira', 'Oda sırası'], ['kuruma', 'Kuruma'], ['sure-fiyat', 'Süre ve fiyat'], ['sss', 'Sorular']],
  photos: {
    'Eşyalar Nasıl Korunur?': ['tavan-badana', 'Eşyalar ortaya toplanıp örtülünce duvar ve tavan rahatça boyanır.'],
    'Boya Bittikten Sonra': ['kapi-pervaz-boya', 'Bantlar boya tam sertleşmeden, dikkatle sökülür.'],
  },
  content: `
  <h2 id="kisa-cevap">Kısa Cevap</h2>
  <p><strong>Eşyalı evde boya badana yapılır; evi boşaltmanız gerekmez.</strong> Eşyalar odanın ortasına toplanıp naylonla örtülür, zemin kapatılır, süpürgelik ve pervazlar bantlanır ve iş oda oda ilerler. Böylece evin bir bölümü her zaman kullanılabilir kalır. Sizden beklenen, ustalar gelmeden önce küçük ve kırılacak eşyaları toplamanızdır. Eşyalı evde iş, boş eve göre yaklaşık yarım ile bir gün daha uzun sürer.</p>

  <h2 id="liste">Ustalar Gelmeden Önce: Hazırlık Listesi</h2>
  <p>Aşağıdaki işleri bir gün önceden yaparsanız ekip sabah doğrudan örtme ve tamire başlar; süre kısalır, eşyalarınız da sizin bildiğiniz biçimde toplanmış olur.</p>
  <ol>
    <li><strong>Duvardakileri indirin.</strong> Tablo, ayna, saat ve rafları çıkarın. Aynı yere asacaksanız dübelleri bırakın ve ustaya söyleyin; asmayacaksanız delikler macunla kapatılır.</li>
    <li><strong>Perdeleri ve mümkünse kornişleri sökün.</strong> Tavan ile duvarın birleştiği yer en temiz bu şekilde boyanır.</li>
    <li><strong>Kırılacakları ve küçük eşyaları kutulayın.</strong> Vitrin içi, sehpa ve dolap üstündeki süsler, çerçeveler, bitkiler boyanmayacak bir odaya ya da balkona alınsın.</li>
    <li><strong>Elektronikleri ayırın.</strong> Televizyon, bilgisayar ve modem gibi cihazların fişini çekin; alçı zımparası yapılacaksa ince tozdan korumak için başka odaya taşıyın ya da sıkıca sarın.</li>
    <li><strong>Halıları rulo yapın.</strong> Zemine serilecek örtü düz zeminde daha iyi durur.</li>
    <li><strong>Dolapların önünü ve üstünü boşaltın.</strong> Büyük dolaplar duvardan çekileceği için içindeki ağır ve devrilebilecek eşyaları azaltın.</li>
    <li><strong>Değerli eşyaları ve evrakları kaldırın.</strong> Takı, para ve önemli belgeler kilitli bir yerde dursun.</li>
    <li><strong>Sorunlu yerleri işaretleyin.</strong> Çatlak, leke ve kabaran bölgeleri keşifte ya da ilk sabah gösterin; eşyanın arkasında kalanları unutmayın.</li>
    <li><strong>Evcil hayvan ve çocuklar için plan yapın.</strong> Çalışılan odaya girmemeleri hem onların hem boyanın iyiliğinedir.</li>
  </ol>
  <p>Koltuk, yatak, dolap gibi büyük eşyaları sizin taşımanız gerekmez; oda içinde kaydırılmasını ekip yapar.</p>

  <h2 id="koruma">Eşyalar Nasıl Korunur?</h2>
  <p>Temiz bir işin yarısı boyadan önce biter. Sırasıyla şunlar yapılır:</p>
  <ul>
    <li><strong>Ortaya toplama.</strong> Mobilyalar duvarlardan uzaklaştırılır ve tek parça naylonla üstten örtülüp kenarları bantlanır.</li>
    <li><strong>Zemin örtüsü.</strong> Parke, laminat ve seramik; boya damlasına ve merdiven ayağına karşı baştan sona kapatılır.</li>
    <li><strong>Bantlama.</strong> Süpürgelik, kapı ve pencere pervazı, priz ve anahtar çevresi kâğıt bantla korunur.</li>
    <li><strong>Sabit eşyalar.</strong> Avize, klima iç ünitesi, kombi ve yerinden oynamayan dolaplar naylonla sarılır.</li>
  </ul>
  <p><strong>Güvenlik notu:</strong> Priz ve anahtar kapakları sökülecekse önce o hattın sigortası kapatılır. Açık prize naylon ya da ıslak rulo değdirilmez. Gevşek priz, ısınan anahtar gibi bir sorun varsa boyadan önce bir elektrikçiye gösterin.</p>
  <p>En çok toz, boyadan değil hazırlıktan çıkar. Duvarlarınıza <a href="/hizmetler/alci-siva">saten alçı</a> çekilecek ya da geniş alan zımparalanacaksa oda kapısı kapalı tutulur, mümkünse kapı altı kapatılır ve o odadaki kumaş eşyalar daha sıkı sarılır.</p>

  <h2 id="sira">Odalar Hangi Sırayla Boyanır?</h2>
  <p>Amaç, her akşam yatacak bir oda, kullanılabilir bir mutfak ve banyo bırakmaktır. Bunun için genellikle şöyle ilerlenir:</p>
  <ol>
    <li>Önce az kullanılan odalar: misafir odası, çalışma odası.</li>
    <li>Ardından yatak odaları. Biten odaya eşyalar yerleştirilir, o gece orada yatılır.</li>
    <li>Sonra salon. Salon boyanırken yemek ve oturma için biten odalardan biri kullanılır.</li>
    <li>En sona koridor, antre ve varsa mutfak; çünkü herkesin geçtiği yer burasıdır ve taze boyaya sürtünme riski en yüksektir.</li>
  </ol>
  <p>Her odada sıra aynıdır: önce tamir ve macun, sonra tavan, en son duvarlar. Sıralamayı keşifte evin düzenine ve sizin gününüze göre birlikte belirlemek en doğrusudur; örneğin evden çalışıyorsanız çalışma odası hafta sonuna bırakılabilir.</p>

  <h2 id="kuruma">Boya Kururken Evde Kalınır mı?</h2>
  <p>İç cephede kullanılan su bazlı boyalarda evde kalmaya çoğunlukla engel yoktur. Üretici teknik föylerinde bu tür boyalar için dokunma kuruması yaklaşık 30 dakika, iki kat arasındaki bekleme ürüne göre 4–6 saat, son kuruma 24 saat olarak verilir. Aynı föyler nem yüksek ya da hava soğukken sürelerin uzadığını ve +5°C'nin altında uygulama yapılmaması gerektiğini de belirtir.</p>
  <p>Adana'da kış ayları yağışlı ve nemli geçtiği için bu mevsimde katlar arasını acele etmemek gerekir. Pratikte şunlara dikkat edin:</p>
  <ul>
    <li>Boyanan odayı gün içinde havalandırın; yağmurlu havada pencereyi az aralık bırakmak yeterlidir.</li>
    <li>Eşyaları ilk 24 saat duvara dayamayın; birkaç santim boşluk bırakın.</li>
    <li>Tablo asmak ve duvarı silmek için birkaç gün bekleyin. Silinebilirlik için gereken süre ürüne göre değişir; kovanın etiketindeki bilgiye uyun.</li>
    <li>Kokuya duyarlıysanız, evde bebek, hamile ya da solunum rahatsızlığı olan biri varsa yeni boyanan odada ilk gece yatmayın.</li>
  </ul>
  <p>Kapı, pervaz ya da radyatör için solvent bazlı boya kullanılacaksa koku belirgin olur ve daha uzun havalandırma gerekir; bunu keşifte ayrıca konuşun.</p>

  <h2 id="sure-fiyat">Eşyalı Ev Süreyi ve Fiyatı Nasıl Etkiler?</h2>
  <p>Taşıma, örtme, bantlama ve oda oda çalışma boş eve göre ek emek demektir. Boş ve duvarları sağlam bir 2+1 dairede boya genellikle ${ikiArtiBir.gun} sürer; ev eşyalıysa buna yaklaşık yarım ile bir gün eklenir.</p>
  <p>Fiyatta da durum benzerdir. <a href="/fiyatlar#hesaplayici">Fiyat hesaplayıcımızda</a> “Ev eşyalı” seçeneği tahmini tutarı yaklaşık yüzde ${esyaliFark} artırır. Boş bir 2+1 dairede duvar ve tavan boyası için malzeme ve işçilik dahil tahmini aralığımız <strong>${tl(ikiArtiBir.boya[0])} – ${tl(ikiArtiBir.boya[1])} TL</strong>'dir (${SITE.priceUpdated}); eşyalı evde bu aralık aynı oranda yukarı kayar. Rakamlar tahminidir, eşyanın yoğunluğuna göre değişir ve net tutar keşiften sonra yazılı verilir. Hazırlık listesindeki işleri kendiniz yapmanız, bu farkı küçültmenin en kolay yoludur.</p>

  <h2 id="sonra">Boya Bittikten Sonra</h2>
  <p>İş bitince bantlar sökülür, naylonlar toplanır, zemindeki boya ve alçı tozu süpürülür, büyük eşyalar yerine çekilir. Teslimde duvarlara gün ışığında birlikte bakmak önemlidir; rötuş gereken yer varsa ekip evdeyken düzeltilir. Artan boyayı ağzı sıkıca kapalı biçimde saklayın, ileride çıkacak küçük rötuşlarda işe yarar. Ne kadar boya gerektiğini merak ediyorsanız <a href="/blog/2-1-daireye-kac-kova-boya-gider">2+1 daireye kaç kova boya gider</a> yazımıza, işin adımları için <a href="/hizmetler/boya-badana">boya badana</a> sayfasına bakabilirsiniz.</p>

  <h2 id="kesif">Evinize Göre Plan Çıkaralım</h2>
  <p>Odaların ve eşyaların birkaç fotoğrafını WhatsApp'tan gönderin; hangi odadan başlanacağını, işin kaç gün süreceğini ve tahmini fiyat aralığını söyleyelim. Seyhan, <a href="/adana/cukurova-boya-badana">Çukurova</a>, Yüreğir ve Sarıçam'da keşif ücretsizdir.</p>
  ${ctaButtons('Merhaba, eşyalı evim için boya badana fiyatı almak istiyorum.')}`,
  faq: [
    ['Boya için evi tamamen boşaltmak gerekir mi?', 'Hayır. Eşyalar odanın ortasına toplanıp örtülür ve iş oda oda ilerler. Yalnızca küçük, kırılacak ve değerli eşyaları önceden toplamanız yeterlidir.'],
    ['Eşyalı evde boya kaç gün sürer?', 'Boş eve göre yaklaşık yarım ile bir gün daha uzun sürer. Süreyi eşyanın yoğunluğu, oda sayısı ve alçı ya da tamir gerekip gerekmediği belirler; kesin plan keşifte çıkarılır.'],
    ['Gömme dolap ve mutfak dolaplarının arkası boyanır mı?', 'Sabit dolapların arkası boyanmaz; dolap naylonla korunur ve çevresi bantlanarak görünen duvarlar boyanır. Yerinden oynatılabilen dolaplar duvardan çekilip arkası boyanır.'],
    ['Boyadan sonra eşyalar ne zaman duvara dayanır?', 'Su bazlı iç cephe boyalarında son kuruma üretici föylerinde genellikle 24 saat olarak verilir. Bu süre dolmadan eşyaları duvara yaslamayın; nemli ve soğuk havalarda biraz daha bekleyin.'],
    ['Kışın eşyalı evde boya yapılır mı?', 'Yapılır. İç mekânda sıcaklık +5°C\'nin üzerinde olduğu sürece uygulama yapılabilir. Nemli kış günlerinde kuruma uzadığı için katlar arasında daha uzun beklenir ve oda gün içinde havalandırılır.'],
  ],
};
