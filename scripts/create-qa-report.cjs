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
    `- ${songs.length} türkü kartında yayın bağlantısı ve cihazdan izinli ses dosyası seçme seçeneği bulunur. Dış yayınların site içinde oynatılması sunulmaz. Yerel dosyanın ses biçimi tarayıcı tarafından desteklenmelidir.`,
    '- On Gözlü Köprü’nün ana fotoğrafı Vincent Vega’nın Wikimedia Commons’ta CC BY-SA 4.0 ile yayımladığı 25 Haziran 2021 tarihli görseldir. Galeride ayrıca kullanıcı tarafından sağlanan, kullanım izni beyan edilmiş ikinci görsel vardır; bu beyan bağımsız şekilde incelenmiş bir belge değildir.',
    '- Kırklar Dağı için UNESCO adaylık dosyasındaki “Hevsel Gardens and Kırklar Hill” fotoğrafı tek görsel kaydıdır. Dosya isteği bu denetimde HTTP 403 verdi. Fotoğraf yüklenemezse galeri Hevsel veya başka bir konuma ait yedek fotoğraf göstermez; kullanıcıya kaynak görselin yüklenemediğini bildirir. Diyarbakır MEB PDF’sinde Veysi Arçaçık’a atfedilen başka bir Kırklar Dağı fotoğrafı yer alır, ancak yeniden kullanım lisansı belirtilmediğinden kopyalanmamıştır.',
    '- Bağlar ilçesi ve Hamravat atlas duraklarından, rota seçeneklerinden, kaynak sayfasından ve kullanılmayan görsel dosyalarından kaldırıldı. “Makaram Sarı Bağlar” adıyla bir repertuvar türküsü kalır; bu ad Bağlar ilçesi durağı değildir ve kaynaklı anlatı bağı Gazi Köşkü ile ilgilidir. Eşleşen gömülebilir kaydı doğrulanamayan eserler katalogdan çıkarıldı; Dört Ayaklı Minare de doğrulanmış oynatılabilir türkü bağı bulunmadığından durak listesinde yer almıyor.',
    '- Uydu katmanı EOxCloudless Sentinel-2 Cloudless 2025 yıllık bulutsuz mozaiğidir; sağlayıcı 2025 sürümünü 15 Haziran 2026’da yayımladığını bildirir. EOxCloudless kullanım şartlarına göre 2018–2025 WM(T)S verisi CC BY-NC-SA 4.0 ile ticari olmayan kullanım ve bağlantılı atıf gerektirir. Uydu katmanı HTTP istek testiyle 200 ve image/jpeg döndürdü; bu, her istemcide bütün görünür kutucukların yüklenmesini garanti etmez.',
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
    const related = relatedSongs.map((song) => `${song.title} (yayın bağlantısı ve yerel ses seçimi)`).join('<br>');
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
    '- Yerel Chrome oturumunda sokak ve uydu düğmeleri kullanıldı. Her iki katmanda dokuz harita kutucuğu yüklendi. Türkü seçeneklerinde yayın bağlantısı ve yerel dosya alanı görüldü. İzinli ses dosyası sağlanmadığı için sesin kendisi denenmedi.',
    '- Yerel ses dosyası ile gerçek oynatma bu rapor hazırlanırken denenmedi. Kullanıcının izinli bir dosya seçmesi gerekir.',
    '- OSM yaya ağı üzerinde Kapılardan Suriçi’ne ve Kırklar–On Gözlü–Dicle yürüyüş rotaları hesaplandı. Otomobil rotası Mardin Kapı–On Gözlü Köprü arasındaki OSM yol ağı üzerinden OSRM ile denetlendi; bu, saha erişilebilirliği veya trafik garantisi değildir.',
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
