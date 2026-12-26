const { pathToFileURL } = require('node:url');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

function normalize(value) {
  return value.normalize('NFD')
    .split('')
    .filter((character) => {
      const point = character.codePointAt(0);
      return point < 0x0300 || point > 0x036f;
    })
    .join('')
    .toLocaleLowerCase('tr-TR')
    .replace(/[’'`´]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

async function main() {
  const { songs } = await import(pathToFileURL(path.join(root, 'src/data.ts')).href);
  const failures = [];
  const results = [];

  for (const song of songs) {
    if (song.audioAvailable === false) {
      results.push({
        title: song.title,
        publishedTitle: 'Doğrulanmış ses kaydı listelenmemiş',
        publisher: 'Repertuvar / kayıt arşivi',
        noRecording: true,
      });
      continue;
    }
    if (!song.audioId) {
      results.push({
        title: song.title,
        publishedTitle: 'Haricî yayın sayfası listelenmiş',
        publisher: new URL(song.audioUrl).hostname,
        externalSource: true,
      });
      continue;
    }
    if (!song.audioUrl.includes(`v=${song.audioId}`)) {
      failures.push(`${song.title}: yayın adresi ve kayıt kimliği eşleşmiyor.`);
      continue;
    }

    try {
      const metadataUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(song.audioUrl)}&format=json`;
      const response = await fetch(metadataUrl, { signal: AbortSignal.timeout(15000) });
      if (!response.ok) {
        failures.push(`${song.title}: YouTube yayın künyesine erişilemiyor (HTTP ${response.status}).`);
        continue;
      }

      const metadata = await response.json();
      const publishedTitle = normalize(metadata.title ?? '');
      const expectedTitles = [song.title, song.alternateTitle].filter(Boolean).map(normalize);
      const normalizedRecording = normalize(song.recording ?? '');
      const matchedTitle = expectedTitles.find((expected) => publishedTitle.includes(expected))
        ?? (normalizedRecording.includes(publishedTitle) ? publishedTitle : undefined);
      results.push({
        title: song.title,
        publishedTitle: metadata.title ?? 'Başlık bilgisi yok',
        publisher: metadata.author_name ?? 'Yayıncı bilgisi yok',
        titleMatch: Boolean(matchedTitle),
      });
      if (!matchedTitle) failures.push(`${song.title}: yayın başlığı farklı (${metadata.title ?? 'başlık yok'}); varyantı elle karşılaştır.`);
    } catch (error) {
      failures.push(`${song.title}: yayın künyesi kontrol edilemedi (${error.message}).`);
    }
  }

  for (const result of results) {
    const status = result.noRecording ? 'Kayıt yok' : result.externalSource ? 'Haricî kaynak' : result.titleMatch ? 'YouTube künyesi eşleşti' : 'Başlık farklı';
    process.stdout.write(`${status} · ${result.title} — ${result.publishedTitle} · ${result.publisher}\n`);
  }
  const metadataChecked = results.filter((result) => !result.noRecording && !result.externalSource).length;
  const externalSources = results.filter((result) => result.externalSource).length;
  const noListedRecording = results.filter((result) => result.noRecording).length;
  process.stdout.write(`\nYouTube video metadata kontrolü: ${metadataChecked}/${songs.length}; haricî yayın sayfası: ${externalSources}; kontrol edilen kaynaklarda kayıt bulunmayan eser: ${noListedRecording}. Bu kontrol başlık/yayıncı künyesini okur; haricî oynatmayı veya gömülü ses çalmayı doğrulamaz.\n`);

  if (failures.length) {
    process.stderr.write(`\nDikkat gerektiren kayıt (${failures.length}):\n${failures.map((failure) => `- ${failure}`).join('\n')}\n`);
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
