import * as L from 'leaflet';

function cachedParent(x: number, y: number): boolean {
  return (x >= 5010 && x <= 5012 && y >= 3161 && y <= 3163)
    || (x >= 5004 && x <= 5006 && y >= 3167 && y <= 3169);
}

function localUrl(x: number, y: number): string {
  return `${import.meta.env.BASE_URL}data/satellite/13/${x}/${y}.jpg`;
}

const localImages = new Map<string, Promise<HTMLImageElement>>();
function loadLocal(x: number, y: number): Promise<HTMLImageElement> {
  const url = localUrl(x, y);
  let result = localImages.get(url);
  if (!result) {
    result = new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Yerel uydu parçası yüklenemedi.'));
      image.src = url;
    }).catch((error: unknown) => { localImages.delete(url); throw error; });
    localImages.set(url, result);
  }
  return result;
}

export async function satelliteFallbackUrl(coords: L.Coords): Promise<string> {
  if (coords.z === 13 && cachedParent(coords.x, coords.y)) return localUrl(coords.x, coords.y);
  const x = Math.floor(coords.x / 2), y = Math.floor(coords.y / 2);
  if (coords.z !== 14 || !cachedParent(x, y)) throw new Error('Yerel uydu kapsamı dışında.');
  const parent = await loadLocal(x, y);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Harita çizimi desteklenmiyor.');
  context.drawImage(parent, (coords.x % 2) * 128, (coords.y % 2) * 128, 128, 128, 0, 0, 256, 256);
  return canvas.toDataURL('image/jpeg');
}

export function localSatelliteUrl(coords: L.Coords): string | null {
  return coords.z === 13 && cachedParent(coords.x, coords.y) ? localUrl(coords.x, coords.y) : null;
}

/** Keep the small bundled regional mosaic available during a connection drop. */
export function preloadSatelliteCache() {
  for (const [startX, startY] of [[5010, 3161], [5004, 3167]]) {
    for (let x = startX!; x <= startX! + 2; x++) {
      for (let y = startY!; y <= startY! + 2; y++) void loadLocal(x, y).catch(() => {});
    }
  }
}

/** Keep the satellite layer selected at every zoom. The source ends at z14. */
export class SatelliteLayer extends L.GridLayer {
  protected createTile(coords: L.Coords, done: L.DoneCallback): HTMLElement {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const context = canvas.getContext('2d');
    const load = (url: string): Promise<HTMLImageElement> => new Promise((resolve, reject) => {
      const image = new Image();
      const timer = window.setTimeout(() => {
        image.onload = image.onerror = null;
        reject(new Error('Uydu parçası zaman aşımına uğradı.'));
      }, 6000);
      image.onload = () => { window.clearTimeout(timer); resolve(image); };
      image.onerror = () => { window.clearTimeout(timer); reject(new Error('Uydu parçası yüklenemedi.')); };
      image.src = url;
    });
    void (async () => {
      if (!context) throw new Error('Harita çizimi desteklenmiyor.');
      if (coords.z === 13 && cachedParent(coords.x, coords.y)) {
        context.drawImage(await loadLocal(coords.x, coords.y), 0, 0, 256, 256);
        return;
      }
      const url = `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/GoogleMapsCompatible/${coords.z}/${coords.y}/${coords.x}.jpg`;
      try {
        context.drawImage(await load(url), 0, 0, 256, 256);
      } catch (error) {
        const x = Math.floor(coords.x / 2), y = Math.floor(coords.y / 2);
        if (coords.z !== 14 || !cachedParent(x, y)) throw error;
        const parent = await loadLocal(x, y);
        context.drawImage(parent, (coords.x % 2) * 128, (coords.y % 2) * 128, 128, 128, 0, 0, 256, 256);
        canvas.dataset.reducedDetail = 'true';
      }
    })().then(() => done(undefined, canvas), (error: unknown) =>
      done(error instanceof Error ? error : new Error('Uydu görüntüsü yüklenemedi.'), canvas));
    return canvas;
  }
}
