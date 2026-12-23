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
  const markerLayersRef = useRef<Map<string, L.Marker>>(new Map());
  const routeLayerRef = useRef<L.GeoJSON | null>(null);
  const fallbackLayerRef = useRef<L.GeoJSON | null>(null);
  const userMarkerRef = useRef<L.CircleMarker | null>(null);
  const callbackRef = useRef(onSelect);
  const [mapStatus, setMapStatus] = useState<'loading' | 'online' | 'fallback'>('loading');
  const [showSatelliteNote, setShowSatelliteNote] = useState(false);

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
    }).addTo(map);
    const imagery = L.tileLayer('https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/GoogleMapsCompatible/{z}/{y}/{x}.jpg', {
      maxNativeZoom: 14,
      maxZoom: 19,
      attribution: '<a href="https://cloudless.eox.at">EOxCloudless</a> by <a href="https://eox.at">EOX IT Services GmbH</a> (Contains modified Copernicus Sentinel data 2024) · <a href="https://cloudless.eox.at/license-non-commercial">CC BY-NC-SA 4.0</a>',
      updateWhenIdle: true,
    });
    L.control.layers({
      'Sokak haritası · OpenStreetMap': tiles,
      'Uydu · Sentinel-2 Cloudless 2024': imagery,
    }, undefined, { position: 'topright', collapsed: true }).addTo(map);

    let activeLayer: L.TileLayer = tiles;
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
      if (event.tile && activeLayer !== tiles && event.target !== activeLayer) return;
      if (event.target !== activeLayer) return;
      errors++;
      if (errors >= 3 && !hasLoadedTile) setMapStatus('fallback');
    };
    tiles.on('tileload', onTileLoad).on('tileerror', onTileError);
    imagery.on('tileload', onTileLoad).on('tileerror', onTileError);
    map.on('baselayerchange', (event: L.LayersControlEvent) => {
      if (!(event.layer instanceof L.TileLayer)) return;
      activeLayer = event.layer;
      setShowSatelliteNote(event.layer === imagery);
      errors = 0;
      hasLoadedTile = false;
      setMapStatus('loading');
      waitForVisibleLayer();
    });
    waitForVisibleLayer();

    mapRef.current = map;
    const invalidateTimer = window.setTimeout(() => map.invalidateSize(), 60);
    return () => {
      window.clearTimeout(invalidateTimer);
      if (statusTimer) window.clearTimeout(statusTimer);
      tiles.off('tileload', onTileLoad).off('tileerror', onTileError);
      imagery.off('tileload', onTileLoad).off('tileerror', onTileError);
      map.remove();
      mapRef.current = null;
      markerLayersRef.current.clear();
      fallbackLayerRef.current = null;
      routeLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markerLayersRef.current.forEach((marker) => marker.remove());
    markerLayersRef.current.clear();
    for (const place of places) {
      const isRouteStop = routeStopIds.includes(place.id);
      if (filter !== 'all' && place.category !== filter && !isRouteStop) continue;
      const category = categoryInfo[place.category];
      const marker = L.marker(place.coordinates, {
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
  }, [places, filter, selectedId, routeStopIds]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    userMarkerRef.current?.remove();
    userMarkerRef.current = null;
    if (!userPosition) return;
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
    map.panTo(userPosition, { animate: true, duration: 0.35 });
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
    if (selected && !route) map.panTo(selected.coordinates, { animate: true, duration: 0.4 });
  }, [selectedId, places, route]);

  return (
    <div className="map-frame" aria-label="Diyarbakır etkileşimli kültür atlası">
      <div ref={hostRef} className={`map-canvas ${showSatelliteNote ? 'satellite-active' : ''}`} role="region" aria-label="Diyarbakır haritası. Haritaya alternatif olarak yer listesi de kullanılabilir." />
      <div className={`map-network-badge ${mapStatus === 'fallback' ? 'is-fallback' : ''}`} aria-live="polite">
        <span className="network-dot" />
        {mapStatus === 'fallback' ? 'Harita altlığı yüklenemedi · duraklar açık' : mapStatus === 'loading' ? 'Harita hazırlanıyor' : 'Canlı harita · Diyarbakır'}
      </div>
      {showSatelliteNote && <p className="map-layer-note">Uydu: Sentinel-2 Cloudless 2024 yıllık bulutsuz mozaik; anlık görüntü değildir. CC BY-NC-SA 4.0 koşulları geçerlidir; atıf harita üzerinde gösterilir. Yol ve rota için sokak haritasına geçin.</p>}
      {mapStatus === 'fallback' && <p className="map-offline-note">Harita altlığı yüklenemedi. Sokak veya uydu katmanını yeniden seçin; duraklar, yerel rota çizgileri ve kaynaklar kullanılabilir.</p>}
    </div>
  );
}
