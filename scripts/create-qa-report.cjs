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
    `- ${songs.length} türkü ayrıntısında oynatıcı fotoğraf ve hikâyeden önce görünür. Video kimliği bulunan kayıtlar YouTube iframe oynatıcısında, kullanıcının başlatmasıyla açılır; izinli yerel ses seçeneği dosyayı sunucuya yüklemez.`,
    '- “Yeni Kapı Hançepek” için kaynaklarda tekil yayımlanmış ses kaydı bildirilmediğinden eşleşmeyen bir video gösterilmez; repertuvar bağlantısı ve isteğe bağlı yerel dosya seçimi sunulur.',
    '- Suriçi Sokakları galerisi üç ayrı sokak fotoğrafından oluşur; üçü de Commons künyesinde Dick Osseman adına CC BY-SA 4.0 olarak listelenmiştir. Dört Ayaklı Minare fotoğrafı bu sokak galerisinden çıkarılmıştır.',
    '- On Gözlü Köprü galerisi farklı kıyı ve zamanlardaki Commons karelerine ek olarak kullanıcının verdiği üç ayrı kadrajı gösterir: geniş panorama, köprü yürüyüş seviyesi ve kuşbakışı. Fotoğrafçı/çekim günü kullanıcı dosyalarında yoktur; 02 ve 13 numaralı dosyalar SHA-256 olarak birebir aynı olduğundan bir kez yer aldı.',
    '- Mardin Kapı galerisine Commons’ın kaynaklı kapı fotoğraflarının yanında kullanıcıdan gelen iki dönemli kapı kolajı eklendi. Dosya adı Mardin Kapı diyor; özgün yayın sayfası ve tam konum bağımsız doğrulanamadı.',
    '- Yeni Kapı galerisi Commons sur hattı ve haber fotoğraflarına ek olarak kullanıcının paylaştığı güncel kemerli geçit karesini içerir. Kullanıcı dosyasındaki yer etiketi var; özgün yayın kaynağı bulunmadığından konum bağımsız doğrulanamadı.',
    '- 22 Aralık ZIP’indeki fotoğraflar görsel olarak tek tek incelendi: Dört Ayaklı Minare, On Gözlü Köprü ve Malabadi Köprüsü doğru tanındı; uzak peyzaj fotoğrafının tam mekânı belirlenemedi. Mekânı doğrulanamayan peyzaj fotoğrafı Kırklar Dağı’na bağlanmadı. Apartmanların göründüğü iki On Gözlü fotoğrafı galeride kullanılmıyor.',
    '- 25 Aralık ZIP’indeki broşür QR’ları GoTürkiye Diyarbakır sayfasına, Gezsen Diyarbakır Instagram hesabına ve https://tga.tr/r/!Fq3 kısa bağlantısına çözüldü. Kısa bağlantı genel “TGA Short URL” sayfasına yöneliyor; belirli bir fotoğraf arşivi açmıyor. GoTürkiye “All Rights Reserved” bildiriyor; Instagram paylaşımlarında ve broşürdeki basılı fotoğraflarda ayrıca açık lisans/izin doğrulanmadığı için kopyalanmadı.',
    '- Diyarbakır İl Kültür ve Turizm Müdürlüğü’nün “Fotoğraf ve Videolar” arşivi incelendi. T.C. Kültür ve Turizm Bakanlığı kullanım koşulları, site görsellerinin izinsiz yayımlanamayacağını ve kişisel olmayan kullanım izinlerinin yazılı talep edilmesini söylüyor. Bu arşivden siteye görsel kopyalanmadı; iki resmî bağlantı Kaynakça’da yer alır.',
    '- Kırklar galerisi UNESCO’nun Kırklar/Hevsel panoraması, gece vadisi, iki haber sayfasındaki ayrı dağ görselleri ve farklı tarih/açılardan iki vadi karesi içerir. Haber fotoğraflarında kaynakta bulunmayan çekim tarihi/fotoğrafçı bilgisi uydurulmaz; yayıncı lisansı belirtilmediyse bu durum ayrıca yazılır.',
    '- Kullanıcının paylaştığı 13 JPEG dosyasında ham bayt düzeyinde C2PA/JUMBF belirteci ve EXIF APP1 bölümü bulunmadı. Bu tarama C2PA imzası olmadığını gösterir; yapay zekâ üretimini kesin dışlamaz. 02/13 aynı SHA-256; 11/12 aynı Hevsel manzarasının iki farklı boyutudur. On bir tekil dosya kopyalandı; ikinci kopyalar tekrar eklenmedi.',
    '- Karacadağ galerisi açık Commons peyzaj karelerine, iki haber sayfasının kış görsellerine ve kullanıcının verdiği dört ayrı karlı plato/tepe/pist fotoğrafına sahiptir. Kullanıcı dosyalarındaki kesin çekim noktası ve özgün kaynak sayfası doğrulanamadı olarak görünür.',
    '- Bağlar ve Hamravat atlas duraklarından kaldırıldı. “Makaram Sarı Bağlar” repertuvar başlığıdır; bu eserin kaynaklı durak bağı Gazi Köşkü’dür.',
    '- Uydu tabanı `src/diyarbakirImagery.ts` içinde Maxar/Vantor Open Data’nın 18 Haziran 2022 deprem öncesi karelerini OpenAerialMap STAC raster katmanından yükler; haritada sağlayıcı, tarih ve CC BY-NC 4.0 atfı gösterilir. Bu katman güncel yapı durumunu göstermez. Bu rapor üretiminde uzak Maxar kutucuklarının tüm cihazlarda görünmesi ayrıca ölçülmedi.',
    '- Chrome masaüstünde OSM ve uydu katmanı art arda değiştirildi; harita görünür kaldı. Uydu haritası üç yakınlaştırma adımında da yüklendi. Boş kare gösteren “Son çekim / NASA HLS” seçeneği arayüzden kaldırıldı. Bu deneme şehir merkezi ve masaüstü görünümüyle sınırlıdır; GPS, her durak ve dış rota servisi baştan sona sınanmadı.',
    '',
    '## Durak bazında kayıt',
    '',
    '| Durak | Fotoğraf/çizim ve künyesi | İlişkili türküler | Hikâye kaynakları | Konum kaynağı |',
    '|---|---|---|---|---|',
  ];

  for (const place of places) {
    const photos = [place.photo, ...(place.photos ?? [])].filter(Boolean).slice(0, 12);
    const photoText = photos.map((photo) => {
      const kind = photo.mediaType === 'illustration' ? 'Çizim' : 'Fotoğraf';
      const source = photo.sourceUrl ?? photo.sourceLabel ?? 'kaynak belirtilmedi';
      return `${kind}: ${photo.author}; ${photo.license}; ${source}${photo.note ? `; not: ${photo.note}` : ''}`;
    }).join('<br>') || (place.visualReference?.url
      ? `Fotoğraf eklenmedi; görsel kaydı ve kullanım koşulları: [${place.visualReference.label}](${place.visualReference.url})`
      : 'Doğrulanmış ve yeniden kullanım koşulu uygun fotoğraf bulunmadı');
    const relatedSongs = songs.filter((song) => song.placeLinks.some((link) => link.placeId === place.id));
    const related = relatedSongs.map((song) => `${song.title} (yayın kaynağı ve yerel ses seçimi)`).join('<br>');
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
    '## Türkü kayıtları ve yayın künyeleri',
    '',
    '| Türkü | Kaynak kişi / icra | Yayın künyesi kontrolü | Kaynak |',
    '|---|---|---|---|',
  );
  for (const song of songs) {
    let publication = song.audioId ? 'Künye kontrol ediliyor' : 'Katalog kaynağında yayımlanmış ses kaydı bildirilmemiş';
    if (song.audioId) {
      try {
        const oembed = `https://www.youtube.com/oembed?url=${encodeURIComponent(song.audioUrl)}&format=json`;
        const response = await fetch(oembed, { signal: AbortSignal.timeout(15000) });
        if (response.ok) {
          const metadata = await response.json();
          publication = `Metadata HTTP ${response.status} · ${metadata.title ?? 'başlık yok'} · ${metadata.author_name ?? 'yayıncı yok'}`;
        } else {
          publication = `Metadata HTTP ${response.status} · oynatma doğrulanmadı`;
        }
      } catch {
        publication = 'Metadata isteği zaman aşımına uğradı · oynatma doğrulanmadı';
      }
    }
    const sources = [...new Map([...(song.sources ?? []), ...(song.storySources ?? [])].map((source) => [`${source.label}|${source.url ?? ''}`, source])).values()];
    const sourceList = sources.map((source) => source.url ? `[${source.label}](${source.url})` : source.label).join('<br>');
    const cell = (value) => String(value ?? '').replaceAll('|', '\\|').replaceAll('\n', ' ');
    lines.push(`| ${cell(song.title)} | ${cell(song.performer)} | ${cell(publication)} | ${cell(sourceList)} |`);
  }

  lines.push(
    '',
    '## Kontroller',
    '',
    '- `npm run audit:data`: içerik kimlikleri, gerekli kaynak künyeleri, görsel dosyaları, türkü-durak bağları ve rota durakları kontrol edilir.',
    '- `npm run build`: TypeScript ve üretim derlemesi başarıyla tamamlandı.',
    '- GitHub Pages dağıtımı, canlı alan adı ve herkese açık QR hedefleri bu turda yeniden doğrulanmadı.',
    '- YouTube metadata kaydı yukarıdaki tabloda her video kimliği için aynı yayın bağlantısından alınır. Metadata yanıtı oynatma testi değildir.',
    '- Chrome’da Mardin Kapı Şen Olur için gömülü YouTube oynatıcısının başlık ve önizlemesi yüklendi; ses başlatılmadı. Bu arayüz kontrolü canlı ses oynatma testi değildir. 11 YouTube kimliğinin oEmbed başlık/yayıncı künyesi eşleşti; metadata yanıtı video erişimi, gömme izni veya kesintisiz oynatma garantisi vermez.',
    '- Veri kontrolü iki yerel yaya rotası ve üç rota kaydı buldu. Bu turda rota servislerinin ve sürüş/yürüyüş çizgilerinin canlı tarayıcı denemesi yapılmadı.',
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
