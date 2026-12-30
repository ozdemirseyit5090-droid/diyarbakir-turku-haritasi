import { useEffect, useRef, useState } from 'react';
import * as L from 'leaflet';
import type { FeatureCollection, LineString } from 'geojson';
import type { Place } from './data';
import { categoryInfo } from './data';
import { categoryTitle } from './localization';
import { streetFallbackUrl, preloadStreetAtlas } from './localStreetLayer';
import { cityDetailAttribution, cityDetailBounds, cityDetailTiles } from './diyarbakirImagery';
import { arcgisImageryKey, satelliteTileUrl, satelliteAttribution } from './satelliteLayer';
import type { RouteResult } from './routes';

type Props = {
  places: Place[];
  language?: 'tr' | 'en';
  selectedId: string;
  route: RouteResult | null;
  routeColor?: string;
  routeStopIds: string[];
  userPosition: [number, number] | null;
  userAccuracy: number | null;
  onSelect: (place: Place) => void;
};

export function MapCanvas({ places, language = 'tr', selectedId, route, routeColor, routeStopIds, userPosition, userAccuracy, onSelect }: Props) {
  const isEnglish = language === 'en';
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const switchLayerRef = useRef<((layer: 'streets' | 'maxar') => void) | null>(null);
  const retryLayerRef = useRef<(() => void) | null>(null);
  const baseLayerRef = useRef<'streets' | 'maxar'>('streets');
  const markerLayersRef = useRef<Map<string, L.Marker>>(new Map());
  const routeLayerRef = useRef<L.GeoJSON | null>(null);
  const userMarkerRef = useRef<L.CircleMarker | null>(null);
  const userAccuracyRef = useRef<L.Circle | null>(null);
  const hadUserPositionRef = useRef(false);
  const previousSelectionRef = useRef<string | null>(null);
  const callbackRef = useRef(onSelect);
  const [mapStatus, setMapStatus] = useState<'loading' | 'online' | 'reduced' | 'partial' | 'fallback'>('loading');
  const [baseLayer, setBaseLayer] = useState<'streets' | 'maxar'>('streets');
  const [zoom, setZoom] = useState(14);

  useEffect(() => { callbackRef.current = onSelect; }, [onSelect]);

  useEffect(() => {
    if (!hostRef.current || mapRef.current) return;
    const map = L.map(hostRef.current, {
      center: [37.9066, 40.235],
      zoom: 14,
      minZoom: 11,
      maxZoom: 19,
      zoomControl: false,
      scrollWheelZoom: false,
      preferCanvas: false,
      zoomAnimation: true,
      fadeAnimation: true,
      markerZoomAnimation: true,
    });
    map.on('zoomend', () => setZoom(map.getZoom()));
    L.control.zoom({ position: 'topright' }).addTo(map);
    L.control.scale({ position: 'bottomleft', imperial: false }).addTo(map);
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · ODbL',
      updateWhenIdle: true,
    });
    const hasEsriKey = Boolean(arcgisImageryKey);
    const imagery = L.tileLayer(hasEsriKey ? satelliteTileUrl() : cityDetailTiles, {
      minZoom: 14,
      maxNativeZoom: 19,
      maxZoom: 19,
      bounds: L.latLngBounds(cityDetailBounds),
      attribution: hasEsriKey ? satelliteAttribution() : cityDetailAttribution,
      updateWhenIdle: true,
      zIndex: 2,
    });
    let activeLayer: L.GridLayer = tiles;
    let errors = 0;
    let hasLoadedTile = false;
    let reducedDetail = false;
    let statusTimer: number | undefined;
    const hasVisibleData = () => hasLoadedTile
      || Boolean(hostRef.current?.querySelector('canvas.leaflet-tile[data-local-drawn="true"]'))
      || Array.from(hostRef.current?.querySelectorAll<HTMLImageElement>('img.leaflet-tile') ?? [])
        .some((tile) => tile.complete && tile.naturalWidth > 0);
    const waitForVisibleLayer = () => {
      if (statusTimer) window.clearTimeout(statusTimer);
      statusTimer = window.setTimeout(() => {
        setMapStatus(hasVisibleData() ? 'partial' : 'fallback');
      }, 8000);
    };
    const onTileLoad = (event: L.TileEvent) => {
      if (event.target !== activeLayer) return;
      hasLoadedTile = true;
      if (event.tile instanceof HTMLElement && event.tile.dataset.reducedDetail === 'true') reducedDetail = true;
    };
    const onTileError = (event: L.TileErrorEvent) => {
      if (event.target !== activeLayer) return;
      if (activeLayer === tiles && event.tile instanceof HTMLImageElement && !event.tile.dataset.fallback) {
        const tile = event.tile;
        tile.dataset.fallback = 'true';
        const fallback = streetFallbackUrl(event.coords);
        void fallback.then((url) => {
          if (tile.isConnected && event.target === activeLayer) tile.src = url;
        }).catch(() => { /* The visible error message handles uncovered areas. */ });
      }
      errors++;
      if (errors >= 3 && !hasLoadedTile) setMapStatus(hasVisibleData() ? 'partial' : 'fallback');
    };
    const onLayerLoaded = (event: L.LeafletEvent) => {
      if (event.target !== activeLayer) return;
      if (statusTimer) window.clearTimeout(statusTimer);
      setMapStatus(!hasVisibleData() ? 'fallback' : errors ? 'partial' : reducedDetail ? 'reduced' : 'online');
    };
    const onLoading = (event: L.LeafletEvent) => {
      if (event.target !== activeLayer) return;
      errors = 0;
      hasLoadedTile = false;
      reducedDetail = false;
      setMapStatus('loading');
      waitForVisibleLayer();
    };
    tiles.on('tileload', onTileLoad).on('tileerror', onTileError).on('loading', onLoading).on('load', onLayerLoaded);
    imagery.on('tileload', onTileLoad).on('tileerror', onTileError).on('loading', onLoading).on('load', onLayerLoaded);
    tiles.addTo(map);
    const switchLayer = (next: L.GridLayer) => {
      if (next === activeLayer) return;
      // A previous GridLayer can still be loading or animating. Remove it
      // before changing zoom limits so street and satellite tiles never mix.
      map.stop();
      if (map.hasLayer(activeLayer)) map.removeLayer(activeLayer);
      activeLayer = next;
      errors = 0;
      hasLoadedTile = false;
      reducedDetail = false;
      setMapStatus('loading');
      next.addTo(map);
      waitForVisibleLayer();
    };
    switchLayerRef.current = (layer) => switchLayer(layer === 'streets' ? tiles : imagery);
    retryLayerRef.current = () => { activeLayer.redraw(); };
    waitForVisibleLayer();

    mapRef.current = map;
    const invalidateTimer = window.setTimeout(() => map.invalidateSize(), 60);
    const preloadTimer = window.setTimeout(() => {
      preloadStreetAtlas();
    }, 1200);
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => map.invalidateSize());
    resizeObserver?.observe(hostRef.current);
    return () => {
      window.clearTimeout(invalidateTimer);
      window.clearTimeout(preloadTimer);
      resizeObserver?.disconnect();
      if (statusTimer) window.clearTimeout(statusTimer);
      tiles.off('tileload', onTileLoad).off('tileerror', onTileError).off('loading', onLoading).off('load', onLayerLoaded);
      imagery.off('tileload', onTileLoad).off('tileerror', onTileError).off('loading', onLoading).off('load', onLayerLoaded);
      map.remove();
      mapRef.current = null;
      switchLayerRef.current = null;
      retryLayerRef.current = null;
      markerLayersRef.current.clear();
      routeLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    baseLayerRef.current = baseLayer;
    if (map) switchLayerRef.current?.(baseLayer);
  }, [baseLayer]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markerLayersRef.current.forEach((marker) => marker.remove());
    markerLayersRef.current.clear();
    for (const place of places) {
      const category = categoryInfo[place.category];
      const marker = L.marker(place.coordinates, {
        icon: L.divIcon({
          className: 'diturkat-pin-wrap',
          html: `<span class="diturkat-pin" style="--pin-color:${category.color}"><i></i></span>`,
          iconSize: [28, 36],
          iconAnchor: [14, 31],
        }),
        title: place.name,
        alt: `${place.name} · ${categoryTitle(place, language) || category.title}`,
        keyboard: true,
      });
      marker.on('click', () => callbackRef.current(place));
      marker.bindTooltip(place.name, { direction: 'top', offset: [0, -18], className: 'map-tooltip' });
      marker.addTo(map);
      markerLayersRef.current.set(place.id, marker);
    }
  }, [places]);

  useEffect(() => {
    markerLayersRef.current.forEach((marker, id) => {
      const selected = id === selectedId;
      const routeStop = routeStopIds.includes(id);
      const pin = marker.getElement()?.querySelector('.diturkat-pin');
      pin?.classList.toggle('is-selected', selected);
      pin?.classList.toggle('is-route-stop', routeStop);
      marker.setZIndexOffset(selected ? 1000 : routeStop ? 500 : 0);
      marker.getElement()?.setAttribute('aria-current', selected ? 'true' : 'false');
    });
  }, [places, selectedId, routeStopIds]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    userMarkerRef.current?.remove();
    userAccuracyRef.current?.remove();
    userMarkerRef.current = null;
    userAccuracyRef.current = null;
    if (!userPosition) {
      hadUserPositionRef.current = false;
      return;
    }
    if (userAccuracy && Number.isFinite(userAccuracy) && userAccuracy > 0) {
      userAccuracyRef.current = L.circle(userPosition, {
        radius: userAccuracy,
        color: '#2876d0',
        weight: 1.5,
        fillColor: '#2876d0',
        fillOpacity: 0.12,
        interactive: false,
      }).addTo(map);
    }
    const marker = L.circleMarker(userPosition, {
      radius: 8,
      color: '#ffffff',
      weight: 3,
      fillColor: '#2876d0',
      fillOpacity: 1,
      bubblingMouseEvents: false,
    });
    marker.bindTooltip(isEnglish ? `Your location · accuracy approx. ±${Math.round(userAccuracy ?? 0)} m · this session only` : `Konumunuz · doğruluk yaklaşık ±${Math.round(userAccuracy ?? 0)} m · yalnızca bu oturumda`, { direction: 'top', className: 'map-tooltip' });
    marker.addTo(map);
    userMarkerRef.current = marker;
    if (!hadUserPositionRef.current) map.panTo(userPosition, { animate: true, duration: 0.35 });
    hadUserPositionRef.current = true;
    return () => { marker.remove(); };
  }, [userPosition, userAccuracy, isEnglish]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    routeLayerRef.current?.remove();
    routeLayerRef.current = null;
    if (!route || route.coordinates.length < 2) return;
    const data = {
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', properties: { kind: 'routed' }, geometry: { type: 'LineString', coordinates: route.coordinates } },
        ...(route.accessSegments ?? []).map((coordinates) => ({ type: 'Feature' as const, properties: { kind: 'approx' }, geometry: { type: 'LineString' as const, coordinates } })),
      ],
    } as FeatureCollection<LineString>;
    const layer = L.geoJSON(data, {
      style: (feature) => feature?.properties?.kind === 'approx'
        ? { color: routeColor ?? '#c05d3c', weight: 3, opacity: 0.85, dashArray: '6 8', lineCap: 'round' }
        : { color: routeColor ?? '#c05d3c', weight: 5, opacity: 0.92, lineCap: 'round', lineJoin: 'round' },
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
    map.stop();
    // Long pans can leave the viewport between distant regions while tiles
    // load. Reframe immediately when moving between the city and Karacadağ.
    if (map.getCenter().distanceTo(selected.coordinates) > 5000) {
      map.setView(selected.coordinates, selected.category === 'DOG' ? 13 : 14, { animate: false });
    } else {
      map.panTo(selected.coordinates, { animate: true, duration: 0.4 });
    }
  }, [selectedId, places, route]);

  return (
    <div className="map-workbench">
      <div className="map-layer-switch" role="group" aria-label={isEnglish ? 'Map view' : 'Harita görünümü'}>
        <button type="button" aria-pressed={baseLayer === 'streets'} onClick={() => {
          if (baseLayer === 'streets' && (mapStatus === 'partial' || mapStatus === 'fallback')) retryLayerRef.current?.();
          else setBaseLayer('streets');
        }}>OpenStreetMap</button>
        <button type="button" aria-pressed={baseLayer === 'maxar'} onClick={() => {
          if (baseLayer === 'maxar' && (mapStatus === 'partial' || mapStatus === 'fallback' || mapStatus === 'reduced')) retryLayerRef.current?.();
          else setBaseLayer('maxar');
        }}>{arcgisImageryKey ? (isEnglish ? 'Esri satellite' : 'Esri uydu · canlı') : (isEnglish ? 'Maxar satellite' : 'Maxar uydu')}</button>
      </div>
    <div className="map-frame" aria-label={isEnglish ? 'Diyarbakır interactive cultural atlas' : 'Diyarbakır etkileşimli kültür atlası'}>
      <div ref={hostRef} data-zoom={zoom} className={`map-canvas ${baseLayer === 'maxar' ? 'satellite-active' : ''}`} role="region" aria-label={isEnglish ? 'Map of Diyarbakır. The place list is also available as an alternative.' : 'Diyarbakır haritası. Haritaya alternatif olarak yer listesi de kullanılabilir.'} />
      {baseLayer === 'maxar' && <div className="satellite-indicator" aria-hidden="true">{arcgisImageryKey ? (isEnglish ? 'Esri World Imagery' : 'Esri World Imagery · canlı') : (isEnglish ? 'Satellite · Maxar / Vantor · 2022' : 'Uydu · Maxar / Vantor · 2022')}</div>}
      {mapStatus === 'fallback' && <div className="map-offline-note" role="status">{isEnglish ? 'The map could not be loaded.' : 'Harita yüklenemedi.'} <button type="button" onClick={() => retryLayerRef.current?.()}>{isEnglish ? 'Try again' : 'Yeniden dene'}</button></div>}
      {mapStatus === 'partial' && <div className="map-offline-note" role="status">{isEnglish ? 'Some map tiles could not be loaded.' : 'Bazı harita parçaları yüklenemedi.'} <button type="button" onClick={() => retryLayerRef.current?.()}>{isEnglish ? 'Try again' : 'Yeniden dene'}</button></div>}
      {mapStatus === 'reduced' && <div className="map-offline-note" role="status">{isEnglish ? 'Some satellite tiles are shown from a local, lower-detail image.' : 'Bazı uydu parçaları yerel, düşük ayrıntılı görüntüden gösteriliyor.'} <button type="button" onClick={() => retryLayerRef.current?.()}>{isEnglish ? 'Try again' : 'Yeniden dene'}</button></div>}
    </div>
      {baseLayer === 'maxar' && <div className="map-satellite-credit" role="status">{arcgisImageryKey ? (isEnglish ? 'Powered by Esri · Esri World Imagery. Subject to provider attribution and terms of use.' : 'Powered by Esri · Esri World Imagery. Canlı servis atfı ve kullanım koşullarına tabi.') : (isEnglish ? 'Maxar / Vantor Open Data · 18 June 2022, pre-earthquake imagery · CC BY-NC 4.0 · non-commercial use only. This imagery does not show current building conditions.' : 'Maxar / Vantor Open Data · 18 Haziran 2022, deprem öncesi görüntü · CC BY-NC 4.0 · yalnız ticari olmayan kullanım. Bu uydu görüntüsü güncel yapı durumunu göstermez.')}</div>}
    </div>
  );
}
