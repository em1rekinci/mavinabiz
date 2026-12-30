// Düzenlenecek ayarlar: telefon ve hizmetler
const WHATSAPP = '905318832754';
const GUN_SAYISI = 14;
const SAATLER = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]; // randevu verilen saatler
const ILCELER = {
  'Ankara': 'Akyurt,Altındağ,Ayaş,Balâ,Beypazarı,Çamlıdere,Çankaya,Çubuk,Elmadağ,Etimesgut,Evren,Gölbaşı,Güdül,Haymana,Kahramankazan,Kalecik,Keçiören,Kızılcahamam,Mamak,Nallıhan,Polatlı,Pursaklar,Sincan,Şereflikoçhisar,Yenimahalle'.split(','),
  'İstanbul': 'Adalar,Arnavutköy,Ataşehir,Avcılar,Bağcılar,Bahçelievler,Bakırköy,Başakşehir,Bayrampaşa,Beşiktaş,Beykoz,Beylikdüzü,Beyoğlu,Büyükçekmece,Çatalca,Çekmeköy,Esenler,Esenyurt,Eyüpsultan,Fatih,Gaziosmanpaşa,Güngören,Kadıköy,Kağıthane,Kartal,Küçükçekmece,Maltepe,Pendik,Sancaktepe,Sarıyer,Silivri,Sultanbeyli,Sultangazi,Şile,Şişli,Tuzla,Ümraniye,Üsküdar,Zeytinburnu'.split(','),
};
const HIZMETLER = [
  { ad: 'Pansuman ve yara bakımı', foto: 'https://images.unsplash.com/photo-1559123633-d373e3384f08?auto=format&fit=crop&w=600&h=375&q=75', aciklama: 'Yarayı değerlendirir, pansumanı yapar, iyileşmeyi düzenli takip ederiz.', istem: true },
  { ad: 'Serum ve vitamin desteği', foto: 'https://images.unsplash.com/photo-1585960691786-a593e76d3847?auto=format&fit=crop&w=600&h=375&q=75', aciklama: 'Hekim önerisi doğrultusunda uygulanır.', istem: true },
  { ad: 'Tansiyon ve nabız takibi', foto: 'https://images.unsplash.com/photo-1615486511484-92e172cc4fe0?auto=format&fit=crop&w=600&h=375&q=75', aciklama: 'Ölçer, sonuçları kayda geçiririz.' },
  { ad: 'Dikiş (sütür) alımı', foto: 'https://images.pexels.com/photos/5721556/pexels-photo-5721556.jpeg?auto=compress&cs=tinysrgb&w=600&h=375&fit=crop', istem: true, aciklama: 'Dikişleri alır, sonrası için bakım bilgisi veririz.' },
  { ad: 'Sonda takılması ve çıkarılması', foto: 'https://images.pexels.com/photos/35569035/pexels-photo-35569035.jpeg?auto=compress&cs=tinysrgb&w=600&h=375&fit=crop', istem: true, aciklama: 'Kontrollü uygulama ve sonrasında takip.' },
  { ad: 'Ameliyat sonrası bakım', foto: 'https://images.pexels.com/photos/18459702/pexels-photo-18459702.jpeg?auto=compress&cs=tinysrgb&w=600&h=375&fit=crop', istem: true, aciklama: 'Taburcu olduktan sonra evde bakım desteği.' },
  { ad: 'Tedavi desteği', foto: 'https://images.pexels.com/photos/6625631/pexels-photo-6625631.jpeg?auto=compress&cs=tinysrgb&w=600&h=375&fit=crop', istem: true, aciklama: 'Hekiminizin istediği tedavinin evde uygulanması.' },
  { ad: 'Hacamat hakkında bilgi', foto: 'https://images.pexels.com/photos/8312821/pexels-photo-8312821.jpeg?auto=compress&cs=tinysrgb&w=600&h=375&fit=crop', aciklama: 'Uygunluk ve koşullar için bize danışın.' },
  { ad: 'Kupa masajı hakkında bilgi', foto: 'https://images.pexels.com/photos/8312862/pexels-photo-8312862.jpeg?auto=compress&cs=tinysrgb&w=600&h=375&fit=crop', aciklama: 'Kimler için uygun olduğunu sorun.' },
];
const $ = (s, k = document) => k.querySelector(s);
const $$ = (s, k = document) => [...k.querySelectorAll(s)];
const form = $('#form'), panel = $('#panel');

$('#kartlar').innerHTML = HIZMETLER.map(h => `
  <li><button type="button" data-randevu data-hizmet="${h.ad}">
    <img src="${h.foto}" alt="" loading="lazy" width="600" height="375">
    <b>${h.ad}</b><span>${h.aciklama}</span><u>Randevu al</u></button></li>`).join('');

$('#secenekler').innerHTML = HIZMETLER.map(h =>
  `<label><input type="radio" name="hizmet" value="${h.ad}"><span>${h.ad}</span></label>`).join('');

const bicim = o => new Intl.DateTimeFormat('tr-TR', o);
const bugun = new Date();
$('#gunler').innerHTML = Array.from({ length: GUN_SAYISI }, (_, i) => {
  const t = new Date(bugun.getFullYear(), bugun.getMonth(), bugun.getDate() + i);
  const tam = bicim({ day: 'numeric', month: 'long', weekday: 'long' }).format(t);
  const ust = i === 0 ? 'Bugün' : i === 1 ? 'Yarın' : bicim({ weekday: 'short' }).format(t);
  return `<label><input type="radio" name="gun" value="${tam}" aria-label="${tam}"><span>${ust}<b>${t.getDate()}</b>${bicim({ month: 'short' }).format(t)}</span></label>`;
}).join('');

