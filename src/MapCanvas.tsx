import { useEffect, useRef, useState } from 'react';
import * as L from 'leaflet';
import type { FeatureCollection, LineString } from 'geojson';
import type { CategoryCode, Place } from './data';
import { categoryInfo } from './data';
import type { RouteResult, WalkingNetwork } from './routes';

type Props = {
  places: Place[];
  selectedId: string;
  filter: CategoryCode | 'all';
  route: RouteResult | null;
  routeColor?: string;
  routeStopIds: string[];
  network: WalkingNetwork | null;
  userPosition: [number, number] | null;
  onSelect: (place: Place) => void;
};

export function MapCanvas({ places, selectedId, filter, route, routeColor, routeStopIds, network, userPosition, onSelect }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const switchLayerRef = useRef<((layer: 'streets' | 'satellite') => void) | null>(null);
  const retryLayerRef = useRef<(() => void) | null>(null);
  const markerLayersRef = useRef<Map<string, L.Marker>>(new Map());
  const routeLayerRef = useRef<L.GeoJSON | null>(null);
  const fallbackLayerRef = useRef<L.GeoJSON | null>(null);
  const userMarkerRef = useRef<L.CircleMarker | null>(null);
  const hadUserPositionRef = useRef(false);
  const previousSelectionRef = useRef<string | null>(null);
  const callbackRef = useRef(onSelect);
  const [mapStatus, setMapStatus] = useState<'loading' | 'online' | 'fallback'>('loading');
  const [baseLayer, setBaseLayer] = useState<'streets' | 'satellite'>('satellite');
  const [showNetwork, setShowNetwork] = useState(false);
  const [showPlaces, setShowPlaces] = useState(true);

  useEffect(() => { callbackRef.current = onSelect; }, [onSelect]);

  useEffect(() => {
    if (!hostRef.current || mapRef.current) return;
    const map = L.map(hostRef.current, {
      center: [37.9066, 40.235],
      zoom: 13,
      minZoom: 11,
      maxZoom: 19,
      zoomControl: false,
      scrollWheelZoom: false,
      preferCanvas: true,
    });
    L.control.zoom({ position: 'topright' }).addTo(map);
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap katkıda bulunanları</a> · ODbL',
      updateWhenIdle: true,
    });
    const imagery = L.tileLayer('https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/GoogleMapsCompatible/{z}/{y}/{x}.jpg', {
      maxNativeZoom: 14,
      maxZoom: 19,
      attribution: '<a href="https://cloudless.eox.at">EOxCloudless</a> by <a href="https://eox.at">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2025) · <a href="https://cloudless.eox.at/license-non-commercial">CC BY-NC-SA 4.0</a>',
      updateWhenIdle: true,
    });
    const remoteTileUrl = imagery.getTileUrl.bind(imagery);
    imagery.getTileUrl = (coords: L.Coords) => {
      const cityTile = coords.x >= 5010 && coords.x <= 5012 && coords.y >= 3161 && coords.y <= 3163;
      const mountainTile = coords.x >= 5004 && coords.x <= 5006 && coords.y >= 3167 && coords.y <= 3169;
      if (coords.z === 13 && (cityTile || mountainTile)) {
        return `${import.meta.env.BASE_URL}data/satellite/13/${coords.x}/${coords.y}.jpg`;
      }
      return remoteTileUrl(coords);
    };
    imagery.addTo(map);

    let activeLayer: L.TileLayer = imagery;
    let errors = 0;
    let hasLoadedTile = false;
    let statusTimer: number | undefined;
    const waitForVisibleLayer = () => {
      if (statusTimer) window.clearTimeout(statusTimer);
      statusTimer = window.setTimeout(() => {
        if (!hasLoadedTile) setMapStatus('fallback');
      }, 5000);
    };
    const onTileLoad = (event: L.TileEvent) => {
      if (event.target !== activeLayer) return;
      hasLoadedTile = true;
      if (statusTimer) window.clearTimeout(statusTimer);
      setMapStatus('online');
    };
    const onTileError = (event: L.TileErrorEvent) => {
      if (event.target !== activeLayer) return;
      // Reuse the local parent image when a higher zoom tile is unavailable.
      if (activeLayer === imagery && event.coords.z > 13 && event.tile instanceof HTMLImageElement && !event.tile.dataset.localFallback) {
        const scale = 2 ** (event.coords.z - 13);
        const x = Math.floor(event.coords.x / scale);
        const y = Math.floor(event.coords.y / scale);
        const cached = (x >= 5010 && x <= 5012 && y >= 3161 && y <= 3163) || (x >= 5004 && x <= 5006 && y >= 3167 && y <= 3169);
        if (cached) {
          const tile = event.tile;
          tile.dataset.localFallback = 'true';
          const parent = new Image();
          parent.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = 256;
            const context = canvas.getContext('2d');
            if (!context) return;
            const size = 256 / scale;
            context.drawImage(parent, (event.coords.x % scale) * size, (event.coords.y % scale) * size, size, size, 0, 0, 256, 256);
            tile.src = canvas.toDataURL('image/jpeg');
          };
          parent.src = `${import.meta.env.BASE_URL}data/satellite/13/${x}/${y}.jpg`;
          return;
        }
      }
      errors++;
      if (errors >= 3 && !hasLoadedTile) setMapStatus('fallback');
    };
    const onLoading = (event: L.LeafletEvent) => {
      if (event.target !== activeLayer) return;
      errors = 0;
      hasLoadedTile = false;
      setMapStatus('loading');
      waitForVisibleLayer();
    };
    tiles.on('tileload', onTileLoad).on('tileerror', onTileError).on('loading', onLoading);
    imagery.on('tileload', onTileLoad).on('tileerror', onTileError).on('loading', onLoading);
    const switchLayer = (next: L.TileLayer) => {
      if (next === activeLayer) return;
      map.removeLayer(activeLayer);
      activeLayer = next;
      errors = 0;
      hasLoadedTile = false;
      setMapStatus('loading');
      next.addTo(map);
      waitForVisibleLayer();
    };
    switchLayerRef.current = (layer) => switchLayer(layer === 'streets' ? tiles : imagery);
    retryLayerRef.current = () => { activeLayer.redraw(); };
    waitForVisibleLayer();

    mapRef.current = map;
    const invalidateTimer = window.setTimeout(() => map.invalidateSize(), 60);
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => map.invalidateSize());
    resizeObserver?.observe(hostRef.current);
    return () => {
      window.clearTimeout(invalidateTimer);
      resizeObserver?.disconnect();
      if (statusTimer) window.clearTimeout(statusTimer);
      tiles.off('tileload', onTileLoad).off('tileerror', onTileError).off('loading', onLoading);
      imagery.off('tileload', onTileLoad).off('tileerror', onTileError).off('loading', onLoading);
      map.remove();
      mapRef.current = null;
      switchLayerRef.current = null;
      retryLayerRef.current = null;
      markerLayersRef.current.clear();
      fallbackLayerRef.current = null;
      routeLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (map) switchLayerRef.current?.(baseLayer);
  }, [baseLayer]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markerLayersRef.current.forEach((marker) => marker.remove());
    markerLayersRef.current.clear();
    if (!showPlaces) return;
    for (const place of places) {
      const isRouteStop = routeStopIds.includes(place.id);
      if (filter !== 'all' && place.category !== filter && !isRouteStop) continue;
      const category = categoryInfo[place.category];
      const marker = L.marker(place.coordinates, {
        zIndexOffset: place.id === selectedId ? 1000 : isRouteStop ? 500 : 0,
        icon: L.divIcon({
          className: 'diturkat-pin-wrap',
          html: `<span class="diturkat-pin ${place.id === selectedId ? 'is-selected' : ''} ${isRouteStop ? 'is-route-stop' : ''}" style="--pin-color:${isRouteStop ? '#3278c8' : category.color}"><i></i></span>`,
          iconSize: [28, 36],
          iconAnchor: [14, 31],
        }),
        title: place.name,
        alt: `${place.name} · ${category.title}`,
        keyboard: true,
      });
      marker.on('click', () => callbackRef.current(place));
      marker.bindTooltip(place.name, { direction: 'top', offset: [0, -18], className: 'map-tooltip' });
      marker.addTo(map);
      markerLayersRef.current.set(place.id, marker);
    }
  }, [places, filter, selectedId, routeStopIds, showPlaces]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    userMarkerRef.current?.remove();
    userMarkerRef.current = null;
    if (!userPosition) {
      hadUserPositionRef.current = false;
      return;
    }
    const marker = L.circleMarker(userPosition, {
      radius: 8,
      color: '#ffffff',
      weight: 3,
      fillColor: '#2876d0',
      fillOpacity: 1,
      bubblingMouseEvents: false,
    });
    marker.bindTooltip('Konumunuz · yalnızca bu oturumda gösteriliyor', { direction: 'top', className: 'map-tooltip' });
    marker.addTo(map);
    userMarkerRef.current = marker;
    if (!hadUserPositionRef.current) map.panTo(userPosition, { animate: true, duration: 0.35 });
    hadUserPositionRef.current = true;
    return () => { marker.remove(); };
  }, [userPosition]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    fallbackLayerRef.current?.remove();
    fallbackLayerRef.current = null;
    if (mapStatus === 'fallback' && network?.features?.length) {
      const fallback = L.geoJSON(network as unknown as FeatureCollection, {
        style: () => ({ color: '#ad9b7c', weight: 2.2, opacity: 0.8, lineCap: 'round' }),
        interactive: false,
      });
      fallback.addTo(map);
      fallbackLayerRef.current = fallback;
    }
  }, [mapStatus, network]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !showNetwork || !network?.features.length) return;
    const layer = L.geoJSON(network as unknown as FeatureCollection, {
      style: { color: '#f5ca59', weight: 2, opacity: 0.85 },
      interactive: false,
    }).addTo(map);
    return () => { layer.remove(); };
  }, [showNetwork, network]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    routeLayerRef.current?.remove();
    routeLayerRef.current = null;
    if (!route || route.coordinates.length < 2) return;
    const data = {
      type: 'FeatureCollection',
      features: [{ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: route.coordinates } }],
    } as FeatureCollection<LineString>;
    const layer = L.geoJSON(data, {
      style: { color: routeColor ?? '#c05d3c', weight: 5, opacity: 0.92, lineCap: 'round', lineJoin: 'round' },
    }).addTo(map);
    routeLayerRef.current = layer;
    const bounds = layer.getBounds();
    if (bounds.isValid()) map.fitBounds(bounds.pad(0.15), { maxZoom: 16, animate: true });
    return () => { layer.remove(); };
  }, [route, routeColor]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const selected = places.find((place) => place.id === selectedId);
    const changed = previousSelectionRef.current !== selectedId;
    previousSelectionRef.current = selectedId;
    if (!selected || (route && (!changed || map.getBounds().contains(selected.coordinates)))) return;
    // Long pans can leave the viewport between distant regions while tiles
    // load. Reframe immediately when moving between the city and Karacadağ.
    if (map.getCenter().distanceTo(selected.coordinates) > 5000) {
      map.setView(selected.coordinates, selected.category === 'DOG' ? 13 : 15, { animate: false });
    } else {
      map.panTo(selected.coordinates, { animate: true, duration: 0.4 });
    }
  }, [selectedId, places, route]);

  return (
    <div className="map-workbench">
      <div className="map-layer-switch" role="group" aria-label="Harita görünümü">
        <button type="button" aria-pressed={baseLayer === 'streets'} onClick={() => setBaseLayer('streets')}>Sokak haritası</button>
        <button type="button" aria-pressed={baseLayer === 'satellite'} onClick={() => setBaseLayer('satellite')}>Uydu görüntüsü</button>
        <button type="button" disabled={!places.length} onClick={() => {
          const map = mapRef.current;
          if (map && places.length) map.fitBounds(L.latLngBounds(places.map((place) => place.coordinates)).pad(0.12), { maxZoom: 15 });
        }}>Durakları göster</button>
        <button type="button" disabled={!places.some((place) => place.id === selectedId)} onClick={() => {
          const selected = places.find((place) => place.id === selectedId);
          if (selected) mapRef.current?.setView(selected.coordinates, selected.category === 'DOG' ? 13 : 15);
        }}>Seçili durağa git</button>
        {userPosition && <button type="button" onClick={() => mapRef.current?.setView(userPosition, 15)}>Konumuma git</button>}
      </div>
      <div className="map-layer-switch" role="group" aria-label="CBS katmanları">
        <label><input type="checkbox" checked={showPlaces} onChange={(event) => setShowPlaces(event.target.checked)} /> Kültür durakları</label>
        <label><input type="checkbox" checked={showNetwork && !!network} disabled={!network} onChange={(event) => setShowNetwork(event.target.checked)} /> OSM yaya ağı</label>
      </div>
    <div className="map-frame" aria-label="Diyarbakır etkileşimli kültür atlası">
      <div ref={hostRef} className={`map-canvas ${baseLayer === 'satellite' ? 'satellite-active' : ''}`} role="region" aria-label="Diyarbakır haritası. Haritaya alternatif olarak yer listesi de kullanılabilir." />
      <div className={`map-network-badge ${mapStatus === 'fallback' ? 'is-fallback' : ''}`} aria-live="polite">
        <span className="network-dot" />
        {mapStatus === 'fallback' ? 'Harita altlığı yüklenemedi' : mapStatus === 'loading' ? 'Harita hazırlanıyor' : baseLayer === 'satellite' ? 'Uydu mozaiği · 2025' : 'Sokak haritası · Diyarbakır'}
      </div>
      {mapStatus === 'fallback' && <div className="map-offline-note" role="status">Harita altlığı yüklenemedi. Duraklar ve yerel rotalar kullanılabilir. <button type="button" onClick={() => retryLayerRef.current?.()}>Yeniden dene</button> {baseLayer === 'satellite' && <button type="button" onClick={() => setBaseLayer('streets')}>Sokak haritasına geç</button>}</div>}
    </div>
      {baseLayer === 'satellite' && <p className="map-satellite-credit"><a href="https://cloudless.eox.at" target="_blank" rel="noopener noreferrer">EOxCloudless</a> by <a href="https://eox.at" target="_blank" rel="noopener noreferrer">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2025) · <a href="https://cloudless.eox.at/license-non-commercial" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a> · Ticari olmayan kullanım. Şehir merkezi ve Karacadağ çevresinde 13. yakınlaştırma düzeyi yerel olarak da sunulur. Uydu görüntüsü yıllık mozaiktir.</p>}
      {showNetwork && network && <p className="map-satellite-credit">Sarı çizgiler OSM yaya ağı verisini gösterir. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap katkıda bulunanları · ODbL</a></p>}
    </div>
  );
}
