const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');
async function main() {
const { places, songs, routes, methodologySources, unlinkedPlaceResearch } = await import(pathToFileURL(path.join(root, 'src/data.ts')).href);
const lines = [];

function add(value = '') {
  lines.push(String(value));
}

function heading(value, level = 1) {
  add(`${'#'.repeat(level)} ${value}`);
  add('');
}

function textBlock(value) {
  add(value || 'Bu başlık için kaynaklı anlatı kaydı bulunmuyor.');
  add('');
}

function sourceList(items, label = 'Kaynaklar') {
  const unique = (items ?? []).filter((item, index, all) => all.findIndex((other) => other.label === item.label && other.url === item.url) === index);
  if (!unique.length) return;
  add(`${label}:`);
  for (const item of unique) add(`- ${item.label}${item.url ? ` — ${item.url}` : ''}`);
  add('');
}

function photosFor(place) {
  const photos = [place.photo, ...(place.photos ?? [])].filter(Boolean);
  if (!photos.length) {
    add('Fotoğraf: Kaynak ve lisans doğrulanmış bir görsel bulunmadı; yer fotoğrafı kullanılmıyor.');
    return;
  }
  add('Görseller (kaynak, tarih ve kullanım künyesi):');
  for (const photo of photos) {
    add(`- ${photo.mediaType === 'shared' ? 'Ortak fotoğraf' : photo.mediaType === 'illustration' ? 'Çizim' : 'Fotoğraf'}: ${photo.alt}`);
    add(`  Üreten: ${photo.author} · Lisans: ${photo.license}`);
    add(`  Çekim tarihi: ${photo.date ?? 'doğrulanamadı'}`);
    add(`  Kaynak kontrol tarihi: ${photo.accessDate}`);
    add(`  Kaynak: ${photo.sourceUrl ?? photo.sourceLabel ?? 'Kaynak künyesi belirtilmedi.'}`);
    add(`  Kullanım koşulu bağlantısı: ${photo.licenseUrl ?? 'Ayrı bir lisans bağlantısı yok; yukarıdaki kullanım beyanı geçerlidir.'}`);
    if (photo.note) add(`  Not: ${photo.note}`);
  }
  add('');
}

add('DİYARBAKIR’IN TÜRKÜ HARİTASI · DİTÜRKAT');
add('Diyarbakır Türküleri Müzik Coğrafyası Atlası');
add('Teslim içeriği · Kaynak önceliği: kullanıcı tarafından sağlanan tez ve raporlar');
add('');
heading('Kapsam ve seçim', 2);
add('Bu metin, sitede yer alan seçili türkü, durak, rota ve kaynak kayıtlarını düz metin olarak verir. Anlatılar kaynaklardaki bilgi ve sözlü rivayetlerin yeniden anlatımıdır; bağımsız belgeyle doğrulanmayan rivayetler tarihî olay gibi sunulmaz. Tam türkü sözleri eklenmemiştir.');
add('');

heading('İçindekiler ve seçki', 2);
add(`Toplam ${songs.length} türkü ve ${places.length} bağlantılı durak.`);
add('Sağlanan tez ve repertuvar dosyalarındaki kayıtlar önceliklidir. Karacadağ ile türkü arasındaki bölgesel ilişki, kaynaklarda doğrulanan bilginin sınırlarıyla açıklanır.');
add('');
add('Türküler:');
songs.forEach((song, index) => add(`${String(index + 1).padStart(2, '0')}. ${song.title}${song.alternateTitle ? ` (${song.alternateTitle})` : ''}`));
add('');
add('Tarihî duraklar:');
places.forEach((place, index) => add(`${String(index + 1).padStart(2, '0')}. ${place.name}`));
add('');

heading('Türkü kayıtları', 2);
songs.forEach((song, index) => {
  heading(`${String(index + 1).padStart(2, '0')}. ${song.title}`, 3);
  if (song.alternateTitle) add(`Varyant / diğer ad: ${song.alternateTitle}`);
  add(`Yöre ve repertuvar: ${song.repertory}`);
  add(`Seslendiren: ${song.performer}`);
  add(`Kayıt künyesi: ${song.recording}`);
  if (song.compositionCredit) add(`Beste / söz bilgisi: ${song.compositionCredit}`);
  add(`Yayın bağlantısı: ${song.audioUrl}`);
  add(song.audioId
    ? 'Resmî YouTube kaydı site içindeki görünür yerleşik oynatıcıda sunulur.'
    : song.audioAvailable === false
      ? 'Kontrol edilen kaynaklarda yayımlanmış kayıt bulunamadı; repertuvar kaynağına ve YouTube aramasına bağlantı sunulur.'
      : 'Yayıncı kataloğu ve YouTube arama bağlantısı sunulur; gömülebilen resmî kayıt doğrulanmadı.');
  add('');

  add(`${song.storyHeading}:`);
  textBlock(song.story);
  if (song.storySources?.length) {
    add('Ana anlatı kaynakları:');
    song.storySources.forEach((source) => add(`- ${source.label}${source.url ? ` · ${source.url}` : ''}`));
    add('');
  }
  for (const variant of song.storyVariants ?? []) {
    add(`${variant.heading}:`);
    textBlock(variant.body);
    add(`Kaynak / güven notu: ${variant.certainty}`);
    for (const source of variant.sources ?? []) add(`Anlatı kaynağı: ${source.label}${source.url ? ` · ${source.url}` : ''}`);
    add('');
  }

  add('Türkü–mekân bağlantıları:');
  if (!song.placeLinks.length) add('- Kaynaklarda belirli bir tarihî durakla doğrulanmış bağ bulunmuyor.');
  for (const link of song.placeLinks) {
    const place = places.find((item) => item.id === link.placeId);
    add(`- ${place?.name ?? link.placeId} · ${link.status} · güven ${link.confidence}`);
    add(`  Kanıt: ${link.evidence}`);
  }
  add('');

  for (const link of song.placeLinks) {
    const place = places.find((item) => item.id === link.placeId);
    if (!place) continue;
    heading(`${place.name} — tarihî durak hikâyesi`, 4);
    add(`Konum: ${place.coordinates[0]}, ${place.coordinates[1]} · ${place.coordinateNote}`);
    add(`Koordinat kaynağı: ${place.coordinateSource.label}${place.coordinateSource.url ? ` — ${place.coordinateSource.url}` : ''}`);
    add(`Türkü bağlantı durumu: ${link.status} · güven ${link.confidence}`);
    add(`Bağlantı kanıtı: ${link.evidence}`);
    add('');
    add(`${place.story.heading}:`);
    textBlock(place.story.body);
    if (place.folkStory) {
      add(`Halk rivayeti — ${place.folkStory.heading}:`);
      textBlock(place.folkStory.body);
      sourceList(place.folkStory.sources, 'Rivayet kaynakları');
    } else {
      add('Halk rivayeti: Bu durak için kaynaklandırılmış ayrı bir anlatı kaydı eklenmemiş; doğrulanmamış anlatı tarihî olay gibi sunulmaz.');
      add('');
    }
    photosFor(place);
    sourceList(place.story.sources, 'Tarihî anlatı kaynakları');
  }
  sourceList(song.sources, 'Türkü, repertuvar ve icra kaynakları');
});

if (unlinkedPlaceResearch.length) {
  heading('Araştırma kaydı · henüz ziyaretçi kataloğunda olmayan rivayetler', 2);
  for (const place of unlinkedPlaceResearch) {
    heading(`${place.name} — kaynaklı araştırma notu`, 3);
    add(`Tarihî anlatı · ${place.story.heading}:`);
    textBlock(place.story.body);
    add(`Halk rivayeti — ${place.folkStory.heading}:`);
    textBlock(place.folkStory.body);
    sourceList(place.folkStory.sources, 'Rivayet kaynakları');
    sourceList(place.story.sources, 'Tarihî anlatı kaynakları');
  }
}

heading('Hazır kültür rotaları', 2);
for (const route of routes) {
  heading(route.title, 3);
  add(route.description);
  add(`Duraklar: ${route.stops.map((id) => places.find((place) => place.id === id)?.shortName ?? id).join(' → ')}`);
  add(`Süre notu: ${route.durationHint}`);
  add(`Ulaşım türü: ${route.recommendedMode === 'driving' ? 'otomobil' : 'yürüyüş'}; süre yaklaşık tahmindir ve canlı trafik verisi içermez.`);
  add('');
}

heading('Yöntem, telif ve genel kaynaklar', 2);
add('Türkü ve mekân bağları; repertuvar künyesi, türkü başlığı/sözleri ve sağlanan tezlerdeki içerik çözümlemesi dikkate alınarak kurulur. Bağ kanıt düzeyi ayrıca yazılır. Benzer sözcükler tek başına kesin olay yeri kanıtı sayılmaz.');
add('Tarihî yapı bilgileri kurumsal kültür mirası kaynaklarıyla, sözlü rivayetler ise onları aktaran kaynaklarla belirtilir. Kaynak göstermek tek başına bir görsel veya ses kaydını yeniden yayımlama izni vermez. Resmî YouTube kayıtları görünür YouTube oynatıcısında açılır. Gömülebilir resmî kayıt veya izinli public/audio dosyası yoksa “Kayıt yakında” gösterilir.');
add('Harita verisi OpenStreetMap katkıcılarından alınır ve ODbL koşullarıyla atıf yapılır.');
add('');
sourceList(methodologySources, 'Yöntem ve genel bibliyografya');
add('Bu döküm sitenin seçili içerik ve kaynak kayıtlarının metin kopyasıdır.');

const destination = process.argv[2]
  ? path.resolve(process.argv[2])
  : path.join(root, 'Diyarbakirin-Turku-Haritasi-Teslim-Icerigi.txt');
fs.writeFileSync(destination, `${lines.join('\r\n')}\r\n`, 'utf8');
process.stdout.write(`Yazıldı: ${destination}\nTürkü: ${songs.length} · Durak: ${places.length} · Karakter: ${lines.join('\n').length}\n`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
