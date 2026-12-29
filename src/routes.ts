import type { FeatureCollection, LineString, Position } from 'geojson';
import type { Place } from './data';

type WalkingFeature = {
  type: 'Feature';
  properties: { fromPlace?: string; toPlace?: string; routedDistanceMeters?: number; routedDurationSeconds?: number };
  geometry: { type: string; coordinates: number[][] };
};

export type WalkingNetwork = FeatureCollection<LineString, Record<string, unknown>> & {
  features: WalkingFeature[];
  metadata?: { sourceTimestamp?: string; featureCount?: number; source?: string; license?: string };
};

export type RouteResult = {
  coordinates: Position[];
  distanceMeters: number;
  durationMinutes: number;
  graphSourceTime?: string;
  maxAccessGapMeters?: number;
  accessSegments?: Position[][];
};

export type RouteMode = 'walking' | 'driving';

type Neighbor = { id: string; weight: number };
type WalkingGraph = { adjacency: Map<string, Neighbor[]>; coordinates: Map<string, [number, number]> };
export type RoutePoint = Pick<Place, 'coordinates' | 'shortName'>;
const EARTH_RADIUS = 6_371_000;
// A stop can only join the walking graph when its sourced point is close to a
// mapped path. Longer straight connectors can cut across blocks or waterways.
const MAX_SNAP_DISTANCE_METERS = 100;

function coordinateKey(lon: number, lat: number): string {
  return `${lon.toFixed(6)},${lat.toFixed(6)}`;
}

function distanceMeters(a: [number, number], b: [number, number]): number {
  const toRad = (degrees: number) => degrees * Math.PI / 180;
  const [lon1, lat1] = a;
  const [lon2, lat2] = b;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS * Math.asin(Math.sqrt(h));
}

function buildGraph(network: WalkingNetwork): WalkingGraph {
  const adjacency = new Map<string, Neighbor[]>();
  const coordinates = new Map<string, [number, number]>();

  const addEdge = (a: [number, number], b: [number, number]) => {
    const aKey = coordinateKey(a[0], a[1]);
    const bKey = coordinateKey(b[0], b[1]);
    const weight = distanceMeters(a, b);
    if (!Number.isFinite(weight) || weight < 0.25) return;
    coordinates.set(aKey, a);
    coordinates.set(bKey, b);
    if (!adjacency.has(aKey)) adjacency.set(aKey, []);
    if (!adjacency.has(bKey)) adjacency.set(bKey, []);
    adjacency.get(aKey)?.push({ id: bKey, weight });
    adjacency.get(bKey)?.push({ id: aKey, weight });
  };

  for (const feature of network.features) {
    if (feature.geometry.type !== 'LineString') continue;
    const coords = feature.geometry.coordinates as number[][];
    for (let i = 0; i < coords.length - 1; i++) {
      const a = coords[i];
      const b = coords[i + 1];
      if (!a || !b || a.length < 2 || b.length < 2) continue;
      addEdge([Number(a[0]), Number(a[1])], [Number(b[0]), Number(b[1])]);
    }
  }
  return { adjacency, coordinates };
}

class MinHeap {
  private items: { id: string; score: number }[] = [];
  get size() { return this.items.length; }
  push(item: { id: string; score: number }) {
    this.items.push(item);
    let index = this.items.length - 1;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if ((this.items[parent]?.score ?? 0) <= item.score) break;
      this.items[index] = this.items[parent]!;
      index = parent;
    }
    this.items[index] = item;
  }
  pop(): { id: string; score: number } | undefined {
    const first = this.items[0];
    const last = this.items.pop();
    if (!first || !last || this.items.length === 0) return first;
    let index = 0;
    while (true) {
      const left = index * 2 + 1;
      const right = left + 1;
      let child = left;
      if (right < this.items.length && (this.items[right]?.score ?? Infinity) < (this.items[left]?.score ?? Infinity)) child = right;
      if (child >= this.items.length || (this.items[child]?.score ?? Infinity) >= last.score) break;
      this.items[index] = this.items[child]!;
      index = child;
    }
    this.items[index] = last;
    return first;
  }
}

