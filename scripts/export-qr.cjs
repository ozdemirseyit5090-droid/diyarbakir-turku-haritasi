const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const QRCode = require('qrcode');

const root = path.resolve(__dirname, '..');

async function main() {
  const siteUrl = process.env.SITE_URL;
  if (!siteUrl) throw new Error('SITE_URL gerekir. Örnek: SITE_URL=https://kullanici.github.io/proje/ npm run qr:export');

  const base = new URL(siteUrl);
  if (base.protocol !== 'https:') throw new Error('SITE_URL yayımlanmış HTTPS adresi olmalıdır.');
  if (base.search || base.hash) throw new Error('SITE_URL sorgu parametresi veya parça içermemelidir.');
  if (!base.pathname.endsWith('/')) base.pathname += '/';

  const { places } = await import(pathToFileURL(path.join(root, 'src/data.ts')).href);
  const output = path.resolve(process.env.QR_OUTPUT_DIR || path.join(root, 'public', 'qr'));
  fs.mkdirSync(output, { recursive: true });

  const lines = ['DİTÜRKAT · DURAK QR LİNKLERİ', ''];
  for (const place of places) {
    const slug = place.id.replace(/[^a-z0-9-]/gi, '');
    if (!slug) throw new Error(`QR dosya adı üretilemedi: ${place.id}`);
    const target = new URL(base);
    target.hash = `durak/${encodeURIComponent(place.id)}`;
    const options = {
      width: 1200,
      margin: 3,
      errorCorrectionLevel: 'H',
      color: { dark: '#243d31', light: '#fffefa' },
    };
    await QRCode.toFile(path.join(output, `${slug}.png`), target.toString(), options);
    const svg = await QRCode.toString(target.toString(), { ...options, type: 'svg' });
    fs.writeFileSync(path.join(output, `${slug}.svg`), svg, 'utf8');
    lines.push(`${place.name}\t${target.toString()}\t${slug}.png\t${slug}.svg`);
  }

  fs.writeFileSync(path.join(output, 'index.txt'), `${lines.join('\r\n')}\r\n`, 'utf8');
  process.stdout.write(`QR kodları yazıldı: ${output}\nDurak sayısı: ${places.length}\n`);
}

main().catch((error) => {
  console.error(error.message || error);
  process.exitCode = 1;
});