$('#saatler').innerHTML = SAATLER.map(s => {
  const t = `${String(s).padStart(2, '0')}:00`;
  return `<label><input type="radio" name="saat" value="${t}"><span>${t}</span></label>`;
}).join('');

// Bugün seçiliyse geçmiş saatler kapanır; saat kalmadıysa bugün de kapanır
function saatleriAyarla() {
  const bugunSecimi = $('[name="gun"]'), simdi = new Date().getHours();
  bugunSecimi.disabled = simdi >= SAATLER.at(-1);
  if (bugunSecimi.disabled) bugunSecimi.checked = false;
  $$('[name="saat"]').forEach(r => {
    r.disabled = bugunSecimi.checked && parseInt(r.value, 10) <= simdi;
    if (r.disabled) r.checked = false;
  });
}

function ilceleriDoldur() {
  const sehir = $('[name="sehir"]:checked')?.value, liste = $('#ilce');
  if (liste.dataset.sehir === (sehir || '')) return;
  liste.dataset.sehir = sehir || '';
  liste.replaceChildren(new Option(sehir ? 'İlçe seçin' : 'Önce şehir seçin', ''), ...(ILCELER[sehir] || []).map(i => new Option(i)));
  liste.disabled = !sehir;
}

const BASLIK = ['Hangi hizmet için?', 'Nereye, ne zaman gelelim?', 'Son olarak sizi tanıyalım'];
const ZORUNLU = [['hizmet'], ['sehir', 'ilce', 'gun', 'saat'], ['ad']];
let adim = 1;

const oku = () => Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
const istemGerekli = v => !!HIZMETLER.find(h => h.ad === v.hizmet)?.istem;

function hata(alan, goster) {
  $(`#hata-${alan}`).hidden = !goster;
  $$(`[name="${alan}"]`, form).forEach(e => goster ? e.setAttribute('aria-invalid', 'true') : e.removeAttribute('aria-invalid'));
}

function satirlar(v) {
  return [
    ['Hizmet', v.hizmet],
    ['Yer', `${v.ilce}, ${v.sehir}`],
    ['Gün', `${v.gun}, saat ${v.saat}`],
    ['Hekim istemi', istemGerekli(v) ? v.istem : ''],
    ['Ad', v.ad],
    ['Not', v.not],
  ].filter(s => s[1]);
}

function goster(n) {
  adim = n;
  ilceleriDoldur();
  saatleriAyarla();
  $('#yedek').hidden = true;
  const v = oku();
  $$('.step').forEach(s => { s.hidden = Number(s.dataset.adim) !== n; });
  $('#adim-no').textContent = `Adım ${n} / 3`;
  $('#adim-baslik').textContent = BASLIK[n - 1];
  $('.progress i').style.width = `${n / 3 * 100}%`;
  $('#geri').hidden = n === 1;
  $('#ileri').textContent = n === 3 ? 'WhatsApp’ta aç' : 'Devam et';
  $('#istem-alani').hidden = !istemGerekli(v);
  if (n === 3) {
    $('#ozet').replaceChildren(...satirlar(v).slice(0, 3).flatMap(([a, b]) => {
      const dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = a; dd.textContent = b;
      return [dt, dd];
    }));
  }
  $('.panel-body').scrollTop = 0;
  $('#adim-baslik').focus();
}

// Sayfadaki her randevu düğmesi paneli açar; hizmet veya şehir belliyse seçili gelir
$$('[data-randevu]').forEach(b => b.addEventListener('click', e => {
  e.preventDefault();
  const { hizmet, sehir } = b.dataset;
  for (const [ad, deger] of [['hizmet', hizmet], ['sehir', sehir]]) {
    if (!deger) continue;
    $$(`[name="${ad}"]`, form).find(r => r.value === deger).checked = true;
    hata(ad, false);
  }
  panel.showModal();
  goster(hizmet ? 2 : 1);
}));

$('#kapat').addEventListener('click', () => panel.close());
panel.addEventListener('click', e => { if (e.target === panel) panel.close(); });
$('#geri').addEventListener('click', () => goster(adim - 1));
form.addEventListener('input', e => { ilceleriDoldur(); saatleriAyarla(); $('#yedek').hidden = true; if (e.target.value.trim() && $(`#hata-${e.target.name}`)) hata(e.target.name, false); });

form.addEventListener('submit', e => {
  e.preventDefault();
  saatleriAyarla();
  const v = oku();
  const eksik = ZORUNLU[adim - 1].filter(a => { hata(a, !v[a]); return !v[a]; });
  if (eksik.length) return $(`[name="${eksik[0]}"]`, form).focus();
  if (adim < 3) return goster(adim + 1);
  const metin = ['Merhaba, evde sağlık hizmeti için randevu almak istiyorum.', '', ...satirlar(v).map(s => `${s[0]}: ${s[1]}`)].join('\n');
  const adres = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(metin)}`;
  $('#wa-link').href = adres;
  $('#yedek').hidden = false;
  window.open(adres, '_blank', 'noopener');
});

// Mobil alt çubuk, açılıştaki düğmeler ekrandan çıkınca görünür
new IntersectionObserver(([g]) => $('.dock').classList.toggle('on', !g.isIntersecting)).observe($('.hero .actions'));

// Mobil menü bağlantıya dokununca kapanır
$$('.menu a').forEach(a => a.addEventListener('click', () => { $('.menu').open = false; }));