function closestNode(graph: WalkingGraph, coordinate: [number, number], maxDistanceMeters = MAX_SNAP_DISTANCE_METERS): { id: string; gap: number } {
  let nearestId = '';
  let nearestGap = Infinity;
  for (const [id, nodeCoordinate] of graph.coordinates) {
    const gap = distanceMeters(coordinate, nodeCoordinate);
    if (gap < nearestGap) {
      nearestGap = gap;
      nearestId = id;
    }
  }
  if (!nearestId || nearestGap > maxDistanceMeters) {
    throw new Error('Bu durak yaya ağı kapsamının dışında; burada güvenilir bir sokak rotası çizilemiyor.');
  }
  return { id: nearestId, gap: nearestGap };
}

function aStar(graph: WalkingGraph, start: string, goal: string): string[] {
  const frontier = new MinHeap();
  const cameFrom = new Map<string, string>();
  const costs = new Map<string, number>([[start, 0]]);
  const startPoint = graph.coordinates.get(start);
  const goalPoint = graph.coordinates.get(goal);
  if (!startPoint || !goalPoint) throw new Error('Rota noktası bulunamadı.');

  frontier.push({ id: start, score: distanceMeters(startPoint, goalPoint) });
  const visited = new Set<string>();

  while (frontier.size) {
    const current = frontier.pop()?.id;
    if (!current || visited.has(current)) continue;
    if (current === goal) {
      const path = [goal];
      let cursor = goal;
      while (cursor !== start) {
        const parent = cameFrom.get(cursor);
        if (!parent) throw new Error('Yaya ağı üzerinde bu iki durak arasında bağlantı bulunamadı.');
        path.push(parent);
        cursor = parent;
      }
      return path.reverse();
    }
    visited.add(current);
    for (const edge of graph.adjacency.get(current) ?? []) {
      const nextCost = (costs.get(current) ?? Infinity) + edge.weight;
      if (nextCost >= (costs.get(edge.id) ?? Infinity)) continue;
      costs.set(edge.id, nextCost);
      cameFrom.set(edge.id, current);
      const point = graph.coordinates.get(edge.id);
      if (point) frontier.push({ id: edge.id, score: nextCost + distanceMeters(point, goalPoint) });
    }
  }
  throw new Error('Yaya ağı üzerinde bu iki durak arasında bağlantı bulunamadı.');
}

export function calculateWalkingRoute(network: WalkingNetwork, stops: RoutePoint[], hasLiveLocationStart = false): RouteResult {
  if (stops.length < 2) throw new Error('Yürüyüş rotası için en az iki durak seçin.');
  const graph = buildGraph(network);
  if (!graph.coordinates.size) throw new Error('Yaya ağı verisi kullanılamıyor.');
  const coordinates: Position[] = [];
  let totalMeters = 0;
  let maxAccessGapMeters = 0;

  for (let i = 0; i < stops.length - 1; i++) {
    const startPlace = stops[i];
    const endPlace = stops[i + 1];
    if (!startPlace || !endPlace) continue;
    const startCoordinate: [number, number] = [startPlace.coordinates[1], startPlace.coordinates[0]];
    const endCoordinate: [number, number] = [endPlace.coordinates[1], endPlace.coordinates[0]];
    const start = closestNode(graph, startCoordinate, i === 0 && hasLiveLocationStart ? 40 : MAX_SNAP_DISTANCE_METERS);
    const end = closestNode(graph, endCoordinate);
    maxAccessGapMeters = Math.max(maxAccessGapMeters, start.gap, end.gap);
    const path = aStar(graph, start.id, end.id);
    const leg = path.map((id) => graph.coordinates.get(id)).filter((point): point is [number, number] => Boolean(point));
    if (leg.length < 2) throw new Error('Bu duraklar arasında çizilebilir bir yol bulunamadı.');
    // Draw only mapped edges. A straight connector to a stop may cross a
    // building, river or private land.
    const line: Position[] = leg;
    for (let j = 0; j < line.length - 1; j++) {
      const a = line[j];
      const b = line[j + 1];
      if (a && b) totalMeters += distanceMeters([Number(a[0]), Number(a[1])], [Number(b[0]), Number(b[1])]);
    }
    coordinates.push(...(coordinates.length ? line.slice(1) : line));
  }

  return {
    coordinates,
    distanceMeters: totalMeters,
    durationMinutes: totalMeters / 1.2 / 60,
    graphSourceTime: network.metadata?.sourceTimestamp,
    maxAccessGapMeters,
  };
}

