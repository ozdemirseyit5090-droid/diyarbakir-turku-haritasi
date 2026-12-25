import * as L from 'leaflet';
import type { Feature, FeatureCollection, LineString, Point, Polygon } from 'geojson';

type StreetProperties = { kind: string; name?: string; class?: string };
type StreetFeature = Feature<LineString | Point | Polygon, StreetProperties>;
type IndexedFeature = { feature: StreetFeature; bounds: [number, number, number, number] };
const extent = L.latLngBounds([37.875, 40.210], [37.935, 40.270]);
let atlasPromise: Promise<IndexedFeature[]> | null = null;

function loadAtlas(): Promise<IndexedFeature[]> {
  if (!atlasPromise) {
    const files = Array.from({ length: 16 }, (_, i) =>
      `${import.meta.env.BASE_URL}data/street-atlas/${Math.floor(i / 4)}-${i % 4}.json`);
    atlasPromise = Promise.all(files.map(async (url) => {
      const response = await fetch(url);
      if (!response.ok) throw new Error('Yerel sokak verisi yüklenemedi.');
      return await response.json() as FeatureCollection<LineString | Point | Polygon, StreetProperties>;
    })).then((chunks) => chunks.flatMap((chunk) => chunk.features.map((feature) => {
      const points = feature.geometry.type === 'Point' ? [feature.geometry.coordinates]
        : feature.geometry.type === 'Polygon' ? feature.geometry.coordinates.flat() : feature.geometry.coordinates;
      let west = Infinity, south = Infinity, east = -Infinity, north = -Infinity;
      for (const [lon, lat] of points) {
        if (lon === undefined || lat === undefined) continue;
        west = Math.min(west, lon); east = Math.max(east, lon);
        south = Math.min(south, lat); north = Math.max(north, lat);
      }
      return { feature, bounds: [west, south, east, north] as [number, number, number, number] };
    })));
    atlasPromise = atlasPromise.catch((error: unknown) => { atlasPromise = null; throw error; });
  }
  return atlasPromise;
}

export function preloadStreetAtlas() {
  void loadAtlas().catch(() => {});
}

/** Render an offline OSM tile for the native Leaflet image layer. */
export async function streetFallbackUrl(coords: L.Coords): Promise<string> {
  const crs = L.CRS.EPSG3857;
  const origin = L.point(coords.x * 256, coords.y * 256);
  const bounds = L.latLngBounds(crs.pointToLatLng(origin.add([0, 256]), coords.z),
    crs.pointToLatLng(origin.add([256, 0]), coords.z));
  if (!extent.overlaps(bounds)) throw new Error('Yerel harita kapsamı dışında.');
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Harita çizimi desteklenmiyor.');
  drawAtlas(context, await loadAtlas(), coords, bounds);
  return canvas.toDataURL('image/png');
}

function project(point: number[], zoom: number, origin: L.Point): L.Point {
  return L.CRS.EPSG3857.latLngToPoint(L.latLng(point[1]!, point[0]!), zoom).subtract(origin);
}

