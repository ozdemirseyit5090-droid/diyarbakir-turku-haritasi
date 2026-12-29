const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');

async function main() {
  const { places, songs, routes } = await import(pathToFileURL(path.join(root, 'src/data.ts')).href);
  const issues = [];
  const placeIds = new Set(places.map((place) => place.id));
  const songIds = new Set(songs.map((song) => song.id));
  const routeIds = new Set(routes.map((route) => route.id));
  const placeGeoJSON = JSON.parse(fs.readFileSync(path.join(root, 'src/places.geojson'), 'utf8'));
  const geoFeatures = new Map(placeGeoJSON.features.map((feature) => [feature.properties?.id ?? feature.id, feature]));

  if (placeIds.size !== places.length) issues.push('Mekân kimlikleri benzersiz değil.');
  if (songIds.size !== songs.length) issues.push('Türkü kimlikleri benzersiz değil.');
  if (routeIds.size !== routes.length) issues.push('Rota kimlikleri benzersiz değil.');
  if (placeIds.has('baglar')) issues.push('Bağlar atlas durakları arasında kalmış.');
  if (placeIds.has('hamravat')) issues.push('Hamravat atlas durakları arasında kalmış.');

  for (const place of places) {
    const feature = geoFeatures.get(place.id);
    if (!feature) issues.push(`${place.name}: places.geojson geometrisi eksik.`);
    else {
      const [longitude, latitude] = feature.geometry.coordinates;
      if (Math.abs(latitude - place.coordinates[0]) > 1e-7 || Math.abs(longitude - place.coordinates[1]) > 1e-7) issues.push(`${place.name}: places.geojson ve atlas koordinatları eşleşmiyor.`);
      if (!feature.properties?.coordinateSource?.url) issues.push(`${place.name}: GeoJSON koordinat kaynağı eksik.`);
    }
    if (!place.story?.body?.trim()) issues.push(`${place.name}: tarihî/coğrafi anlatı eksik.`);
    if (!place.story?.sources?.length) issues.push(`${place.name}: hikâye kaynağı eksik.`);
    if (!place.coordinateSource?.url) issues.push(`${place.name}: koordinat kaynağı eksik.`);
    if (!Array.isArray(place.coordinates) || place.coordinates.length !== 2 || Math.abs(place.coordinates[0]) > 90 || Math.abs(place.coordinates[1]) > 180) issues.push(`${place.name}: geçersiz enlem/boylam.`);
    else if (!/^https:\/\//i.test(place.coordinateSource.url)) issues.push(`${place.name}: koordinat kaynağı HTTPS değil.`);
    const photos = [place.photo, ...(place.photos ?? [])].filter(Boolean);
    if (!photos.length && !place.visualReference?.url && !place.photoUnavailableReason) issues.push(`${place.name}: görsel, görsel kaynağı veya doğrulanamayan görsel notu yok.`);
    if (photos.length > 12) issues.push(`${place.name}: on ikiden fazla görsel var.`);
    for (const photo of photos) {
      for (const field of ['src', 'author', 'license', 'alt', 'accessDate']) {
        if (!photo[field]?.trim()) issues.push(`${place.name}: görsel ${field} bilgisi eksik.`);
      }
      if (!photo.sourceUrl && !photo.sourceLabel) issues.push(`${place.name}: görsel kaynak künyesi eksik.`);
      const sourceOnlyCredit = /lisans bilgisi (?:verilmemiş|belirtilmemiş)|yeniden kullanım doğrulanmadı/i.test(photo.license ?? '');
      if (!photo.licenseUrl && !sourceOnlyCredit) issues.push(`${place.name}: görsel lisansının tıklanabilir bağlantısı eksik.`);
      if (photo.src?.startsWith('/assets/') && !fs.existsSync(path.join(root, 'public', photo.src.slice(1)))) {
        issues.push(`${place.name}: görsel dosyası yok: ${photo.src}`);
      }
      for (const field of ['licenseUrl', 'sourceUrl']) {
        if (photo[field] && !/^https?:\/\//i.test(photo[field])) issues.push(`${place.name}: geçersiz görsel ${field}.`);
      }
    }
  }

  for (const song of songs) {
    if (!song.story?.trim()) issues.push(`${song.title}: türkü anlatısı eksik.`);
    if (!song.sources?.length) issues.push(`${song.title}: repertuvar/kayıt kaynağı eksik.`);
    if (!song.placeLinks?.length) issues.push(`${song.title}: ilişkili durak yok.`);
    if (!song.audioUrl) issues.push(`${song.title}: resmî yayın veya repertuvar bağlantısı eksik.`);
    if (song.audioId && !/^[\w-]{11}$/.test(song.audioId)) issues.push(`${song.title}: YouTube video kimliği biçimi geçersiz.`);
    if (song.audioId && !song.audioUrl.includes(`v=${song.audioId}`)) issues.push(`${song.title}: oynatma bağlantısı video kimliğiyle eşleşmiyor.`);
    if (!/^https:\/\//i.test(song.audioUrl)) issues.push(`${song.title}: dinleme/künye bağlantısı HTTPS değil.`);
    if (song.localAudioPath) {
      if (song.localAudioPath.startsWith('/') || song.localAudioPath.includes('..')) issues.push(`${song.title}: yerel ses yolu public/audio dışına çıkıyor.`);
      if (!fs.existsSync(path.join(root, 'public/audio', song.localAudioPath))) issues.push(`${song.title}: public/audio dosyası bulunamadı.`);
      if (!song.localAudioSource?.url || !song.localAudioLicense) issues.push(`${song.title}: yerel ses için izin/kaynak bilgisi eksik.`);
    }
    for (const link of song.placeLinks ?? []) {
      const place = places.find((item) => item.id === link.placeId);
      if (!place) issues.push(`${song.title}: ${link.placeId} adlı durak bulunamadı.`);
      else if (![place.photo, ...(place.photos ?? [])].some(Boolean) && !place.visualReference?.url && !place.photoUnavailableReason) issues.push(`${song.title}: ${place.name} için görsel, görsel kaynağı veya doğrulanamayan görsel notu yok.`);
      if (!link.evidence?.trim() || !link.confidence) issues.push(`${song.title}: mekân bağı açıklaması eksik.`);
      const expectedConfidence = ['başlıkta açıkça geçiyor', 'sözlerinde doğrudan geçiyor', 'türkü varyantında geçiyor'].includes(link.status)
        ? 'yüksek'
        : link.status === 'sözlü anlatı bağı' ? 'orta' : 'düşük';
      if (link.confidence !== expectedConfidence) issues.push(`${song.title} → ${place?.name ?? link.placeId}: bağ düzeyi kuralı ${expectedConfidence} diyor, veri ${link.confidence} diyor.`);
    }
    for (const item of [...(song.sources ?? []), ...(song.storySources ?? []), ...(song.storyVariants ?? []).flatMap((variant) => variant.sources ?? [])]) {
      if (!item.label?.trim() || !item.url || !/^https?:\/\//i.test(item.url)) issues.push(`${song.title}: eksik/geçersiz kaynak künyesi.`);
    }
  }

  for (const route of routes) {
    if (!route.stops?.length) issues.push(`${route.title}: durak dizisi boş.`);
    for (const id of route.stops ?? []) if (!placeIds.has(id)) issues.push(`${route.title}: ${id} durağı bulunamadı.`);
  }

  for (const feature of placeGeoJSON.features) {
    const id = feature.properties?.id ?? feature.id;
    if (!placeIds.has(id)) issues.push(`places.geojson içinde atlas dışı ${id} kaydı var.`);
  }
  const publicText = fs.readFileSync(path.join(root, 'src/data.ts'), 'utf8');
  if (/malabadi/i.test(publicText)) issues.push('Dahil edilen içerikte çıkarılmış Malabadi durağına ait kayıt kaldı.');

  if (issues.length) {
    process.stderr.write(`İçerik kontrolü başarısız (${issues.length} sorun):\n${issues.map((issue) => `- ${issue}`).join('\n')}\n`);
    process.exitCode = 1;
    return;
  }

  const photoPlaces = places.filter((place) => [place.photo, ...(place.photos ?? [])].some((photo) => photo && photo.mediaType !== 'illustration')).length;
  const illustratedPlaces = places.filter((place) => [place.photo, ...(place.photos ?? [])].some((photo) => photo?.mediaType === 'illustration')).length;
  const checkedWalking = routes.filter((route) => route.recommendedMode === 'walking').length;
  process.stdout.write(`İçerik kontrolü temiz: ${songs.length} türkü, ${places.length} durak (${photoPlaces} fotoğraflı, ${illustratedPlaces} çizimli), ${routes.length} rota; ${checkedWalking} yürüyüş rotası routed-foot hizmetinde istenir. Ses dosyası ve yayın kaynakları ayrıca denetlenir.\n`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
