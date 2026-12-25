import { useEffect, useRef, useState } from 'react';
import * as L from 'leaflet';
import type { FeatureCollection, LineString } from 'geojson';
import type { Place } from './data';
import { categoryInfo } from './data';
import { streetFallbackUrl, preloadStreetAtlas } from './localStreetLayer';
import { arcgisImageryKey, localSatelliteUrl, satelliteAttribution, satelliteTileUrl, satelliteFallbackUrl, preloadSatelliteCache } from './satelliteLayer';
import { findRecentSatellite, recentAttribution, satelliteRegion } from './recentSatellite';
import { cityDetailAttribution, cityDetailBounds, cityDetailTiles } from './diyarbakirImagery';
import type { RouteResult } from './routes';

type Props = {
  places: Place[];
  selectedId: string;
  route: RouteResult | null;
  routeColor?: string;
  routeStopIds: string[];
  userPosition: [number, number] | null;
  onSelect: (place: Place) => void;
};

export function MapCanvas({ places, selectedId, route, routeColor, routeStopIds, userPosition, onSelect }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const switchLayerRef = useRef<((layer: 'streets' | 'satellite') => void) | null>(null);
  const retryLayerRef = useRef<(() => void) | null>(null);
  const refreshSatelliteRef = useRef<((mode: 'recent' | 'mosaic') => void) | null>(null);
  const arcgisKeyRef = useRef(arcgisImageryKey);
  const changeArcgisKeyRef = useRef<((key: string) => void) | null>(null);
  const satelliteModeRef = useRef<'recent' | 'mosaic'>('mosaic');
  const baseLayerRef = useRef<'streets' | 'satellite'>('satellite');
  const markerLayersRef = useRef<Map<string, L.Marker>>(new Map());
  const routeLayerRef = useRef<L.GeoJSON | null>(null);
  const userMarkerRef = useRef<L.CircleMarker | null>(null);
  const hadUserPositionRef = useRef(false);
  const previousSelectionRef = useRef<string | null>(null);
  const callbackRef = useRef(onSelect);
  const [mapStatus, setMapStatus] = useState<'loading' | 'online' | 'reduced' | 'partial' | 'fallback'>('loading');
  const [baseLayer, setBaseLayer] = useState<'streets' | 'satellite'>('satellite');
  const [zoom, setZoom] = useState(14);
  const [detailStatus, setDetailStatus] = useState<'loading' | 'ready' | 'partial' | 'unavailable'>('loading');
  const [detailInView, setDetailInView] = useState(true);
  const [satelliteMode, setSatelliteMode] = useState<'recent' | 'mosaic'>('mosaic');
  const [arcgisKey, setArcgisKey] = useState(arcgisImageryKey);
  const [keyInput, setKeyInput] = useState('');
  const [keyStatus, setKeyStatus] = useState<'idle' | 'checking' | 'error'>('idle');
  const [recentInfo, setRecentInfo] = useState<{ status: 'loading' | 'ready' | 'unavailable'; date?: string }>({ status: 'loading' });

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
      preferCanvas: true,
      zoomAnimation: true,
      fadeAnimation: true,
      markerZoomAnimation: true,
    });
    map.on('zoomend', () => setZoom(map.getZoom()));
    map.on('moveend', () => setDetailInView(map.getBounds().intersects(L.latLngBounds(cityDetailBounds))));
    L.control.zoom({ position: 'topright' }).addTo(map);
    L.control.scale({ position: 'bottomleft', imperial: false }).addTo(map);
    const tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap katkıda bulunanları</a> · ODbL',
      updateWhenIdle: true,
    });
    const imagery = L.tileLayer(satelliteTileUrl(), {
      maxNativeZoom: arcgisImageryKey ? 19 : 14,
      maxZoom: 19,
      attribution: satelliteAttribution(),
      updateWhenIdle: true,
    });
    // Transparent Maxar tiles sit over the global mosaic. Areas outside the
    // published scene footprints remain visible in the underlying layer.
    const cityDetail = L.tileLayer(cityDetailTiles, {
      minZoom: 14,
      maxZoom: 19,
      maxNativeZoom: 19,
      bounds: L.latLngBounds(cityDetailBounds),
      attribution: cityDetailAttribution,
      updateWhenIdle: true,
      zIndex: 2,
    });
    let detailLoads = 0;
    let detailErrors = 0;
    cityDetail.on('loading', () => {
      detailLoads = 0;
      detailErrors = 0;
      setDetailStatus('loading');
    }).on('tileload', () => { detailLoads++; })
      .on('tileerror', () => { detailErrors++; })
      .on('load', () => {
        setDetailStatus(detailLoads ? (detailErrors ? 'partial' : 'ready') : 'unavailable');
      });
    let recentUrl: string | null = null;
    let request: AbortController | null = null;
    let refreshTimer: number | undefined;
    let lastRegion: string | null = null;
    imagery.getTileUrl = (coords: L.Coords) => recentUrl
      ? L.Util.template(recentUrl, { x: coords.x, y: coords.y, z: coords.z })
      : (arcgisKeyRef.current ? null : localSatelliteUrl(coords))
        ?? L.Util.template(satelliteTileUrl(arcgisKeyRef.current), { x: coords.x, y: coords.y, z: coords.z });
    const changeImagerySource = (url: string | null) => {
      const wasVisible = map.hasLayer(imagery);
      if (map.hasLayer(cityDetail)) map.removeLayer(cityDetail);
      if (wasVisible) map.removeLayer(imagery);
      recentUrl = url;
      imagery.options.maxNativeZoom = url ? 14 : arcgisKeyRef.current ? 19 : 14;
      imagery.options.attribution = url ? recentAttribution : satelliteAttribution(arcgisKeyRef.current);
      if (wasVisible) imagery.addTo(map);
      if (wasVisible && !url && !arcgisKeyRef.current) cityDetail.addTo(map);
    };
    changeArcgisKeyRef.current = (key) => {
      arcgisKeyRef.current = key;
      if (!recentUrl) changeImagerySource(null);
    };
    const refreshSatellite = (mode: 'recent' | 'mosaic', force = false) => {
      if (mode === 'mosaic') {
        request?.abort();
        request = null;
        lastRegion = null;
        if (refreshTimer) window.clearTimeout(refreshTimer);
        if (recentUrl) changeImagerySource(null);
        return;
      }
      const center = map.getCenter();
      const region = satelliteRegion(center)?.id ?? 'outside';
      if (!force && lastRegion === region) return;
      request?.abort();
      if (refreshTimer) window.clearTimeout(refreshTimer);
      lastRegion = region;
      if (recentUrl) changeImagerySource(null);
      if (region === 'outside') {
        setRecentInfo({ status: 'unavailable' });
        return;
      }
      const controller = new AbortController();
      request = controller;
      setRecentInfo({ status: 'loading' });
      const timeout = window.setTimeout(() => controller.abort(), 20000);
      void findRecentSatellite(center, controller.signal).then(({ date, url }) => {
        if (request !== controller || satelliteModeRef.current !== 'recent') return;
        changeImagerySource(url);
        setRecentInfo({ status: 'ready', date });
      }).catch(() => {
        if (request !== controller || satelliteModeRef.current !== 'recent') return;
        lastRegion = null;
        if (recentUrl) changeImagerySource(null);
        setRecentInfo({ status: 'unavailable' });
      }).finally(() => window.clearTimeout(timeout));
    };
    refreshSatelliteRef.current = (mode) => refreshSatellite(mode, true);
    map.on('moveend', () => {
      if (satelliteModeRef.current !== 'recent' || baseLayerRef.current !== 'satellite') return;
      if (refreshTimer) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => refreshSatellite('recent'), 800);
    });
    const refreshWhenVisible = () => {
      if (!document.hidden && satelliteModeRef.current === 'recent' && baseLayerRef.current === 'satellite') {
        refreshSatellite('recent', true);
      }
    };
    const refreshInterval = window.setInterval(refreshWhenVisible, 30 * 60 * 1000);
    document.addEventListener('visibilitychange', refreshWhenVisible);
    let activeLayer: L.GridLayer = imagery;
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
      }, recentUrl ? 30000 : 8000);
    };
    const onTileLoad = (event: L.TileEvent) => {
      if (event.target !== activeLayer) return;
      hasLoadedTile = true;
      if (event.tile instanceof HTMLElement && event.tile.dataset.reducedDetail === 'true') reducedDetail = true;
    };
    const onTileError = (event: L.TileErrorEvent) => {
      if (event.target !== activeLayer) return;
      if (event.tile instanceof HTMLImageElement && !event.tile.dataset.fallback && !(activeLayer === imagery && (arcgisKeyRef.current || recentUrl))) {
        const tile = event.tile;
        tile.dataset.fallback = 'true';
        const fallback = activeLayer === imagery
          ? satelliteFallbackUrl(event.coords)
          : streetFallbackUrl(event.coords);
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
    imagery.addTo(map);
    if (!arcgisKeyRef.current) cityDetail.addTo(map);
    const switchLayer = (next: L.GridLayer) => {
      if (next === activeLayer) return;
      // A previous GridLayer can still be loading or animating. Remove it
      // before changing zoom limits so street and satellite tiles never mix.
      map.stop();
      if (map.hasLayer(cityDetail)) map.removeLayer(cityDetail);
      if (map.hasLayer(activeLayer)) map.removeLayer(activeLayer);
      activeLayer = next;
      // Leaflet scales native z14 satellite tiles at higher zoom levels.
      // Keep the current zoom when switching between the two base layers.
      errors = 0;
      hasLoadedTile = false;
      reducedDetail = false;
      setMapStatus('loading');
      next.addTo(map);
      if (next === imagery && !recentUrl && !arcgisKeyRef.current) cityDetail.addTo(map);
      waitForVisibleLayer();
    };
    switchLayerRef.current = (layer) => switchLayer(layer === 'streets' ? tiles : imagery);
    retryLayerRef.current = () => { activeLayer.redraw(); };
    waitForVisibleLayer();

    mapRef.current = map;
    const invalidateTimer = window.setTimeout(() => map.invalidateSize(), 60);
    const preloadTimer = window.setTimeout(() => {
      preloadSatelliteCache();
      preloadStreetAtlas();
    }, 1200);
    const resizeObserver = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => map.invalidateSize());
    resizeObserver?.observe(hostRef.current);
    return () => {
      window.clearTimeout(invalidateTimer);
      window.clearTimeout(preloadTimer);
      resizeObserver?.disconnect();
      request?.abort();
      request = null;
      window.clearInterval(refreshInterval);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
      if (refreshTimer) window.clearTimeout(refreshTimer);
      refreshSatelliteRef.current = null;
      changeArcgisKeyRef.current = null;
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
    satelliteModeRef.current = satelliteMode;
    refreshSatelliteRef.current?.(satelliteMode);
  }, [satelliteMode]);

  useEffect(() => {
    const map = mapRef.current;
    const previous = baseLayerRef.current;
    baseLayerRef.current = baseLayer;
    if (map) {
      switchLayerRef.current?.(baseLayer);
      if (previous !== baseLayer && baseLayer === 'satellite' && satelliteModeRef.current === 'recent') {
        refreshSatelliteRef.current?.('recent');
      }
    }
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
        alt: `${place.name} · ${category.title}`,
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
    map.stop();
    // Long pans can leave the viewport between distant regions while tiles
    // load. Reframe immediately when moving between the city and Karacadağ.
    if (map.getCenter().distanceTo(selected.coordinates) > 5000) {
      map.setView(selected.coordinates, selected.category === 'DOG' ? 13 : 14, { animate: false });
    } else {
      map.panTo(selected.coordinates, { animate: true, duration: 0.4 });
    }
  }, [selectedId, places, route]);

  const applyArcgisKey = async () => {
    const key = keyInput.trim();
    if (!key) return;
    setKeyStatus('checking');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 12000);
    try {
      const url = L.Util.template(satelliteTileUrl(key), { z: 14, x: 10023, y: 6325 });
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok || !response.headers.get('content-type')?.startsWith('image/')) throw new Error('Görüntü alınamadı.');
      const bitmap = await createImageBitmap(await response.blob());
      bitmap.close();
      changeArcgisKeyRef.current?.(key);
      setArcgisKey(key);
      setKeyInput('');
      setKeyStatus('idle');
      setSatelliteMode('mosaic');
    } catch {
      setKeyStatus('error');
    } finally {
      window.clearTimeout(timeout);
    }
  };

  return (
    <div className="map-workbench">
      <div className="map-layer-switch" role="group" aria-label="Harita görünümü">
        <button type="button" aria-pressed={baseLayer === 'streets'} onClick={() => {
          if (baseLayer === 'streets' && (mapStatus === 'partial' || mapStatus === 'fallback')) retryLayerRef.current?.();
          else setBaseLayer('streets');
        }}>OpenStreetMap</button>
        <button type="button" aria-pressed={baseLayer === 'satellite'} onClick={() => {
          if (baseLayer === 'satellite' && (mapStatus === 'partial' || mapStatus === 'fallback' || mapStatus === 'reduced')) retryLayerRef.current?.();
          else setBaseLayer('satellite');
        }}>Uydu görüntüsü</button>
      </div>
      {baseLayer === 'satellite' && <div className="satellite-mode-switch" role="group" aria-label="Uydu görüntüsü kaynağı">
        <button type="button" aria-pressed={satelliteMode === 'recent'} onClick={() => {
          if (satelliteMode === 'recent') refreshSatelliteRef.current?.('recent');
          else setSatelliteMode('recent');
        }}>Son çekim</button>
        <button type="button" aria-pressed={satelliteMode === 'mosaic'} onClick={() => setSatelliteMode('mosaic')}>{arcgisKey ? 'Esri uydu' : 'Bölgesel uydu'}</button>
      </div>}
      {baseLayer === 'satellite' && <details className="satellite-provider-settings">
        <summary>Eski Esri uydu görünümü</summary>
        {arcgisKey ? <p>Esri World Imagery etkin. <button type="button" onClick={() => {
          changeArcgisKeyRef.current?.(''); setArcgisKey(''); setKeyStatus('idle'); setSatelliteMode('mosaic');
        }}>Sentinel görünümüne dön</button></p> : <>
          <p>Önceki yüksek ayrıntılı görünüm için ArcGIS erişim anahtarı gerekir. Anahtar bu oturumda kullanılır ve kaydedilmez. <a href="https://developers.arcgis.com/documentation/security-and-authentication/api-key-authentication/" target="_blank" rel="noreferrer">ArcGIS rehberi</a></p>
          <form onSubmit={(event) => { event.preventDefault(); void applyArcgisKey(); }}>
            <label>ArcGIS anahtarı <input type="password" value={keyInput} onChange={(event) => { setKeyInput(event.target.value); setKeyStatus('idle'); }} autoComplete="off" required /></label>
            <button type="submit" disabled={keyStatus === 'checking'}>{keyStatus === 'checking' ? 'Kontrol ediliyor…' : 'Esri görünümünü aç'}</button>
          </form>
          {keyStatus === 'error' && <p role="alert">Esri görüntüsüne erişilemedi. Anahtarın basemap erişimini ve bağlantıyı kontrol edin.</p>}
        </>}
      </details>}
    <div className="map-frame" aria-label="Diyarbakır etkileşimli kültür atlası">
      <div ref={hostRef} data-zoom={zoom} className={`map-canvas ${baseLayer === 'satellite' ? 'satellite-active' : ''}`} role="region" aria-label="Diyarbakır haritası. Haritaya alternatif olarak yer listesi de kullanılabilir." />
      {baseLayer === 'satellite' && <div className="satellite-indicator" aria-hidden="true">Uydu · {satelliteMode === 'recent' && recentInfo.status === 'ready' ? 'NASA HLS' : arcgisKey ? 'ArcGIS Imagery' : satelliteMode === 'mosaic' && detailInView && zoom >= 14 && (detailStatus === 'ready' || detailStatus === 'partial') ? 'Maxar + Sentinel' : 'Sentinel-2 · 2025'}</div>}
      {mapStatus === 'fallback' && <div className="map-offline-note" role="status">Harita yüklenemedi. <button type="button" onClick={() => retryLayerRef.current?.()}>Yeniden dene</button></div>}
      {mapStatus === 'partial' && <div className="map-offline-note" role="status">Bazı harita parçaları yüklenemedi. <button type="button" onClick={() => retryLayerRef.current?.()}>Yeniden dene</button></div>}
      {mapStatus === 'reduced' && <div className="map-offline-note" role="status">Bazı uydu parçaları yerel, düşük ayrıntılı görüntüden gösteriliyor. <button type="button" onClick={() => retryLayerRef.current?.()}>Yeniden dene</button></div>}
    </div>
      {baseLayer === 'satellite' && <div className="map-satellite-credit" role="status">{satelliteMode === 'recent'
        ? recentInfo.status === 'ready'
          ? <>NASA HLS / Sentinel-2 · Seçilen çekim günü {new Date(`${recentInfo.date}T12:00:00Z`).toLocaleDateString('tr-TR', { timeZone: 'UTC' })}. Bulut ve veri boşlukları olabilir. Canlı video değildir. <a href="https://hls.gsfc.nasa.gov/" target="_blank" rel="noreferrer">Kaynak</a></>
          : recentInfo.status === 'loading' ? 'Son çekim aranıyor. Bu sırada ayrıntılı mozaik gösteriliyor.'
            : <>Son çekim alınamadı. Ayrıntılı mozaik gösteriliyor. <button type="button" onClick={() => refreshSatelliteRef.current?.('recent')}>Yeniden dene</button></>
        : arcgisKey
        ? 'ArcGIS görüntüsü gösteriliyor. Çekim tarihi ve ayrıntı düzeyi bölgeye göre değişebilir.'
        : detailInView && zoom >= 14 && (detailStatus === 'ready' || detailStatus === 'partial')
          ? <>Diyarbakır merkezinde Maxar / Vantor · 18.06.2022, deprem öncesi görüntü · <a href="https://creativecommons.org/licenses/by-nc/4.0/" target="_blank" rel="noreferrer">CC BY-NC 4.0</a> · <a href="https://api.imagery.hotosm.org/stac/collections/maxar-opendata" target="_blank" rel="noreferrer">OpenAerialMap kayıtları</a>. Kapsam dışında Sentinel-2 gösterilir.</>
        : zoom > 14
          ? 'Sentinel-2 2025 · Görüntü büyütülüyor. 14. düzeyden sonra yeni ayrıntı eklenmez.'
          : 'Sentinel-2 2025 yıllık uydu mozaiği · Görüntü canlı değildir.'}</div>}
    </div>
  );
}