type FootRouteResponse = {
  code?: string;
  message?: string;
  routes?: { distance: number; duration: number; geometry: { coordinates: Position[] } }[];
  waypoints?: { distance?: number; location?: Position }[];
};

export async function calculateRoutedFootRoute(stops: RoutePoint[], signal: AbortSignal): Promise<RouteResult> {
  if (stops.length < 2) throw new Error('Yürüyüş rotası için en az iki durak seçin.');
  if (stops.length > 10) throw new Error('Yürüyüş rotasına en fazla 10 durak eklenebilir.');
  const coordinates = stops.map((place) => `${place.coordinates[1]},${place.coordinates[0]}`).join(';');
  const url = `https://routing.openstreetmap.de/routed-foot/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=false`;
  let response: Response;
  try {
    response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new Error('Yaya rota servisine ulaşılamadı. Biraz sonra yeniden deneyin.');
  }
  if (!response.ok) throw new Error(`Yaya rota servisi yanıt vermedi (${response.status}).`);
  const data = await response.json() as FootRouteResponse;
  const route = data.routes?.[0];
  if (data.code !== 'Ok' || !route?.geometry?.coordinates?.length) {
    throw new Error('routing.openstreetmap.de routed-foot üzerinde bu duraklar arasında yaya rotası bulunamadı.');
  }
  const waypoints = data.waypoints ?? [];
  const maxAccessGapMeters = Math.max(0, ...waypoints.map((point) => point.distance ?? 0));
  if (maxAccessGapMeters > 250) throw new Error('Bir durak yaya ağından 250 metreden fazla uzakta; yanlış bağlantı çizmemek için rota oluşturulmadı.');
  const accessSegments = waypoints.flatMap((waypoint, index) => {
    const stop = stops[index];
    if (!stop || !waypoint.location || (waypoint.distance ?? 0) < 15) return [];
    return [[[stop.coordinates[1], stop.coordinates[0]], waypoint.location] as Position[]];
  });
  return {
    coordinates: route.geometry.coordinates,
    distanceMeters: route.distance,
    durationMinutes: route.duration / 60,
    maxAccessGapMeters,
    accessSegments,
  };
}

type OsrmRouteResponse = {
  code?: string;
  message?: string;
  routes?: { distance: number; duration: number; geometry: { coordinates: Position[] } }[];
  waypoints?: { distance?: number }[];
};

export async function calculateDrivingRoute(stops: RoutePoint[], signal: AbortSignal): Promise<RouteResult> {
  if (stops.length < 2) throw new Error('Otomobil rotası için en az iki durak seçin.');
  if (stops.length > 10) throw new Error('Otomobil rotasına en fazla 10 durak eklenebilir.');
  const coordinates = stops.map((place) => `${place.coordinates[1]},${place.coordinates[0]}`).join(';');
  const url = `https://router.project-osrm.org/route/v1/driving/${coordinates}?overview=full&geometries=geojson&steps=false`;
  let response: Response;
  try {
    response = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  } catch (error) {
    if (signal.aborted) throw error;
    throw new Error('Otomobil yol servisine ulaşılamadı. Biraz sonra yeniden deneyin.');
  }
  if (!response.ok) throw new Error(`Otomobil rota servisi yanıt vermedi (${response.status}).`);
  const data = await response.json() as OsrmRouteResponse;
  const route = data.routes?.[0];
  if (data.code !== 'Ok' || !route?.geometry?.coordinates?.length) {
    throw new Error('Seçilen duraklar arasında OpenStreetMap yol ağı üzerinde otomobil rotası bulunamadı.');
  }
  const farthestSnap = Math.max(0, ...(data.waypoints ?? []).map((waypoint) => waypoint.distance ?? 0));
  if (farthestSnap > 150) {
    throw new Error('Bir durak araç yolundan 150 metreden daha uzakta kalıyor. Yanlış güzergâh çizmemek için rota oluşturulmadı.');
  }
  return {
    coordinates: route.geometry.coordinates,
    distanceMeters: route.distance,
    durationMinutes: route.duration / 60,
  };
}

export function geoJsonRoute(result: RouteResult): FeatureCollection<LineString> {
  return {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: result.coordinates } }],
  };
}
