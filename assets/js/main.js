/* Adana Boya Badana — form, hesaplayıcı ve önce/sonra sürgüsü (bağımlılıksız, ~2 KB) */
(function () {
  'use strict';
  var waEl = document.querySelector('.sticky-cta a[href^="https://wa.me"]');
  var WA = (waEl ? waEl.href.split('?')[0] : 'https://wa.me/905451944026') + '?text=';
  var fmt = function (n) { return (Math.round(n / 500) * 500).toLocaleString('tr-TR'); };

  // Yıl
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Teklif formu → hazır WhatsApp mesajı
  document.querySelectorAll('form[data-quote]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (k) { return form.querySelector('[data-f="' + k + '"]').value.trim(); };
      var msg = 'Merhaba, ücretsiz keşif ve fiyat almak istiyorum.\n' +
        '• Daire tipi: ' + v('daire') + '\n' +
        '• İlçe: ' + v('ilce') + '\n' +
        '• İş türü: ' + v('is') + '\n' +
        '• Telefon: ' + v('tel');
      if (window.gtag) window.gtag('event', 'generate_lead', { method: 'whatsapp_form' });
      window.open(WA + encodeURIComponent(msg), '_blank', 'noopener');
    });
  });

  // Fiyat hesaplayıcı
  var calc = document.querySelector('form[data-calc]');
  if (calc) {
    var K = JSON.parse(calc.dataset.k), flats = JSON.parse(calc.dataset.flats);
    var out = document.querySelector('[data-calc-out]'), note = document.querySelector('[data-calc-note]'), wa = document.querySelector('[data-calc-wa]');
    var names = { boya: 'boya', badana: 'ekonomik badana', alci: 'saten alçı + boya' };
    var update = function () {
      var d = calc.daire.value, is = calc.is.value;
      var f = flats.filter(function (x) { return x.id === d; })[0];
      var lo = f.boya[0], hi = f.boya[1];
      if (is === 'badana') { lo *= K.badana; hi *= K.badana; }
      if (is === 'alci') { lo += f.alci[0]; hi += f.alci[1]; }
      var m = 1, tags = [];
      if (!calc.tavan.checked) { m *= K.tavansiz; tags.push('tavan hariç'); }
      if (calc.esyali.checked) { m *= K.esyali; tags.push('eşyalı'); }
      if (calc.renk.checked) { m *= K.renkDegisimi; tags.push('renk değişimi'); }
      if (calc.iscilik.checked) { m *= K.sadeceIscilik; tags.push('sadece işçilik'); }
      var text = fmt(lo * m) + ' – ' + fmt(hi * m) + ' TL';
      out.textContent = text;
      note.textContent = d + ' daire · ' + names[is] + (tags.length ? ' · ' + tags.join(', ') : '') + ' · yaklaşık ' + f.gun + (is === 'alci' ? ' + alçı kuruması için 1–2 gün' : '');
      wa.href = WA + encodeURIComponent('Merhaba, sitedeki hesaplayıcıda ' + d + ' daire, ' + names[is] + (tags.length ? ' (' + tags.join(', ') + ')' : '') + ' için tahmini ' + text + ' çıktı. Ücretsiz keşif istiyorum.');
    };
    calc.addEventListener('change', update);
    calc.addEventListener('submit', function (e) { e.preventDefault(); });
    update();
  }

  // Önce / sonra sürgüsü
  document.querySelectorAll('.ba input[type=range]').forEach(function (r) {
    r.addEventListener('input', function () { r.parentNode.style.setProperty('--p', r.value + '%'); });
  });

  // Arama / WhatsApp tıklama ölçümü (GA4 varsa)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"],a[href^="https://wa.me"]');
    if (a && window.gtag) window.gtag('event', a.href.indexOf('tel:') === 0 ? 'click_call' : 'click_whatsapp', { page: location.pathname });
  });
})();
