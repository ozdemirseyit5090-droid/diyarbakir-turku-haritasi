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
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

async function main() {
  const { songs } = await import(pathToFileURL(path.join(root, 'src/data.ts')).href);
  const failures = [];
  const headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/136.0.0.0 Safari/537.36',
  };

  for (const song of songs) {
    if (!song.audioId) {
      failures.push(`${song.title}: site içi YouTube kimliği yok.`);
      continue;
    }

    try {
      const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(song.audioUrl)}&format=json`;
      const oembedResponse = await fetch(oembedUrl);
      if (!oembedResponse.ok) {
        failures.push(`${song.title}: YouTube oEmbed HTTP ${oembedResponse.status}.`);
        continue;
      }
      const metadata = await oembedResponse.json();
      const publishedTitle = normalize(metadata.title ?? '');
      const expectedTitles = [song.title, song.alternateTitle].filter(Boolean).map(normalize);
      if (!expectedTitles.some((title) => publishedTitle.includes(title))) {
        failures.push(`${song.title}: YouTube başlığı eşleşmiyor (“${metadata.title ?? 'başlık yok'}”).`);
      }

      const watchResponse = await fetch(`https://www.youtube.com/watch?v=${song.audioId}`, { headers });
      const html = await watchResponse.text();
      const statusIndex = html.indexOf('"playabilityStatus":{');
      const statusBlock = statusIndex >= 0 ? html.slice(statusIndex, statusIndex + 800) : '';
      const status = statusBlock.match(/"status":"([^"]+)"/);
      const playableInEmbed = statusBlock.match(/"playableInEmbed":(true|false)/);
      if (!watchResponse.ok || status?.[1] !== 'OK' || playableInEmbed?.[1] !== 'true') {
        failures.push(`${song.title}: YouTube gömme durumu doğrulanmadı (HTTP ${watchResponse.status}; ${status?.[1] ?? 'durum yok'}; playableInEmbed=${playableInEmbed?.[1] ?? 'bilinmiyor'}).`);
      } else {
        process.stdout.write(`OK · ${song.title} — ${metadata.title} · gömmeye açık\n`);
      }
    } catch (error) {
      failures.push(`${song.title}: YouTube denetimi sırasında ağ hatası (${error.message}).`);
    }
  }

  if (failures.length) {
    process.stderr.write(`YouTube denetimi başarısız (${failures.length} sorun):\n${failures.map((failure) => `- ${failure}`).join('\n')}\n`);
    process.exitCode = 1;
  } else {
    process.stdout.write(`YouTube denetimi temiz: ${songs.length} kayıt başlık ve gömülü oynatma izniyle eşleşti.\n`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
