const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');

async function main() {
  const { places, songs, routes } = await import(pathToFileURL(path.join(root, 'src/data.ts')).href);
  const { calculateWalkingRoute } = await import(pathToFileURL(path.join(root, 'src/routes.ts')).href);
  const issues = [];
  const placeIds = new Set(places.map((place) => place.id));
  const songIds = new Set(songs.map((song) => song.id));
  const routeIds = new Set(routes.map((route) => route.id));

  if (placeIds.size !== places.length) issues.push('Mekân kimlikleri benzersiz değil.');
  if (songIds.size !== songs.length) issues.push('Türkü kimlikleri benzersiz değil.');
  if (routeIds.size !== routes.length) issues.push('Rota kimlikleri benzersiz değil.');
  if (placeIds.has('baglar')) issues.push('Bağlar atlas durakları arasında kalmış.');
  if (placeIds.has('hamravat')) issues.push('Hamravat atlas durakları arasında kalmış.');

  for (const place of places) {
    if (!place.story?.body?.trim()) issues.push(`${place.name}: tarihî/coğrafi anlatı eksik.`);
    if (!place.story?.sources?.length) issues.push(`${place.name}: hikâye kaynağı eksik.`);
    if (!place.coordinateSource?.url) issues.push(`${place.name}: koordinat kaynağı eksik.`);
    if (!Array.isArray(place.coordinates) || place.coordinates.length !== 2 || Math.abs(place.coordinates[0]) > 90 || Math.abs(place.coordinates[1]) > 180) issues.push(`${place.name}: geçersiz enlem/boylam.`);
    else if (!/^https:\/\//i.test(place.coordinateSource.url)) issues.push(`${place.name}: koordinat kaynağı HTTPS değil.`);
    if (!songs.some((song) => song.placeLinks.some((link) => link.placeId === place.id))) issues.push(`${place.name}: kaynaklı türkü bağlantısı bulunmuyor.`);
    const photos = [place.photo, ...(place.photos ?? [])].filter(Boolean);
    if (!photos.length && !place.visualReference?.url) issues.push(`${place.name}: görsel veya görsel kaynağı bağlantısı yok.`);
    if (photos.length > 3) issues.push(`${place.name}: üçten fazla görsel var.`);
    for (const photo of photos) {
      for (const field of ['src', 'author', 'license', 'alt']) {
        if (!photo[field]?.trim()) issues.push(`${place.name}: görsel ${field} bilgisi eksik.`);
      }
      if (!photo.sourceUrl && !photo.sourceLabel) issues.push(`${place.name}: görsel kaynak künyesi eksik.`);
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
    if (!song.audioId) issues.push(`${song.title}: site içi oynatıcı için doğrulanmış YouTube video kimliği yok.`);
    if (song.audioId && !song.audioUrl) issues.push(`${song.title}: gömülü kayıt kaynağı eksik.`);
    if (song.audioId && !/^[\w-]{11}$/.test(song.audioId)) issues.push(`${song.title}: YouTube video kimliği biçimi geçersiz.`);
    if (song.audioId && !song.audioUrl.includes(`v=${song.audioId}`)) issues.push(`${song.title}: oynatma bağlantısı video kimliğiyle eşleşmiyor.`);
    if (!/^https:\/\//i.test(song.audioUrl)) issues.push(`${song.title}: dinleme/künye bağlantısı HTTPS değil.`);
    for (const link of song.placeLinks ?? []) {
      const place = places.find((item) => item.id === link.placeId);
      if (!place) issues.push(`${song.title}: ${link.placeId} adlı durak bulunamadı.`);
      else if (![place.photo, ...(place.photos ?? [])].some(Boolean) && !place.visualReference?.url) issues.push(`${song.title}: ${place.name} için görsel veya görsel kaynağı bağlantısı yok.`);
      if (!link.evidence?.trim() || !link.confidence) issues.push(`${song.title}: mekân bağı açıklaması eksik.`);
    }
    for (const item of [...(song.sources ?? []), ...(song.storySources ?? []), ...(song.storyVariants ?? []).flatMap((variant) => variant.sources ?? [])]) {
      if (!item.label?.trim() || !item.url || !/^https?:\/\//i.test(item.url)) issues.push(`${song.title}: eksik/geçersiz kaynak künyesi.`);
    }
  }

  for (const route of routes) {
    if (!route.stops?.length) issues.push(`${route.title}: durak dizisi boş.`);
    for (const id of route.stops ?? []) if (!placeIds.has(id)) issues.push(`${route.title}: ${id} durağı bulunamadı.`);
  }

  const networkPath = path.join(root, 'public/data/walking-network.geojson');
  if (!fs.existsSync(networkPath)) issues.push('Yerel yaya ağı GeoJSON dosyası yok.');
  else {
    const network = JSON.parse(fs.readFileSync(networkPath, 'utf8'));
    for (const route of routes.filter((item) => item.recommendedMode === 'walking')) {
      const stops = route.stops.map((id) => places.find((place) => place.id === id)).filter(Boolean);
      try {
        const result = calculateWalkingRoute(network, stops);
        if (result.coordinates.length < 2 || result.distanceMeters <= 0) issues.push(`${route.title}: yaya rota geometrisi boş/geçersiz.`);
      } catch (error) {
        issues.push(`${route.title}: yerel yaya rotası hesaplanamıyor (${error.message}).`);
      }
    }
  }
  const publicText = fs.readFileSync(path.join(root, 'src/data.ts'), 'utf8');
  if (/malabadi/i.test(publicText)) issues.push('Dahil edilen içerikte çıkarılmış Malabadi durağına ait kayıt kaldı.');

  if (issues.length) {
    process.stderr.write(`İçerik kontrolü başarısız (${issues.length} sorun):\n${issues.map((issue) => `- ${issue}`).join('\n')}\n`);
    process.exitCode = 1;
    return;
  }

  const embedded = songs.filter((song) => song.audioId).length;
  const photoPlaces = places.filter((place) => [place.photo, ...(place.photos ?? [])].some((photo) => photo && photo.mediaType !== 'illustration')).length;
  const illustratedPlaces = places.filter((place) => [place.photo, ...(place.photos ?? [])].some((photo) => photo?.mediaType === 'illustration')).length;
  const checkedWalking = routes.filter((route) => route.recommendedMode === 'walking').length;
  process.stdout.write(`İçerik kontrolü temiz: ${songs.length} türkü, ${places.length} durak (${photoPlaces} fotoğraflı, ${illustratedPlaces} çizimli), ${routes.length} rota; ${checkedWalking} yerel yaya rotası hesaplandı; ${embedded} YouTube kaynak kimliği.\n`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
