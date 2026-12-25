const { spawn } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

// Exercises the rendered map in a separate Chrome window profile.
const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'atlas-map-check-'));
const chrome = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const browser = spawn(chrome, ['--headless=new', '--no-first-run', '--no-default-browser-check',
  '--remote-debugging-port=9341', `--user-data-dir=${profile}`, 'about:blank'],
  { windowsHide: true, stdio: 'ignore' });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  let page;
  for (let i = 0; i < 40 && !page; i++) {
    try { page = (await (await fetch('http://127.0.0.1:9341/json/list')).json()).find((item) => item.type === 'page'); } catch {}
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
  const click = async (selector, index = 0) => {
    const point = await evaluate(`(() => { const e = document.querySelectorAll(${JSON.stringify(selector)})[${index}];
      if (!e) return null; e.scrollIntoView({block:'center',behavior:'instant'});
      const r=e.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
    if (!point) throw new Error('Öğe bulunamadı: ' + selector);
    await call('Input.dispatchMouseEvent', { type: 'mousePressed', button: 'left', clickCount: 1, ...point });
    await call('Input.dispatchMouseEvent', { type: 'mouseReleased', button: 'left', clickCount: 1, ...point });
  };
  const inspect = () => evaluate(`(() => {
    const frame=document.querySelector('.map-frame'), canvas=document.querySelector('.map-canvas');
    if (!frame || !canvas) return null;
    const f=frame.getBoundingClientRect(), c=canvas.getBoundingClientRect();
    const attr=canvas.querySelector('.leaflet-control-attribution')?.getBoundingClientRect();
    return { selected: [...document.querySelectorAll('.map-layer-switch button')].map(b=>b.getAttribute('aria-pressed')),
      zoom: Number(canvas.dataset.zoom), overflow: getComputedStyle(canvas).overflow, position: getComputedStyle(canvas).position,
      frameHeight:f.height, canvasHeight:c.height, attributionInside: !!attr && attr.bottom<=f.bottom+1 && attr.top>=f.top-1,
      layers:canvas.querySelectorAll('.leaflet-tile-pane > .leaflet-layer').length,
      tiles:canvas.querySelectorAll('.leaflet-tile-loaded').length,
      markers:canvas.querySelectorAll('.diturkat-pin').length }; })()`);
  await call('Page.enable');
  for (const [width, height] of [[774, 632], [390, 844], [1365, 900]]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    const url = new URL(process.env.ATLAS_URL || 'http://127.0.0.1:4175/');
    url.searchParams.set('viewport', String(width));
    url.hash = 'atlas';
    await call('Page.navigate', { url: url.toString() });
    for (let i = 0; i < 60 && !await evaluate(`location.search.includes('viewport=${width}') && !!document.querySelector('.map-canvas.leaflet-container')`); i++) await sleep(250);
    if (!await evaluate("document.querySelectorAll('.satellite-mode-switch button')[1]?.getAttribute('aria-pressed') === 'true'"))
      throw new Error('Ayrıntılı uydu görünümü varsayılan değil.');
    if (width === 774) {
      if (process.env.DETAIL_SCREENSHOT) {
        let detail = 0;
        for (let i = 0; i < 120 && !detail; i++) {
          detail = await evaluate("[...document.querySelectorAll('img.leaflet-tile')].filter(i=>i.src.includes('tiles.imagery.hotosm.org') && i.complete && i.naturalWidth>0).length");
          if (!detail) await sleep(500);
        }
        console.log('Maxar yüklü karolar', detail);
        if (!detail) throw new Error('Maxar ayrıntı katmanı yüklenemedi.');
        await evaluate("document.querySelector('.map-frame')?.scrollIntoView({block:'center',behavior:'instant'})");
        await click('.leaflet-control-zoom-in'); await sleep(700);
        await click('.leaflet-control-zoom-in');
        let zoomDetail = 0;
        for (let i = 0; i < 120 && !zoomDetail; i++) {
          zoomDetail = await evaluate("[...document.querySelectorAll('img.leaflet-tile')].filter(i=>i.src.includes('tiles.imagery.hotosm.org') && i.src.includes('/16/') && i.complete && i.naturalWidth>0).length");
          if (!zoomDetail) await sleep(500);
        }
        console.log('Yakınlaştırılmış Maxar karoları', zoomDetail);
        if (!zoomDetail) throw new Error('Yakınlaştırmada Maxar karoları yüklenemedi.');
        await sleep(4000);
        const shot = await call('Page.captureScreenshot', { format: 'png' });
        fs.mkdirSync('tmp', { recursive: true });
        fs.writeFileSync('tmp/city-detail.png', Buffer.from(shot.data, 'base64'));
        socket.close();
        return;
      }
      for (let i = 0; i < 40 && !await evaluate("!![...document.querySelectorAll('img.leaflet-tile')].find(i=>i.complete && i.naturalWidth>0 && !i.src.includes('openveda.cloud'))"); i++) await sleep(500);
      if (!await evaluate("!![...document.querySelectorAll('img.leaflet-tile')].find(i=>i.complete && i.naturalWidth>0 && !i.src.includes('openveda.cloud'))"))
        throw new Error('Varsayılan uydu mozaiği yüklenemedi.');
      if (process.env.MOSAIC_SCREENSHOT) {
        await evaluate("document.querySelector('.map-frame')?.scrollIntoView({block:'center',behavior:'instant'})");
        await sleep(500);
        const shot = await call('Page.captureScreenshot', { format: 'png' });
        fs.mkdirSync('tmp', { recursive: true });
        fs.writeFileSync('tmp/default-mosaic.png', Buffer.from(shot.data, 'base64'));
        socket.close();
        return;
      }
      await click('.satellite-mode-switch button', 0);
      let recent;
      for (let i = 0; i < 180; i++) {
        recent = await evaluate(`({credit:document.querySelector('.map-satellite-credit')?.textContent,
          tiles:[...document.querySelectorAll('img.leaflet-tile')].filter(i=>i.src.includes('openveda.cloud') && i.complete && i.naturalWidth>0).length})`);
        if (recent?.credit?.includes('NASA HLS / Sentinel-2') && recent.tiles > 0) break;
        await sleep(500);
      }
      console.log('NASA son çekim', JSON.stringify(recent));
      if (!recent?.credit?.includes('NASA HLS / Sentinel-2') || !recent.tiles) throw new Error('NASA son çekim görüntüsü yüklenemedi.');
      if (process.env.RECENT_SCREENSHOT) {
        await evaluate("document.querySelector('.map-frame')?.scrollIntoView({block:'center',behavior:'instant'})");
        await sleep(12000);
        const screenshot = await call('Page.captureScreenshot', { format: 'png' });
        fs.mkdirSync('tmp', { recursive: true });
        fs.writeFileSync('tmp/recent-satellite.png', Buffer.from(screenshot.data, 'base64'));
        console.log('NASA karoları', await evaluate("[...document.querySelectorAll('img.leaflet-tile')].filter(i=>i.src.includes('openveda.cloud')).map(i=>[i.complete,i.naturalWidth])"));
        socket.close();
        return;
      }
      const mountainIndex = await evaluate("[...document.querySelectorAll('.place-chip')].findIndex(e=>e.textContent.includes('Karacadağ'))");
      if (mountainIndex < 0) throw new Error('Karacadağ durağı bulunamadı.');
      await click('.place-chip', mountainIndex);
      let mountainTiles = 0;
      for (let i = 0; i < 180 && !mountainTiles; i++) {
        mountainTiles = await evaluate(`[...document.querySelectorAll('img.leaflet-tile')].filter(i=>{
          try { return i.complete && i.naturalWidth>0 && new URL(i.src).searchParams.get('bounding_box')?.startsWith('39.85,'); }
          catch { return false; } }).length`);
        if (!mountainTiles) await sleep(500);
      }
      console.log('Karacadağ son çekim karoları', mountainTiles);
      if (!mountainTiles) throw new Error('Karacadağ son çekim görüntüsü yüklenemedi.');
      const cityIndex = await evaluate("[...document.querySelectorAll('.place-chip')].findIndex(e=>e.textContent.includes('Mardin Kapı'))");
      await click('.place-chip', cityIndex);
      await sleep(1200);
    }
    await click('.satellite-mode-switch button', 1);
    await sleep(900);
    for (const [button, zoom] of [[0, 2], [1, 0], [0, 0], [1, 0]]) {
      await click('.map-layer-switch button', button);
      await sleep(900);
      for (let i = 0; i < zoom; i++) { await click('.leaflet-control-zoom-in'); await sleep(500); }
      const result = await inspect();
      console.log(width, button === 0 ? 'OSM' : 'Uydu', JSON.stringify(result));
      if (!result || result.selected[button] !== 'true' || result.overflow !== 'hidden' || result.position !== 'relative'
        || Math.abs(result.frameHeight - result.canvasHeight) > 1 || !result.attributionInside
        || (button === 0 ? result.layers !== 1 : result.layers < 1 || result.layers > 2) || !result.tiles || !result.markers)
        throw new Error('Harita düzeni veya katman durumu beklenen gibi değil.');
      if (process.env.MAP_SCREENSHOTS && width === 774) {
        await evaluate("document.querySelector('.place-index')?.scrollIntoView({block:'end',behavior:'instant'})");
        await sleep(400);
        const screenshot = await call('Page.captureScreenshot', { format: 'png' });
        fs.mkdirSync('tmp', { recursive: true });
        fs.writeFileSync(`tmp/map-fixed-${button}.png`, Buffer.from(screenshot.data, 'base64'));
      }
    }
    let beforeZoom = await inspect();
    while (beforeZoom.zoom > 16) {
      await click('.leaflet-control-zoom-out'); await sleep(550);
      beforeZoom = await inspect();
    }
    for (let i = 0; i < 3; i++) { await click('.leaflet-control-zoom-in'); await sleep(550); }
    const zoomed = await inspect();
    if (zoomed.zoom !== Math.min(19, beforeZoom.zoom + 3) || zoomed.selected[1] !== 'true' || !zoomed.tiles)
      throw new Error('Uydu yakınlaştırması çalışmadı.');
    await click('.map-layer-switch button', 0); await sleep(700);
    await click('.map-layer-switch button', 1); await sleep(700);
    const switched = await inspect();
    if (switched.zoom !== zoomed.zoom || switched.selected[1] !== 'true' || !switched.tiles)
      throw new Error('Katman değişiminde yakınlaştırma korunmadı.');
    for (let i = 0; i < 3; i++) { await click('.leaflet-control-zoom-out'); await sleep(550); }
    if ((await inspect()).zoom !== beforeZoom.zoom) throw new Error('Uzaklaştırma çalışmadı.');
    const streetIndex = await evaluate("[...document.querySelectorAll('.place-chip')].findIndex(e=>e.textContent.includes('Suriçi Sokakları'))");
    if (streetIndex < 0) throw new Error('Suriçi Sokakları durağı bulunamadı.');
    await click('.place-chip', streetIndex);
    await sleep(700);
    if (!await evaluate("document.querySelector('.diturkat-pin.is-selected') !== null")) throw new Error('Durak işareti seçilmedi.');
  }
  socket.close();
}
main().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => browser.kill());
