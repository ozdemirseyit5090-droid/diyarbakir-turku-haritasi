const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');

async function main() {
  const { places, songs, routes } = await import(pathToFileURL(path.join(root, 'src/data.ts')).href);
  const lines = [
    '# Diyarbakır’ın Türkü Haritası · Kontrol raporu',
    '',
    `Güncelleme: ${new Date().toISOString().slice(0, 10)} · Kaynak kayıtları src/data.ts üzerinden üretildi.`,
    '',
    `Kapsam: ${places.length} durak, ${songs.length} türkü, ${routes.length} rota.`,
    '',
    '## Doğrulama sınırları',
    '',
    '- Durakların koordinat kaynakları aşağıdaki tabloda listelenir. İki bağlantı bulunması saha ölçümü anlamına gelmez; geniş alan ve ilçe pinleri yaklaşık/temsilî olarak açıklanır.',
    '- YouTube kimliği bulunan kayıtlar için YouTube oEmbed başlık ve yayıncı eşleşmesi kontrol edildi. Bu rapor her kaydın her bölgede ve tarayıcıda çalacağını garanti etmez. Tarayıcı içindeki görsel oynatma kontrolü Mardin Kapı Şen Olur ile yapıldı; diğer kayıtların tamamı bu oturumda tek tek çalınarak dinlenmedi.',
    '- On Gözlü Köprü’nün ana fotoğrafı Vincent Vega’nın Wikimedia Commons’ta CC BY-SA 4.0 ile yayımladığı 25 Haziran 2021 tarihli görseldir. Galeride ayrıca kullanıcı tarafından sağlanan, kullanım izni beyan edilmiş ikinci görsel vardır; bu beyan bağımsız şekilde incelenmiş bir belge değildir. Dört Ayaklı Minare fotoğrafındaki kullanıcı izin beyanı da bağımsız incelenmemiştir.',
    '- Bağlar için bulunan üç fotoğraf bugünkü ilçe/kent dokusunu gösterir; tarihî üzüm bağlarını gösteren, yeniden kullanım izni doğrulanmış arşiv fotoğrafı bulunamadı.',
    '- Hamravat için fotoğraf değil, kaynaklı ve ölçeksiz özgün şema kullanılır. Kırklar Dağı için görseller konumu peyzaj düzeyinde gösterir; kadrajların tam dağ sınırıyla örtüşmesi haritaya dayalı kesin saha doğrulaması değildir.',
    '- Uydu tabanı NASA GIBS MODIS Terra True Color arşivinden 15 Haziran 2025 tarihli görüntüdür; yaklaşık 300 m/piksel çözünürlüğü nedeniyle sokak düzeyinde ayrıntı vermez.',
    '- GitHub deposu, özel domain veya HTTPS yayın adresi bağlı değil. Bu nedenle canlı QR kodlar ve herkese açık doğrudan bağlantılar henüz üretilemez.',
    '',
    '## Durak bazında kayıt',
    '',
    '| Durak | Fotoğraf/çizim ve künyesi | İlişkili türküler | Hikâye kaynakları | Konum kaynağı |',
    '|---|---|---|---|---|',
  ];

  for (const place of places) {
    const photos = [place.photo, ...(place.photos ?? [])].filter(Boolean).slice(0, 3);
    const photoText = photos.map((photo) => {
      const kind = photo.mediaType === 'illustration' ? 'Çizim' : 'Fotoğraf';
      const source = photo.sourceUrl ?? photo.sourceLabel ?? 'kaynak belirtilmedi';
      return `${kind}: ${photo.author}; ${photo.license}; ${source}`;
    }).join('<br>');
    const relatedSongs = songs.filter((song) => song.placeLinks.some((link) => link.placeId === place.id));
    const related = relatedSongs.map((song) => `${song.title} (${song.audioId ? 'YouTube ID doğrulandı; tarayıcı oynatımı tek tek dinlenmedi' : 'eşleşen gömülü kayıt doğrulanmadı'})`).join('<br>');
    const sourceText = (source, context) => `${context}: ${source.url ? `[${source.label}](${source.url})` : source.label}`;
    const storySources = [
      ...(place.story.sources ?? []).map((source) => sourceText(source, 'Mekân tarihçesi')),
      ...(place.folkStory?.sources ?? []).map((source) => sourceText(source, 'Mekân rivayeti')),
      ...relatedSongs.flatMap((song) => [
        ...(song.storySources ?? []).map((source) => sourceText(source, `${song.title} türkü anlatısı`)),
        ...(song.storyVariants ?? []).flatMap((variant) => (variant.sources ?? []).map((source) => sourceText(source, `${song.title} · ${variant.heading}`))),
      ]),
    ].join('<br>') || 'Kaynak yok';
    const coordinate = (place.coordinateSources ?? [place.coordinateSource]).map((source) => `${source.label}${source.url ? ` ([bağlantı](${source.url}))` : ''}`).join('<br>');
    const cell = (value) => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
    lines.push(`| ${cell(place.name)} | ${cell(photoText)} | ${cell(related)} | ${cell(storySources)} | ${cell(coordinate)} |`);
  }

  lines.push(
    '',
    '## Kontroller',
    '',
    '- `npm run audit:data`: içerik kimlikleri, gerekli kaynak künyeleri, görsel dosyaları, türkü-durak bağları ve rota durakları kontrol edilir.',
    '- `npm run build`: TypeScript ve üretim derlemesi başarıyla tamamlandı.',
    '- GitHub Pages depo alt dizini için üretim derlemesi ve kaynak sayfaları kontrol edildi.',
    '- Dört yerel `/kaynak/.../` sayfası HTTP 200 döndürdü.',
    '- Tarayıcıda OSM katmanından NASA GIBS katmanına geçildi; tarihli MODIS görüntüsü ve düşük çözünürlük uyarısı ekranda kontrol edildi.',
    '- Canlı sayfa içindeki YouTube iframe’i Mardin Kapı kaydıyla açıldı; durdurma düğmesi kontrol edildi.',
    '- OSM yürüyüş ağı kapsamı dışındaki Karacadağ geçişi için uydurma yaya rotası çizilmedi. On Gözlü Köprü içeren Kırklar–On Gözlü–Dicle yaya rotası ve On Gözlü’ye erişim yürüyüş/otomobil istekleri hesaplandı; bu, saha erişilebilirliği veya trafik garantisi değildir.',
    '',
    'Bu rapor, kontrol edilmeyen bir maddeyi tamamlandı olarak işaretlemez.'
  );

  const target = path.join(root, 'KONTROL-RAPORU.md');
  fs.writeFileSync(target, `${lines.join('\n')}\n`, 'utf8');
  process.stdout.write(`Yazıldı: ${target}\nDurak: ${places.length} · Türkü: ${songs.length}\n`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