function drawAtlas(ctx: CanvasRenderingContext2D, features: IndexedFeature[], coords: L.Coords, bounds: L.LatLngBounds) {
  const origin = L.point(coords.x * 256, coords.y * 256);
  const nw = project([extent.getWest(), extent.getNorth()], coords.z, origin);
  const se = project([extent.getEast(), extent.getSouth()], coords.z, origin);
  ctx.save();
  ctx.beginPath(); ctx.rect(nw.x, nw.y, se.x - nw.x, se.y - nw.y); ctx.clip();
  ctx.fillStyle = '#ede9dd'; ctx.fillRect(0, 0, 256, 256);
  const visible = features.filter(({ bounds: b }) => b[0] <= bounds.getEast() && b[2] >= bounds.getWest()
    && b[1] <= bounds.getNorth() && b[3] >= bounds.getSouth());
  const draw = (item: IndexedFeature, fill?: string, stroke?: string, width = 1) => {
    const geometry = item.feature.geometry;
    if (geometry.type === 'Point') return;
    const rings = geometry.type === 'Polygon' ? geometry.coordinates : [geometry.coordinates];
    ctx.beginPath();
    for (const ring of rings) {
      ring.forEach((position, index) => {
        const p = project(position, coords.z, origin);
        if (index === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y);
      });
      if (geometry.type === 'Polygon') ctx.closePath();
    }
    if (fill && geometry.type === 'Polygon') { ctx.fillStyle = fill; ctx.fill('evenodd'); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
  };
  for (const item of visible) {
    const kind = item.feature.properties.kind;
    if (kind === 'green') draw(item, '#d4dfbd', '#c2d1aa', .5);
    if (kind === 'water') draw(item, '#a9cddd', '#8bb8cd', .7);
  }
  if (coords.z >= 15) for (const item of visible) {
    if (item.feature.properties.kind === 'building') draw(item, '#d7c9b7', '#bbaa96', .7);
  }
  for (const item of visible) {
    const kind = item.feature.properties.kind;
    if (kind === 'stream') draw(item, undefined, '#8bb8cd', 1.6);
    if (kind === 'rail') draw(item, undefined, '#a29888', 1.5);
  }
  const roads = visible.filter((item) => item.feature.properties.kind === 'road');
  const major = (item: IndexedFeature) => /^(motorway|trunk|primary|secondary|tertiary)/.test(item.feature.properties.class ?? '');
  for (const item of roads) {
    if (coords.z < 12 && !major(item)) continue;
    const width = major(item) ? Math.max(2, (coords.z - 10) * .75) : Math.max(.7, (coords.z - 11) * .55);
    draw(item, undefined, '#c4b8a1', width + 1.5);
  }
  for (const item of roads) {
    if (coords.z < 12 && !major(item)) continue;
    const width = major(item) ? Math.max(2, (coords.z - 10) * .75) : Math.max(.7, (coords.z - 11) * .55);
    draw(item, undefined, major(item) ? '#f5d999' : '#fffdf6', width);
  }
  const occupied: [number, number, number, number][] = [];
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '600 11px sans-serif';
  for (const item of visible) {
    const { kind, name } = item.feature.properties;
    const geometry = item.feature.geometry;
    if (!name || !(kind === 'label' || (kind === 'road' && coords.z >= 15 && geometry.type === 'LineString'))) continue;
    const position = geometry.type === 'Point' ? geometry.coordinates
      : geometry.type === 'LineString' ? geometry.coordinates[Math.floor(geometry.coordinates.length / 2)] : undefined;
    if (!position) continue;
    const p = project(position, coords.z, origin);
    const w = ctx.measureText(name).width + 8;
    if (p.x < w / 2 || p.x > 256 - w / 2 || p.y < 9 || p.y > 247) continue;
    const box: [number, number, number, number] = [p.x - w / 2, p.y - 8, p.x + w / 2, p.y + 8];
    if (occupied.some((b) => box[0] < b[2] && box[2] > b[0] && box[1] < b[3] && box[3] > b[1])) continue;
    occupied.push(box);
    ctx.lineWidth = 3; ctx.strokeStyle = '#faf7ee'; ctx.strokeText(name, p.x, p.y);
    ctx.fillStyle = '#555447'; ctx.fillText(name, p.x, p.y);
  }
  ctx.restore();
}

/** Local OSM vectors cover central Diyarbakır. Outside that area use standard OSM tiles. */
export class LocalStreetLayer extends L.GridLayer {
  protected createTile(coords: L.Coords, done: L.DoneCallback): HTMLElement {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 256;
    const origin = L.point(coords.x * 256, coords.y * 256);
    const crs = L.CRS.EPSG3857;
    const bounds = L.latLngBounds(crs.pointToLatLng(origin.add([0, 256]), coords.z),
      crs.pointToLatLng(origin.add([256, 0]), coords.z));
    const intersects = extent.overlaps(bounds);
    const context = canvas.getContext('2d');
    const raster = (): Promise<void> => new Promise((resolve, reject) => {
      const image = new Image();
      const timer = window.setTimeout(() => {
        image.onload = image.onerror = null;
        reject(new Error('Sokak haritası bağlantısı zaman aşımına uğradı.'));
      }, 6000);
      image.onload = () => { window.clearTimeout(timer); context?.drawImage(image, 0, 0, 256, 256); resolve(); };
      image.onerror = () => { window.clearTimeout(timer); reject(new Error('Sokak haritası parçası yüklenemedi.')); };
      image.src = `https://tile.openstreetmap.org/${coords.z}/${coords.x}/${coords.y}.png`;
    });
    void (async () => {
      if (!context) throw new Error('Harita çizimi desteklenmiyor.');
      if (intersects) {
        const features = await loadAtlas();
        drawAtlas(context, features, coords, bounds);
        canvas.dataset.localDrawn = 'true';
      }
      try {
        await raster();
        delete canvas.dataset.localDrawn;
      } catch (error) {
        if (!intersects) throw error;
      }
    })().then(() => done(undefined, canvas), (error: unknown) =>
      done(error instanceof Error ? error : new Error('Sokak haritası yüklenemedi.'), canvas));
    return canvas;
  }
}
