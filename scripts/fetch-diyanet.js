// Diyanet'in resmi sitesinden ilçe kimliklerini ve yıllık namaz vakitlerini indirir.
// Yılda bir kez (yılbaşından sonra) çalıştırılır:
//   node scripts/fetch-diyanet.js ids     -> data/diyanet/ids.json
//   node scripts/fetch-diyanet.js times   -> data/diyanet/times/<id>.json  (var olanı atlar; yenilemek için --force)
//                                            ve data/diyanet/hijri.json (her günün hicri tarihi)
const fs = require('fs');
const path = require('path');

const BASE = 'https://namazvakitleri.diyanet.gov.tr';
const OUT = path.join(__dirname, '../data/diyanet');
const DELAY_MS = 1500; // siteyi yormamak için istekler arası bekleme
const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];

// Diyanet'in yazımı bizimkinden farklı olan ilçeler (bizim slug -> Diyanet slug)
const ALIASES = require('./diyanet-aliases.json');

const TR = { 'ç': 'c', 'Ç': 'c', 'ğ': 'g', 'Ğ': 'g', 'ı': 'i', 'I': 'i', 'İ': 'i', 'ö': 'o', 'Ö': 'o', 'ş': 's', 'Ş': 's', 'ü': 'u', 'Ü': 'u', 'â': 'a', 'Â': 'a', 'î': 'i', 'Î': 'i', 'û': 'u', 'Û': 'u' };
const toSlug = (t) => t.split('').map((c) => TR[c] || c).join('').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (prayer-times-yearly-snapshot)' } });
  const text = await res.text();
  if (!res.ok || text.includes('güvenlik kurallarına takılmıştır')) throw new Error(`${res.status} engellendi: ${url}`);
  await sleep(DELAY_MS);
  return text;
}

function readLocations() {
  const content = fs.readFileSync(path.join(__dirname, '../src/data/turkeyLocations.ts'), 'utf-8');
  const locations = {};
  for (const m of content.matchAll(/'([^']+)':\s*\[([^\]]*)\]/g)) {
    locations[m[1]] = (m[2].match(/'([^']+)'/g) || []).map((d) => d.replace(/'/g, ''));
  }
  return locations;
}

async function fetchIds() {
  const locations = readLocations();
  const states = JSON.parse(await get(`${BASE}/tr-TR/home/GetRegList?ChangeType=country&CountryId=2&Culture=tr-TR`)).StateList;
  const ids = {};
  const fallbackToCenter = [];
  const missing = [];

  for (const [city, districts] of Object.entries(locations)) {
    const citySlug = toSlug(city);
    const state = states.find((s) => toSlug(s.SehirAdi) === citySlug);
    if (!state) { missing.push(city); continue; }
    const list = JSON.parse(await get(`${BASE}/tr-TR/home/GetRegList?ChangeType=state&CountryId=2&Culture=tr-TR&StateId=${state.SehirID}`)).StateRegionList;
    // "YENİPAZAR (A)" gibi parantezli ekleri at
    const bySlug = Object.fromEntries(list.map((x) => [toSlug(x.IlceAdi.replace(/\(.*\)/, '')), Number(x.IlceID)]));
    const center = bySlug[citySlug];
    if (!center) { missing.push(`${city} (merkez)`); continue; }

    ids[citySlug] = { id: center, districts: {} };
    for (const district of districts) {
      const slug = toSlug(district);
      const id = district === 'Merkez' ? center : bySlug[ALIASES[`${citySlug}/${slug}`] || slug];
      // Diyanet büyükşehir merkez ilçelerine ayrı vakit vermez; il merkezinin vakti geçerlidir
      if (!id) fallbackToCenter.push(`${city}/${district}`);
      ids[citySlug].districts[slug] = id || center;
    }
    const used = new Set([center, ...Object.values(ids[citySlug].districts)]);
    const unused = list.filter((x) => !used.has(Number(x.IlceID))).map((x) => x.IlceAdi);
    console.log(`${city}: ${districts.length} ilçe${unused.length ? ` | Diyanet'te olup eşleşmeyen: ${unused.join(', ')}` : ''}`);
  }

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'ids.json'), JSON.stringify(ids, null, 1));
  console.log(`\n${Object.keys(ids).length} il yazıldı.`);
  console.log(`İl merkezine bağlanan ilçeler (${fallbackToCenter.length}): ${fallbackToCenter.join(' | ')}`);
  if (missing.length) { console.error(`BULUNAMAYAN: ${missing.join(' | ')}`); process.exit(1); }
}

// "15 Aralık 2026 Salı" satırlarını { '2026-12-15': '06:42 08:15 13:04 15:23 17:43 19:10' } yapar;
// hijri: { '2026-12-15': '6 Recep 1448' }
function parseTimes(html) {
  const days = {};
  const hijri = {};
  // Sayfa "Eylül"ü "Eyl&#252;l" olarak yazıyor
  html = html.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n));
  const rowRe = /<td>(\d{1,2}) (\S+) (\d{4})[^<]*<\/td>\s*<td>([^<]*)<\/td>((?:\s*<td>\d\d:\d\d<\/td>){6})/g;
  for (const m of html.matchAll(rowRe)) {
    const month = MONTHS.indexOf(m[2]) + 1;
    if (!month) continue;
    const date = `${m[3]}-${String(month).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    hijri[date] = m[4].trim();
    days[date] = m[5].match(/\d\d:\d\d/g).join(' ');
  }
  const sorted = (o) => Object.fromEntries(Object.entries(o).sort());
  return { days: sorted(days), hijri: sorted(hijri) };
}

async function fetchTimes(force) {
  const ids = JSON.parse(fs.readFileSync(path.join(OUT, 'ids.json'), 'utf-8'));
  const unique = [...new Set(Object.values(ids).flatMap((c) => [c.id, ...Object.values(c.districts)]))];
  const dir = path.join(OUT, 'times');
  fs.mkdirSync(dir, { recursive: true });

  let done = 0;
  for (const id of unique) {
    const file = path.join(dir, `${id}.json`);
    if (!force && fs.existsSync(file)) continue;
    const { days } = parseTimes(await get(`${BASE}/tr-TR/${id}`));
    const count = Object.keys(days).length;
    // Yıllık tablo eksik gelirse yarım veri yazma
    if (count < 365) throw new Error(`${id}: yalnızca ${count} gün geldi, sayfa yapısı değişmiş olabilir`);
    fs.writeFileSync(file, JSON.stringify(days));
    if (++done % 25 === 0) console.log(`${done} ilçe indirildi...`);
  }
  // Hicri tarih her yerde aynıdır; tek sayfadan alınır
  const { hijri } = parseTimes(await get(`${BASE}/tr-TR/${ids.istanbul.id}`));
  if (Object.keys(hijri).length < 365) throw new Error('Hicri tarihler eksik geldi');
  fs.writeFileSync(path.join(OUT, 'hijri.json'), JSON.stringify(hijri));
  console.log(`Bitti: ${done} yeni dosya, toplam ${unique.length} ilçe.`);
}

const [mode, flag] = process.argv.slice(2);
const run = mode === 'ids' ? fetchIds() : mode === 'times' ? fetchTimes(flag === '--force') : Promise.reject(new Error('Kullanım: fetch-diyanet.js ids | times [--force]'));
run.catch((e) => { console.error(e.message); process.exit(1); });
