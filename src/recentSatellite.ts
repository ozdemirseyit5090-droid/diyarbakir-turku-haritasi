import type * as L from 'leaflet';

const collection = 'C2021957295-LPCLOUD'; // NASA HLS Sentinel-2 S30 v2.0
export const recentAttribution = '<a href="https://www.earthdata.nasa.gov/">NASA Earthdata</a> · <a href="https://doi.org/10.5067/HLS/HLSS30.002">HLS S30</a> · Copernicus Sentinel-2';

type Scene = { time_start?: string; cloud_cover?: string };

// Fixed public atlas areas keep a visitor's GPS coordinates out of catalog queries.
const regions = [
  { id: 'city', lat: 37.9066, lng: 40.235, bbox: '40.10,37.80,40.40,38.02', extent: [40.10, 37.80, 40.40, 38.02] },
  { id: 'karacadag', lat: 37.6868, lng: 39.9694, bbox: '39.85,37.57,40.09,37.80', extent: [39.85, 37.57, 40.09, 37.80] },
];
export function satelliteRegion(center: L.LatLng) {
  const distance = (r: typeof regions[number]) => (r.lat - center.lat) ** 2 + ((r.lng - center.lng) * .8) ** 2;
  const region = distance(regions[0]!) <= distance(regions[1]!) ? regions[0]! : regions[1]!;
  const [west, south, east, north] = region.extent;
  return center.lng >= west! && center.lng <= east! && center.lat >= south! && center.lat <= north! ? region : null;
}

/** Find the newest available observation around the map centre. */
export async function findRecentSatellite(center: L.LatLng, signal: AbortSignal) {
  const region = satelliteRegion(center);
  if (!region) throw new Error('Son çekim atlas bölgesi dışında.');
  const end = new Date();
  const start = new Date(end.getTime() - 30 * 86400000);
  const search = new URL('https://cmr.earthdata.nasa.gov/search/granules.json');
  for (const [key, value] of Object.entries({ collection_concept_id: collection,
    point: `${region.lng},${region.lat}`, temporal: `${start.toISOString()}/${end.toISOString()}`,
    sort_key: '-start_date', page_size: '30' })) search.searchParams.set(key, value);
  const response = await fetch(search, { signal });
  if (!response.ok) throw new Error('Uydu çekimleri sorgulanamadı.');
  const data = await response.json() as { feed?: { entry?: Scene[] } };
  const scenes = (data.feed?.entry ?? []).filter((scene) => scene.time_start && Number.isFinite(Date.parse(scene.time_start)));
  const scene = scenes.find((item) => item.cloud_cover !== undefined && Number(item.cloud_cover) <= 60) ?? scenes[0];
  if (!scene?.time_start) throw new Error('Son 30 günde çekim bulunamadı.');
  const date = new Date(scene.time_start).toISOString().slice(0, 10);
  const params = new URLSearchParams({ collection_concept_id: collection,
    bounding_box: region.bbox,
    temporal: `${date}T00:00:00Z/${date}T23:59:59Z`, assets_regex: 'B[0-9][0-9A-Za-z]',
    color_formula: 'Gamma RGB 3.5 Saturation 1.2 Sigmoidal RGB 15 0.35', sort_key: '-start_date',
    exitwhenfull: 'true', skipcovered: 'true', tilesize: '256' });
  for (const band of ['B04', 'B03', 'B02']) params.append('assets', band);
  return { date, url: `https://openveda.cloud/api/titiler-cmr/rasterio/tiles/WebMercatorQuad/{z}/{x}/{y}?${params}` };
}
