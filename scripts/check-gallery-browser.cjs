const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-gallery-check-'));
const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = spawn(chrome, ['--headless=new', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=9342', `--user-data-dir=${profile}`, 'about:blank'],
{ windowsHide: true, stdio: 'ignore' });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let page;
  for (let i = 0; i < 60 && !page; i++) {
    try { page = (await (await fetch('http://127.0.0.1:9342/json/list')).json()).find((item) => item.type === 'page'); } catch {}
    if (!page) await sleep(250);
  }
  if (!page) throw new Error('Chrome bağlantısı kurulamadı.');
  const socket = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  const pending = new Map();
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data), entry = pending.get(message.id);
    if (!entry) return;
    pending.delete(message.id);
    if (message.error) entry.reject(message.error); else entry.resolve(message.result);
  };
  const call = (method, params = {}) => new Promise((resolve, reject) => {
    const requestId = ++id;
    pending.set(requestId, { resolve, reject });
    socket.send(JSON.stringify({ id: requestId, method, params }));
  });
  const evaluate = async (expression) => {
    const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  };
  const waitFor = async (expression) => {
    for (let i = 0; i < 80; i++) {
      const result = await evaluate(expression);
      if (result) return result;
      await sleep(250);
    }
    throw new Error('Beklenen galeri durumu oluşmadı.');
  };
  try {
    for (const width of [390, 1365]) {
      await call('Emulation.setDeviceMetricsOverride', { width, height: 850, deviceScaleFactor: 1, mobile: false });
      for (const place of ['on-gozlu', 'hevsel', 'surlar', 'surici-sokaklari']) {
        const url = new URL(process.env.ATLAS_URL || 'http://127.0.0.1:4175/');
        url.searchParams.set('gallery-check', `${width}-${place}`);
        url.hash = `durak/${place}`;
        await call('Page.navigate', { url: url.toString() });
        await waitFor(`location.hash === '#durak/${place}' && !!document.querySelector('.detail-card .gallery-image-wrap img')?.complete`);
        const seen = new Set();
        for (let index = 0; index < 3; index++) {
          const state = await waitFor(`(() => {
            const gallery = document.querySelector('.detail-card .photo-gallery');
            const image = gallery?.querySelector('img');
            const credit = gallery?.querySelector('.gallery-credit');
            if (!image?.complete || !image.naturalWidth || !credit?.textContent?.includes('Fotoğraf:')) return null;
            return { src: image.currentSrc, credit: credit.textContent, links: [...credit.querySelectorAll('a')].map(a => a.href) };
          })()`);
          if (seen.has(state.src)) throw new Error(`${place}: aynı fotoğraf tekrarlandı.`);
          if (state.links.length < 2 && !state.credit.includes('Kullanıcı')) throw new Error(`${place}: kaynak veya lisans bağlantısı eksik.`);
          if (index === 0) {
            const layout = await evaluate(`(() => {
              const card = document.querySelector('.detail-card').getBoundingClientRect();
              const frame = document.querySelector('.detail-card .gallery-image-wrap').getBoundingClientRect();
              return { cardWidth: card.width, frameWidth: frame.width, fit: getComputedStyle(document.querySelector('.detail-card .gallery-image-wrap img')).objectFit };
            })()`);
            if (layout.frameWidth < layout.cardWidth - 2 || layout.fit !== 'contain') throw new Error(`${place}: fotoğraf tam genişlikte değil.`);
            await evaluate("document.querySelector('.detail-card .gallery-expand').click()");
            await waitFor("!!document.querySelector('.gallery-lightbox[open] img')?.naturalWidth");
            await evaluate("document.querySelector('.gallery-lightbox[open] .lightbox-close').click()");
            await waitFor("!document.querySelector('.gallery-lightbox[open]')");
            await evaluate("document.querySelector('.detail-card .gallery-all').open = true");
            await waitFor("document.querySelectorAll('.detail-card .gallery-all-list img').length === 3");
            await evaluate("document.querySelector('.detail-card .gallery-all').open = false");
          }
          seen.add(state.src);
          if (index < 2) {
            await evaluate("document.querySelector('.detail-card .gallery-next')?.click()");
            await waitFor(`document.querySelector('.detail-card .gallery-image-wrap img')?.currentSrc !== ${JSON.stringify(state.src)} && !!document.querySelector('.detail-card .gallery-image-wrap img')?.naturalWidth`);
          }
        }
        console.log(`${width}px · ${place} · 3 görsel ve künyeler açıldı`);
      }
    }
    if (process.env.PHOTO_REVIEW_URL) {
      await call('Page.navigate', { url: process.env.PHOTO_REVIEW_URL });
      await waitFor("!!document.querySelector('.choose')");
      await evaluate("document.querySelector('.choose').click()");
      await waitFor("document.querySelector('#count').textContent === '1 seçim' && !!document.querySelector('#output').value");
      await evaluate("document.querySelector('.preview').click()");
      await waitFor("!!document.querySelector('#zoom[open] #large')?.naturalWidth");
      await evaluate("document.querySelector('#close').click()");
      await waitFor("!document.querySelector('#zoom[open]')");
      console.log('Fotoğraf seçim sayfası · seçim ve tam boy önizleme çalıştı');
    }
  } finally { socket.close(); }
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => browser.kill());
