import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  AudioLines,
  BookOpen,
  Car,
  ChevronDown,
  CircleHelp,
  ExternalLink,
  Footprints,
  Headphones,
  ImageOff,
  Landmark,
  ListFilter,
  LocateFixed,
  Map as MapIcon,
  MapPinned,
  Menu,
  Pause,
  Play,
  Plus,
  Route as RouteIcon,
  Search,
  ShieldCheck,
  SkipBack,
  SkipForward,
  Volume2,
  X,
} from 'lucide-react';
import { categoryInfo, featuredPlaceIds, methodologySources, places, researchBaseSources, routes, songs } from './data';
import type { CategoryCode, CultureRoute, LinkSource, PhotoCredit, Place, Song } from './data';
import { calculateDrivingRoute, calculateWalkingRoute } from './routes';
import { YouTubePlayer } from './YouTubePlayer';
import { QRCodeShare } from './QRCodeShare';
import { ReadAloud } from './ReadAloud';
import type { RouteMode, RoutePoint, RouteResult, WalkingNetwork } from './routes';
const MapCanvas = lazy(() => import('./MapCanvas').then((module) => ({ default: module.MapCanvas })));

type Mode = 'places' | 'routes' | 'songs';
type Filter = CategoryCode | 'all';
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
const noRouteStops: string[] = [];
const mapCategories: CategoryCode[] = Array.from(new Set(places.map((place) => place.category)));
type SharedView = { kind: 'durak' | 'turku'; id: string };

function resolveSharedView(): SharedView | null {
  if (typeof window === 'undefined') return null;
  const [kind, rawId] = window.location.hash.slice(1).split('/', 2);
  if (!rawId || (kind !== 'durak' && kind !== 'turku')) return null;
  let id: string;
  try { id = decodeURIComponent(rawId); } catch { return null; }
  if (kind === 'durak' && places.some((place) => place.id === id)) return { kind, id };
  if (kind === 'turku' && songs.some((song) => song.id === id)) return { kind, id };
  return null;
}

function formatDistance(meters: number): string {
  return meters >= 1000 ? `${(meters / 1000).toFixed(1).replace('.', ',')} km` : `${Math.round(meters)} m`;
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${Math.max(1, Math.round(minutes))} dk`;
  const hours = Math.floor(minutes / 60);
  const rest = Math.round(minutes % 60);
  return rest ? `${hours} sa ${rest} dk` : `${hours} sa`;
}

function SourceList({ items, compact = false }: { items: LinkSource[]; compact?: boolean }) {
  const uniqueItems = items.filter((source, index, all) => all.findIndex((item) => item.label === source.label && item.url === source.url) === index);
  return (
    <ul className={`source-list ${compact ? 'is-compact' : ''}`}>
      {uniqueItems.map((source, index) => (
        <li key={`${source.label}-${source.url ?? ''}-${index}`}>
          {!source.url ? (
            <span>{source.label}</span>
          ) : source.url.startsWith('#') ? (
            <a href={source.url}>{source.label}</a>
          ) : (
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label}<ExternalLink size={12} aria-hidden="true" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

function StorySources({ label, items }: { label: string; items: LinkSource[] }) {
  const uniqueItems = items.filter((source, index, all) => all.findIndex((item) => item.label === source.label && item.url === source.url) === index);
  if (!uniqueItems.length) return null;
  return <aside className="story-sources" aria-label={label}>
    <strong><BookOpen size={13} /> {label}</strong>
    <SourceList items={uniqueItems} compact />
  </aside>;
}

function CategoryFilter({ value, onChange }: { value: Filter; onChange: (value: Filter) => void }) {
  return (
    <div className="category-filter-wrap">
      <div className="category-filters" role="group" aria-label="Harita ve mekân sınıfı filtresi">
      <button type="button" aria-pressed={value === 'all'} className={value === 'all' ? 'active' : ''} onClick={() => onChange('all')}>Tümü</button>
      {mapCategories.map((code) => (
        <button
          type="button"
          key={code}
          className={value === code ? 'active' : ''}
          aria-pressed={value === code}
          onClick={() => onChange(code)}
          title={categoryInfo[code].detail}
        ><i style={{ background: categoryInfo[code].color }} /><span>{categoryInfo[code].title.replace(' coğrafya', '')}</span></button>
      ))}
      </div>
    </div>
  );
}

function StoryText({ body }: { body: string }) {
  return <>{body.split(/\n\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</>;
}

function PhotoGallery({ title, photos, song = false }: { title: string; photos: PhotoCredit[]; song?: boolean }) {
  const gallery = photos.slice(0, 3);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const galleryKey = gallery.map((photo) => photo.src).join('|');
  useEffect(() => { setActiveIndex(0); setImageFailed(false); }, [title, galleryKey]);
  const safeIndex = gallery.length ? activeIndex % gallery.length : 0;
  const current = gallery[safeIndex];
  if (!current) return null;
  const move = (delta: number) => { setActiveIndex((index) => (index + delta + gallery.length) % gallery.length); setImageFailed(false); };
  const handleImageError = () => {
    if (safeIndex < gallery.length - 1) {
      setActiveIndex(safeIndex + 1);
      setImageFailed(false);
      return;
    }
    setImageFailed(true);
  };
  return (
    <figure className={`detail-photo photo-gallery ${song ? 'song-photo' : ''}`} aria-label={`${title} fotoğraf galerisi`}>
      <div className="gallery-image-wrap">
        {imageFailed ? <div className="gallery-image-fallback" role="img" aria-label={`${title} fotoğrafı yüklenemedi`}><ImageOff size={30} /><strong>Fotoğraf şu an yüklenemedi</strong><span>Kaynak ve lisans künyesi aşağıda duruyor.</span></div> : <img src={current.src.startsWith('http') ? current.src : publicAsset(current.src)} alt={current.alt} onError={handleImageError} />}
        {gallery.length > 1 && <>
          <button className="gallery-arrow gallery-previous" onClick={() => move(-1)} aria-label={`${title}: önceki fotoğraf`}><SkipBack size={17} /></button>
          <button className="gallery-arrow gallery-next" onClick={() => move(1)} aria-label={`${title}: sonraki fotoğraf`}><SkipForward size={17} /></button>
          <span className="gallery-counter" aria-live="polite">{safeIndex + 1} / {gallery.length}</span>
        </>}
      </div>
      <figcaption>
        <span className="gallery-credit"><strong>{current.mediaType === 'illustration' ? 'Çizim' : 'Fotoğraf'}: {current.author}</strong><span> · {current.sourceUrl ? <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer">Kaynak <ExternalLink size={11} /></a> : current.sourceLabel} · {current.licenseUrl ? <a href={current.licenseUrl} target="_blank" rel="noopener noreferrer">{current.license} <ExternalLink size={11} /></a> : current.license}</span>
          {current.note && <small className="photo-note">{current.note}</small>}
        </span>
        {gallery.length > 1 && <span className="gallery-dots" role="group" aria-label="Fotoğraf seç">
          {gallery.map((photo, index) => <button key={photo.src} className={safeIndex === index ? 'active' : ''} onClick={() => { setActiveIndex(index); setImageFailed(false); }} aria-label={`${title}: ${index + 1}. fotoğrafı göster`} aria-pressed={safeIndex === index} />)}
        </span>}
      </figcaption>
    </figure>
  );
}

function PlaceDetail({
  place,
  onSong,
  onAddStop,
}: {
  place: Place;
  onSong: (song: Song) => void;
  onAddStop: (place: Place) => void;
}) {
  const category = categoryInfo[place.category];
  const related = songs.flatMap((song) => song.placeLinks.filter((link) => link.placeId === place.id).map((link) => ({ link, song })));
  const mapLink = place.coordinateSource;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.coordinates[0]},${place.coordinates[1]}`;
  const galleryPhotos = [place.photo, ...(place.photos ?? [])].filter((photo): photo is PhotoCredit => Boolean(photo)).slice(0, 3);
  const featuredIndex = featuredPlaceIds.indexOf(place.id);

  return (
    <article className="detail-card" aria-live="polite">
      {galleryPhotos.length ? <PhotoGallery title={place.shortName} photos={galleryPhotos} /> : (
        <div className="photo-placeholder" role="img" aria-label={`${place.name} için fotoğraf yerine harita işareti gösteriliyor`}>
          <MapPinned size={30} strokeWidth={1.3} />
          <span>Bu durak için lisansı ve yer eşleşmesi doğrulanmış fotoğraf bulunamadı.</span>
        </div>
      )}
      <div className="detail-body">
        <div className="detail-eyebrow"><span className="category-mark" style={{ background: category.color }} />{category.title}<span>·</span>{place.district}</div>
        {featuredIndex >= 0 && <span className="featured-place-label">DİYARBAKIR TÜRKÜ HARİTASI · {String(featuredIndex + 1).padStart(2, '0')}</span>}
        <h2>{place.name}</h2>
        <p className="detail-summary">{place.summary}</p>
        <div className="story-block">
          <span className="story-kind">{place.category === 'DOG' ? 'COĞRAFİ KAYIT' : 'TARİHÎ KAYIT'}</span>
          <div className="story-heading"><BookOpen size={15} /><h3>{place.story.heading}</h3></div>
          <StoryText body={place.story.body} />
          <ReadAloud title={place.story.heading} text={place.story.body} />
            <StorySources label="Tarihî anlatının kaynakları" items={place.story.sources} />
        </div>
        {place.folkStory && <div className="story-block folk-story-block">
          <span className="story-kind">{place.folkStory.kind ?? 'HALK ANLATISI · SÖZLÜ BELLEK'}</span>
          <div className="story-heading"><BookOpen size={15} /><h3>{place.folkStory.heading}</h3></div>
          <StoryText body={place.folkStory.body} />
          <ReadAloud title={place.folkStory.heading} text={place.folkStory.body} />
          <StorySources label="Rivayet / sözlü anlatı kaynakları" items={place.folkStory.sources} />
        </div>}
        <div className="evidence-block">
          <div className="block-label"><ShieldCheck size={14} /> TÜRKÜ – MEKÂN BAĞI</div>
          {related.length ? related.map(({ link, song }) => song && (
            <button className="evidence-link" key={`${song.id}-${link.status}`} onClick={() => onSong(song)}>
              <span className="evidence-song-icon"><AudioLines size={15} /></span>
              <span className="evidence-song-copy"><strong>{song.title}</strong></span>
              <ArrowRight size={15} />
            </button>
          )) : <p className="no-evidence">Bu yer için sağlanan kaynaklarda doğrulanmış tekil bir türkü bağı bulunmadı. Yer hikâyesi müzik kaydından ayrı gösteriliyor.</p>}
        </div>

        <div className="coordinate-note"><LocateFixed size={14} /><span>{place.coordinateNote}<span className="coordinate-sources">Konum kaynakları: {(place.coordinateSources ?? [mapLink]).map((source, index) => <span key={`${source.label}-${index}`}>{index > 0 && ' · '}{source.url ? <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ExternalLink size={10} /></a> : source.label}</span>)}</span></span></div>
        <a className="button button-outline button-full directions-link" href={directionsUrl} target="_blank" rel="noopener noreferrer"><MapPinned size={15} /> Telefon harita uygulamasında yol tarifi al</a>
        <QRCodeShare kind="durak" id={place.id} title={place.shortName} />
        <button className="button button-outline button-full" onClick={() => onAddStop(place)}><Plus size={15} /> Rotama durak olarak ekle</button>
      </div>
    </article>
  );
}

function SongDetail({ song, onPlay, isPlaying, onPlace }: { song: Song; onPlay: (song: Song) => void; isPlaying: boolean; onPlace: (place: Place) => void }) {
  const tiedPlaces = song.placeLinks.map((link) => ({ link, place: places.find((place) => place.id === link.placeId) })).filter((item) => item.place);
  const featured = tiedPlaces.find(({ place }) => place?.photo);
  const featuredPlace = featured?.place;
  const featuredPhotos = featuredPlace ? [featuredPlace.photo, ...(featuredPlace.photos ?? [])].filter((photo): photo is PhotoCredit => Boolean(photo)).slice(0, 3) : [];
  return (
    <article className="song-detail detail-card">
      {featuredPhotos.length ? <PhotoGallery title={featuredPlace!.shortName} photos={featuredPhotos} song /> : <div className="song-no-place-image"><AudioLines size={36} /><span>{tiedPlaces[0]?.place ? `${tiedPlaces[0].place.shortName} için doğrulanmış fotoğraf yok.` : 'Bu eser için kesin tarihî mekân bağlantısı doğrulanmadı.'}</span><small>Yanlış konum veya mekân fotoğrafı eklenmedi.</small></div>}
      <div className="detail-body">
        <div className="detail-eyebrow"><span className="category-mark" style={{ background: '#bd6a4a' }} />DİYARBAKIR YÖRESİ · TÜRKÜ KAYDI</div>
        <h2>{song.title}{song.alternateTitle && <span className="alternate-title">{song.alternateTitle}</span>}</h2>
        <p className="detail-summary">{song.repertory}</p>
        <div className="song-recording"><Headphones size={15} /><span><strong>İcra / kaynak kişi: {song.performer}</strong><small>{song.recording}</small><small className="composition-credit">{song.compositionCredit ?? 'Beste ve söz bilgisi: kaynaklarda belirtilmemiş.'}</small></span></div>
        <div className="story-block song-story">
          <div className="story-heading"><BookOpen size={15} /><h3>{song.storyHeading}</h3></div>
          <StoryText body={song.story} />
          <ReadAloud title={song.title} text={[song.story, ...(song.storyVariants ?? []).map((variant) => `${variant.heading}. ${variant.body}`)].join('\n\n')} />
          {song.storySources?.length ? <StorySources label="Ana türkü anlatısının kaynakları" items={song.storySources} /> : null}
          {song.storyVariants?.map((variant) => <div className="variant-card" key={variant.heading}><strong>{variant.heading}</strong><StoryText body={variant.body} />{variant.sources?.length ? <StorySources label={`${variant.heading} kaynakları`} items={variant.sources} /> : null}</div>)}
          <StorySources label="Repertuvar, kayıt ve ek kaynaklar" items={song.sources} />
        </div>
        {tiedPlaces.map(({ place }) => {
          if (!place) return null;
          const relationLabel = 'TÜRKÜYLE İLİŞKİLİ DURAK';
          const placePhotos = [place.photo, ...(place.photos ?? [])].filter((photo): photo is PhotoCredit => Boolean(photo)).slice(0, 3);
          return (
            <section className="linked-place-narrative" key={`${song.id}-${place.id}`} aria-label={`${place.name} hikâyesi ve türkü bağlantısı`}>
              {place.id !== featuredPlace?.id && placePhotos.length > 0 && <PhotoGallery title={place.shortName} photos={placePhotos} song />}
              <div className="linked-place-heading">
                <span className="story-kind">{relationLabel}</span>
                <h3>{place.name}</h3>
              </div>
              <div className="story-block">
                <span className="story-kind">{place.category === 'DOG' ? 'MEKÂNIN COĞRAFİ ÖYKÜSÜ' : 'MEKÂNIN TARİHÎ HİKÂYESİ'}</span>
                <div className="story-heading"><BookOpen size={15} /><h3>{place.story.heading}</h3></div>
                <StoryText body={place.story.body} />
                <StorySources label="Mekân tarihinin kaynakları" items={place.story.sources} />
              </div>
              <button className="text-link linked-place-open" onClick={() => onPlace(place)}>Atlas durağını aç <ArrowRight size={14} /></button>
            </section>
          );
        })}

        <QRCodeShare kind="turku" id={song.id} title={song.title} />

        {song.audioId ? (
          <>
            <button className={`button ${isPlaying ? 'button-playing' : 'button-primary'} button-full play-song-button`} onClick={() => onPlay(song)}>
              {isPlaying ? <><Pause size={16} fill="currentColor" /> Çalmayı durdur</> : <><Play size={16} fill="currentColor" /> Türküyü dinle</>}
            </button>
            {isPlaying && <YouTubePlayer videoId={song.audioId} title={song.title} performer={song.performer} sourceUrl={song.audioUrl} />}
          </>
        ) : <div className="song-unavailable" role="status">
          <Headphones size={17} />
          <div><strong>Bu eser için doğrulanmış, gömülebilir YouTube kaydı bulunamadı.</strong><p>Repertuvar ve yayın kaynağını buradan inceleyebilirsin.</p></div>
          <a className="text-link" href={song.audioUrl} target="_blank" rel="noopener noreferrer">Kaynağı aç <ExternalLink size={12} /></a>
        </div>}

        <div className="evidence-block">
          <div className="block-label"><MapPinned size={14} /> ATLASTAKİ İLİŞKİLİ DURAKLAR</div>
          {tiedPlaces.length ? tiedPlaces.map(({ place }) => {
            if (!place) return null;
            return <button className="related-place" key={place.id} onClick={() => onPlace(place)}><span>⌖</span><strong>{place.shortName}</strong><ArrowRight size={14} /></button>;
          }) : <p className="no-evidence">Bu türkünün atlasla doğrulanmış belirli bir mekân bağı yok.</p>}
        </div>
      </div>
    </article>
  );
}

function RouteBuilder({
  selectedStops,
  onAdd,
  onRemove,
  onMove,
  onBuild,
  onPreset,
  activeRoute,
  routeResult,
  routeError,
  routeLoading,
  addedNotice,
  networkSource,
  routeMode,
  onRouteModeChange,
  routeFromLocation,
  userPosition,
  onToggleRouteStart,
  onClear,
  onSelectPlace,
}: {
  selectedStops: string[];
  onAdd: (id: string) => void;
  onRemove: (id: string) => void;
  onMove: (index: number, delta: -1 | 1) => void;
  onBuild: () => void;
  onPreset: (route: CultureRoute) => void;
  activeRoute: CultureRoute | null;
  routeResult: RouteResult | null;
  routeError: string;
  routeLoading: boolean;
  addedNotice: string;
  networkSource: string;
  routeMode: RouteMode;
  onRouteModeChange: (mode: RouteMode) => void;
  routeFromLocation: boolean;
  userPosition: [number, number] | null;
  onToggleRouteStart: () => void;
  onClear: () => void;
  onSelectPlace: (place: Place) => void;
}) {
  const [placeToAdd, setPlaceToAdd] = useState('');
  const available = places.filter((place) => !selectedStops.includes(place.id));
  return (
    <div className="route-panel">
      <div className="panel-eyebrow"><RouteIcon size={14} /> YÜRÜYÜŞ VE OTOMOBİL ROTALARI</div>
      <h2>Rotam</h2>
      <p className="panel-lede">Durak sırasını oluştur, ulaşım türünü seç ve güzergâhı harita üzerinde çiz.</p>
      <div className="route-presets">
        <div className="block-label"><RouteIcon size={14} /> HAZIR ROTALAR</div>
        {routes.map((route) => (
          <button className={`route-option ${activeRoute?.id === route.id ? 'is-active' : ''}`} key={route.id} onClick={() => onPreset(route)}>
            <span className="route-color" style={{ backgroundColor: route.color }} />
            <span className="route-option-copy"><strong>{route.title}</strong><small>{route.subtitle}</small><em>{route.durationHint}</em></span>
            {activeRoute?.id === route.id ? <span className="selected-tag">SEÇİLİ</span> : <ArrowRight size={15} />}
          </button>
        ))}
      </div>

      <div className="custom-builder">
        <div className="builder-title"><span className="block-label"><MapPinned size={14} /> KENDİ ROTANI OLUŞTUR</span><span>{selectedStops.length + (routeFromLocation ? 1 : 0)} nokta</span></div>
        <div className="route-mode-select" role="group" aria-label="Rota ulaşım türü">
          <button type="button" className={routeMode === 'walking' ? 'active' : ''} aria-pressed={routeMode === 'walking'} onClick={() => onRouteModeChange('walking')}><Footprints size={15} /> Yürüyüş</button>
          <button type="button" className={routeMode === 'driving' ? 'active' : ''} aria-pressed={routeMode === 'driving'} onClick={() => onRouteModeChange('driving')}><Car size={15} /> Otomobil</button>
        </div>
        <div className="route-location-control">
          <button type="button" className={`route-location-toggle ${routeFromLocation ? 'active' : ''}`} aria-pressed={routeFromLocation} onClick={onToggleRouteStart}>
            <LocateFixed size={15} /> {routeFromLocation ? 'Konumum başlangıç noktası' : 'Konumumdan başlat'}
          </button>
          <p>{routeFromLocation
            ? userPosition ? 'Mavi nokta başlangıçtır. Konum yalnızca rota hesabı için rota servisine gider.' : 'Başlangıç konumu için tarayıcı izni bekleniyor.'
            : 'İstersen izin verip güncel konumunu ilk durak yapabilirsin.'}</p>
        </div>
        <div className="add-stop-row">
          <label className="sr-only" htmlFor="route-place-select">Eklenecek tarihî yeri seç</label>
          <select id="route-place-select" value={placeToAdd} onChange={(event) => setPlaceToAdd(event.target.value)}>
            <option value="">Durak seç…</option>
            {available.map((place) => <option value={place.id} key={place.id}>{place.name}</option>)}
          </select>
          <button className="icon-button add-stop-button" aria-label="Seçilen durağı rotaya ekle" disabled={!placeToAdd} onClick={() => { onAdd(placeToAdd); setPlaceToAdd(''); }}><Plus size={17} /></button>
        </div>
        <ol className="builder-stop-list">
          {selectedStops.length === 0 ? <li className="builder-empty">Bir yer seçerek rotana ilk durağı ekle.</li> : selectedStops.map((id, index) => {
            const place = places.find((item) => item.id === id);
            if (!place) return null;
            return (
              <li className="builder-stop" key={id}>
                <span className="stop-index">{String(index + 1).padStart(2, '0')}</span>
                <button className="builder-stop-name" onClick={() => onSelectPlace(place)}>{place.name}</button>
                <span className="builder-stop-controls">
                  <button aria-label={`${place.name} durağını yukarı taşı`} disabled={index === 0} onClick={() => onMove(index, -1)}><ArrowUp size={14} /></button>
                  <button aria-label={`${place.name} durağını aşağı taşı`} disabled={index === selectedStops.length - 1} onClick={() => onMove(index, 1)}><ArrowDown size={14} /></button>
                  <button aria-label={`${place.name} durağını rotadan çıkar`} onClick={() => onRemove(id)}><X size={14} /></button>
                </span>
              </li>
            );
          })}
        </ol>
        {addedNotice && <p className="builder-notice" role="status">{addedNotice}</p>}
        <div className="builder-actions">
          <button className="button button-primary" disabled={selectedStops.length < (routeFromLocation ? 1 : 2) || routeLoading || (routeFromLocation && !userPosition)} onClick={onBuild}>
            {routeLoading ? <><span className="spinner" /> Hesaplanıyor</> : <><RouteIcon size={15} /> Rotayı haritada çiz</>}
          </button>
          {(activeRoute || selectedStops.length > 0) && <button className="text-button" onClick={onClear}>Temizle</button>}
        </div>
        {routeLoading && <p className="route-state info" role="status">{routeMode === 'walking' ? 'Yerel OpenStreetMap yaya ağı üzerinde rota hesaplanıyor…' : 'OpenStreetMap yol ağı üzerinden otomobil rotası hesaplanıyor…'}</p>}
        {routeError && <p className="route-state error" role="alert"><CircleHelp size={15} />{routeError}</p>}
        {routeResult && activeRoute && <div className="route-summary" aria-live="polite"><div><strong>{formatDistance(routeResult.distanceMeters)}</strong><small>yaklaşık mesafe</small></div><div><strong>{formatDuration(routeResult.durationMinutes)}</strong><small>{routeMode === 'walking' ? 'yürüyüş tahmini' : 'sürüş tahmini'}</small></div></div>}
        <p className="route-disclaimer"><ShieldCheck size={13} /> {routeMode === 'walking' ? 'Yürüyüş çizgisi yerel OSM verisinden hesaplanır; geçişler, merdivenler ve erişilebilirlik sahada doğrulanmamıştır.' : 'Otomobil çizgisi OSRM yol servisi ve OSM verisini kullanır; süre tahminidir, canlı trafik veya navigasyon değildir.'}</p>
        {routeMode === 'walking' && networkSource && <p className="network-source">Yaya ağı: {networkSource}. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap · ODbL</a></p>}
        {routeMode === 'driving' && <p className="network-source">Otomobil ağı: <a href="https://project-osrm.org/docs/v26.6.1/http.html" target="_blank" rel="noopener noreferrer">OSRM · OpenStreetMap</a>. Bu herkese açık demo hizmetinin sürekliliği garanti edilmez.</p>}
      </div>
    </div>
  );
}

function SongCatalogue({ songsList, selectedSong, onPlay, isPlaying, onPlace }: {
  songsList: Song[];
  selectedSong: Song;
  onPlay: (song: Song) => void;
  isPlaying: boolean;
  onPlace: (place: Place) => void;
}) {
  const [query, setQuery] = useState('');
  const visibleSongs = songsList.filter((song) => {
    const haystack = `${song.title} ${song.alternateTitle ?? ''} ${song.repertory} ${song.performer} ${song.story} ${song.storyVariants?.map((variant) => `${variant.heading} ${variant.body}`).join(' ') ?? ''}`;
    return haystack.toLocaleLowerCase('tr').includes(query.trim().toLocaleLowerCase('tr'));
  });
  return (
    <div className="catalogue-panel">
      <div className="panel-eyebrow"><AudioLines size={14} /> TÜRKÜ ARŞİVİ · {songsList.length} KAYIT</div>
      <h2>Türkü arşivi</h2>
      <p className="panel-lede">Türküleri, ilişkili durakları, hikâyeleri ve yayın kayıtlarını birlikte keşfet.</p>
      <label className="catalogue-search"><Search size={15} /><span className="sr-only">Türkü arşivinde ara</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Türkü, sanatçı veya hikâyede ara" />{query && <button type="button" aria-label="Türkü aramasını temizle" onClick={() => setQuery('')}><X size={14} /></button>}</label>
      <p className="catalogue-count" aria-live="polite">{visibleSongs.length} / {songsList.length} türkü gösteriliyor</p>
      <div className="catalogue-detail-wrap">
        <span className="eyebrow">SEÇİLİ TÜRKÜ · MEKÂN, HİKÂYE VE KAYNAKLAR</span>
        <SongDetail song={selectedSong} onPlay={onPlay} isPlaying={isPlaying} onPlace={onPlace} />
      </div>
      <div className="song-catalogue-list">
        {visibleSongs.map((song, index) => {
          const option = <>
            <span className="song-order">{String(index + 1).padStart(2, '0')}</span>
            <span className="song-option-copy"><strong>{song.title}</strong><small>{song.repertory}</small><em>{song.performer}</em></span>
            {song.audioId ? (selectedSong.id === song.id && isPlaying ? <Volume2 size={16} /> : <Play size={15} />) : <BookOpen size={15} />}
          </>;
          const className = `song-option ${selectedSong.id === song.id ? 'is-active' : ''}`;
          return <button type="button" className={className} key={song.id} onClick={() => onPlay(song)}>{option}</button>;
        })}
        {!visibleSongs.length && <p className="catalogue-empty">Bu aramayla eşleşen türkü yok. Başlığı, sanatçıyı veya başka bir sözcüğü deneyin.</p>}
      </div>
      <p className="catalogue-limit"><ShieldCheck size={14} /> Her kayıt için kaynaklar ve mekân bağlantısı ayrı gösterilir.</p>
    </div>
  );
}

function MethodSection() {
  return (
    <section className="method-section" id="yontem">
      <div className="section-heading">
        <div><span className="eyebrow">DİTÜRKAT · KAYNAK VE KULLANIM</span><h2>Kaynakça</h2></div>
      </div>
      <details className="method-disclosure">
        <summary>Kaynakça ve harita sınıfları <ChevronDown size={15} /></summary>
        <div className="bibliography"><div className="block-label"><BookOpen size={14} /> TÜRKÜ VE ARAŞTIRMA KAYNAKLARI</div><SourceList items={researchBaseSources} /></div>
        <div className="bibliography"><div className="block-label"><BookOpen size={14} /> MEKÂN, HARİTA VE GÖRSEL KAYNAKLARI</div><SourceList items={methodologySources} /></div>
      </details>
      <nav className="source-pages-links" aria-label="Ayrıntılı kaynak sayfaları">
        <a href="kaynak/tez/">Tez ve araştırmalar</a>
        <a href="kaynak/pdf/">PDF künyeleri</a>
        <a href="kaynak/repertuvar/">Türkü repertuvarı</a>
        <a href="kaynak/ornek/">Kaynak kullanım yöntemi</a>
      </nav>
    </section>
  );
}

export default function App() {
  const [sharedView] = useState(resolveSharedView);
  const [mode, setMode] = useState<Mode>(() => sharedView?.kind === 'turku' ? 'songs' : 'places');
  const [selectedPlaceId, setSelectedPlaceId] = useState(() => sharedView?.kind === 'durak' ? sharedView.id : 'mardin-kapi');
  const [selectedSongId, setSelectedSongId] = useState(() => sharedView?.kind === 'turku' ? sharedView.id : 'mardin-kapi');
  const [playingSongId, setPlayingSongId] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [customStops, setCustomStops] = useState<string[]>([]);
  const [activeRoute, setActiveRoute] = useState<CultureRoute | null>(null);
  const [routeMode, setRouteMode] = useState<RouteMode>('walking');
  const [routeResult, setRouteResult] = useState<RouteResult | null>(null);
  const [routeError, setRouteError] = useState('');
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeFromLocation, setRouteFromLocation] = useState(false);
  const [addedNotice, setAddedNotice] = useState('');
  const [network, setNetwork] = useState<WalkingNetwork | null>(null);
  const [networkFailed, setNetworkFailed] = useState(false);
  const [userPosition, setUserPosition] = useState<[number, number] | null>(null);
  const [locationError, setLocationError] = useState('');
  const [watchingLocation, setWatchingLocation] = useState(false);
  const locationWatchId = useRef<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedPlace = places.find((place) => place.id === selectedPlaceId) ?? places[0]!;
  const selectedSong = songs.find((song) => song.id === selectedSongId) ?? songs[0]!;
  const activeSong = songs.find((song) => song.id === playingSongId) ?? null;

  useEffect(() => () => {
    if (locationWatchId.current !== null) navigator.geolocation?.clearWatch(locationWatchId.current);
  }, []);

  const toggleLocation = () => {
    if (locationWatchId.current !== null) {
      navigator.geolocation?.clearWatch(locationWatchId.current);
      locationWatchId.current = null;
      setWatchingLocation(false);
      setUserPosition(null);
      setLocationError('');
      return;
    }
    if (!navigator.geolocation) {
      setLocationError('Bu tarayıcı konum paylaşımını desteklemiyor.');
      return;
    }
    setLocationError('');
    locationWatchId.current = navigator.geolocation.watchPosition(
      (position) => setUserPosition([position.coords.latitude, position.coords.longitude]),
      (error) => {
        setLocationError(error.code === error.PERMISSION_DENIED ? 'Konum izni verilmedi; atlası konumsuz kullanabilirsin.' : 'Konum alınamadı; biraz sonra yeniden dene.');
        if (locationWatchId.current !== null) navigator.geolocation.clearWatch(locationWatchId.current);
        locationWatchId.current = null;
        setWatchingLocation(false);
        setUserPosition(null);
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 },
    );
    setWatchingLocation(true);
  };

  const visiblePlaces = useMemo(() => {
    const query = search.trim().toLocaleLowerCase('tr');
    return places.filter((place) => {
      const matchesFilter = filter === 'all' || place.category === filter;
      const linkedSongs = songs.filter((song) => song.placeLinks.some((link) => link.placeId === place.id)).map((song) => song.title).join(' ');
      const matchesQuery = !query || `${place.name} ${place.district} ${place.summary} ${place.story.body} ${linkedSongs}`.toLocaleLowerCase('tr').includes(query);
      return matchesFilter && matchesQuery;
    });
  }, [search, filter]);

  useEffect(() => {
    const url = `${import.meta.env.BASE_URL}data/walking-network.geojson`;
    fetch(url).then(async (response) => {
      if (!response.ok) throw new Error(`Yaya ağı verisi yüklenemedi (${response.status}).`);
      return response.json() as Promise<WalkingNetwork>;
    }).then((data) => {
      if (!data.features?.length) throw new Error('Yaya ağı verisi boş.');
      setNetwork(data);
    }).catch(() => setNetworkFailed(true));
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#rotam') setMode('routes');
    if (hash === '#turkuler') setMode('songs');
    if (sharedView) window.setTimeout(() => document.querySelector('#atlas-panel .detail-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
  }, []);

  useEffect(() => {
    if (visiblePlaces.length && !visiblePlaces.some((place) => place.id === selectedPlaceId)) {
      setSelectedPlaceId(visiblePlaces[0]!.id);
    }
  }, [visiblePlaces, selectedPlaceId]);

  useEffect(() => {
    if (!activeRoute) return;
    const routePlaces = activeRoute.stops.map((id) => places.find((place) => place.id === id)).filter((place): place is Place => Boolean(place));
    if (routeFromLocation && !userPosition) {
      setRouteResult(null);
      setRouteLoading(false);
      setRouteError('Bu rotayı çizmek için önce tarayıcı konum izni vermelisin.');
      return;
    }
    const routePoints: RoutePoint[] = [
      ...(routeFromLocation && userPosition ? [{ coordinates: userPosition, shortName: 'Konumum' }] : []),
      ...routePlaces,
    ];
    setRouteError('');
    setRouteResult(null);
    if (routeMode === 'walking' && !network) {
      if (networkFailed) {
        setRouteLoading(false);
        setRouteError('Yerel yaya ağı yüklenemedi. Bu rotayı şu anda hesaplamak mümkün değil.');
      } else {
        setRouteLoading(true);
      }
      return;
    }
    setRouteLoading(true);
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        if (routeMode === 'driving') {
          setRouteResult(await calculateDrivingRoute(routePoints, controller.signal));
        } else {
          setRouteResult(calculateWalkingRoute(network!, routePoints, routeFromLocation));
        }
      } catch (error) {
        if (!controller.signal.aborted) setRouteError(error instanceof Error ? error.message : 'Rota hesaplanırken bir sorun oluştu.');
      } finally {
        if (!controller.signal.aborted) setRouteLoading(false);
      }
    // The shared OSRM demo asks clients to stay under roughly one request per
    // second. Live-position updates therefore have a small debounce window.
    }, routeMode === 'driving' ? 1200 : 24);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [activeRoute, network, networkFailed, routeMode, routeFromLocation, userPosition]);

  const changeMode = (nextMode: Mode) => {
    if (nextMode !== 'songs') setPlayingSongId(null);
    setMode(nextMode);
  };

  const scrollToWorkspace = (nextMode: Mode, hash: string) => {
    changeMode(nextMode);
    setMobileMenuOpen(false);
    history.replaceState(null, '', hash);
    document.querySelector('#atlas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectSong = (song: Song, startPlaying = false) => {
    setSelectedSongId(song.id);
    setMode('songs');
    setMobileMenuOpen(false);
    history.replaceState(null, '', '#turkuler');
    if (startPlaying) {
      if (song.audioId) setPlayingSongId(song.id);
      else setPlayingSongId(null);
    }
    window.setTimeout(() => document.querySelector('.catalogue-detail-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const toggleSongPlayback = (song: Song) => {
    setSelectedSongId(song.id);
    setMode('songs');
    setMobileMenuOpen(false);
    history.replaceState(null, '', '#turkuler');
    if (!song.audioId) {
      setPlayingSongId(null);
      window.setTimeout(() => document.querySelector('.catalogue-detail-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
      return;
    }
    setPlayingSongId((current) => current === song.id ? null : song.id);
    window.setTimeout(() => document.querySelector('.catalogue-detail-wrap')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
  };

  const addRouteStop = (place: Place) => {
    setCustomStops((current) => current.includes(place.id) ? current : [...current, place.id]);
    setActiveRoute(null);
    setRouteResult(null);
    setRouteError('');
    setAddedNotice(`${place.shortName} durak listene eklendi.`);
    setMode('routes');
    window.setTimeout(() => setAddedNotice(''), 3200);
  };

  const activateRoute = (route: CultureRoute) => {
    if (route.recommendedMode) setRouteMode(route.recommendedMode);
    setActiveRoute(route);
    setCustomStops(route.stops);
    setRouteError('');
    setRouteResult(null);
  };

  const addStop = (id: string) => {
    setCustomStops((current) => current.includes(id) ? current : [...current, id]);
    setActiveRoute(null);
    setRouteResult(null);
    setRouteError('');
  };

  const moveStop = (index: number, delta: -1 | 1) => {
    setCustomStops((current) => {
      const next = [...current];
      const target = index + delta;
      if (target < 0 || target >= next.length) return current;
      [next[index], next[target]] = [next[target]!, next[index]!];
      return next;
    });
    setActiveRoute(null);
    setRouteResult(null);
  };

  const buildCustomRoute = () => {
    if (customStops.length < (routeFromLocation ? 1 : 2)) return;
    const routeColor = routeMode === 'driving' ? '#3478c6' : '#477968';
    setActiveRoute({
      id: `custom-${customStops.join('-')}`,
      title: 'Özel Diyarbakır rotam',
      subtitle: customStops.map((id) => places.find((place) => place.id === id)?.shortName).filter(Boolean).join(' · '),
      description: `Durak sırasını sen belirledin; ${routeMode === 'walking' ? 'yaya rotası yerel OSM ağından' : 'otomobil rotası OSRM yol ağından'} hesaplanıyor.`,
      stops: customStops,
      color: routeColor,
      durationHint: routeMode === 'walking' ? 'Yaklaşık yaya süresi · canlı navigasyon değildir' : 'Yaklaşık sürüş süresi · canlı trafik içermez',
    });
  };

  const toggleRouteStart = () => {
    const enabling = !routeFromLocation;
    setRouteFromLocation(enabling);
    if (enabling && !userPosition && locationWatchId.current === null) toggleLocation();
  };

  const clearRoute = () => { setActiveRoute(null); setRouteResult(null); setRouteError(''); setRouteLoading(false); setRouteFromLocation(false); };

  const playAdjacentSong = (direction: -1 | 1) => {
    if (!songs.length) return;
    const playableSongs = songs.filter((song) => song.audioId);
    const index = Math.max(0, playableSongs.findIndex((song) => song.id === playingSongId));
    const next = playableSongs[(index + direction + playableSongs.length) % playableSongs.length]!;
    setSelectedSongId(next.id);
    setPlayingSongId(next.id);
    setMode('songs');
  };

  const navigateMethod = () => {
    setPlayingSongId(null);
    setMobileMenuOpen(false);
    history.replaceState(null, '', '#yontem');
    document.querySelector('#yontem')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const routeMapResult = activeRoute ? routeResult : null;
  const routeStopIds = activeRoute?.stops ?? noRouteStops;
  const mapPlaceIds = new Set([...visiblePlaces.map((place) => place.id), ...routeStopIds]);
  const mapPlaces = places.filter((place) => mapPlaceIds.has(place.id));
  const networkSource = network?.metadata?.sourceTimestamp ? `OpenStreetMap · ${network.metadata.sourceTimestamp}` : networkFailed ? 'yüklenemedi' : 'yükleniyor';
  const currentFilterLabel = filter === 'all' ? 'Tüm sınıflar' : categoryInfo[filter].title;

  return (
    <div className="site-shell">
      <a className="skip-link" href="#atlas">İçeriğe atla</a>
      <header className="site-header">
        <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label="Diyarbakır’ın Türkü Haritası ana sayfa">
          <span className="brand-symbol"><MapIcon size={20} strokeWidth={1.5} /><i>♫</i></span>
          <span className="brand-wordmark"><strong>Diyarbakır’ın Türkü Haritası</strong><small>DİTÜRKAT · MÜZİK COĞRAFYASI ATLASI</small></span>
        </a>
        <button className="mobile-menu-toggle" aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>{mobileMenuOpen ? <X /> : <Menu />}</button>
        <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label="Ana menü">
          <a className={mode === 'places' ? 'current' : ''} href="#atlas" onClick={(event) => { event.preventDefault(); scrollToWorkspace('places', '#atlas'); }}>Atlas</a>
          <a className={mode === 'routes' ? 'current' : ''} href="#rotam" onClick={(event) => { event.preventDefault(); scrollToWorkspace('routes', '#rotam'); }}>Rotam</a>
          <a className={mode === 'songs' ? 'current' : ''} href="#turkuler" onClick={(event) => { event.preventDefault(); scrollToWorkspace('songs', '#turkuler'); }}>Türküler</a>
          <a href="#yontem" onClick={(event) => { event.preventDefault(); navigateMethod(); }}>Kaynakça</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
          <div className="hero-eyebrow"><span className="eyebrow-line" /><span className="hero-eyebrow-copy">DİTÜRKAT · MÜZİK COĞRAFYASI · DİYARBAKIR</span></div>
            <h1>Diyarbakır’ı<br /><em>ezgilerinden</em><br />tanı.</h1>
            <p className="hero-description">Diyarbakır türkülerindeki coğrafi izleri haritada keşfet; tarihî durakların hikâyelerini oku, türkü rotanı oluştur.</p>
            <div className="hero-actions">
              <button className="button button-primary hero-button" onClick={() => scrollToWorkspace('places', '#atlas')}><MapPinned size={16} /> Haritayı keşfet <ArrowRight size={15} /></button>
              <button className="hero-text-button" onClick={() => scrollToWorkspace('songs', '#turkuler')}><AudioLines size={15} /> Türküleri dinle</button>
            </div>
            <div className="hero-proof"><span className="proof-stamp"><ShieldCheck size={14} /> EĞİTİM · KÜLTÜREL MİRAS · MÜZİK TURİZMİ</span></div>
          </div>
          <div className="hero-visual">
            <img src={publicAsset('/assets/on-gozlu-kopru.jpg')} alt="On Gözlü Köprü üzerinde yürüyen ziyaretçiler ve Dicle Nehri; Vincent Vega, CC BY-SA 4.0" />
            <div className="hero-image-shade" />
            <div className="hero-photo-caption"><strong>On Gözlü Köprü</strong><small>Fotoğraf: <a href="https://commons.wikimedia.org/wiki/File:OnGozluKopruAksam.jpg" target="_blank" rel="noopener noreferrer">Vincent Vega · Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></small></div>
          </div>
          <div className="hero-side-note">TARİHÎ MERKEZDEN DİCLE VADİSİNE <ArrowDown size={13} /></div>
        </section>

        <section className="workspace-section" id="atlas">
          <div className="section-heading workspace-heading">
            <div><span className="eyebrow">DİYARBAKIR’IN EZGİ ATLASI</span><h2>{mode === 'places' ? 'Diyarbakır Atlası' : mode === 'routes' ? 'Rotam' : 'Türküler'}</h2></div>
          </div>
          <div className="workspace-grid">
            <section className="map-column" aria-label="Diyarbakır harita paneli">
              <div className="map-toolbar">
                <div className="map-label"><span className="map-label-icon"><MapPinned size={15} /></span><span><strong>DİYARBAKIR</strong></span></div>
                <label className="map-search"><Search size={15} /><span className="sr-only">Haritada yer, anlatı veya türkü ara</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Durak veya türkü ara" /><kbd>⌕</kbd></label>
                <span className="map-results"><i />{visiblePlaces.length} / {places.length} durak</span>
                <button type="button" className={`location-button ${watchingLocation ? 'is-active' : ''}`} onClick={toggleLocation} aria-pressed={watchingLocation}><LocateFixed size={15} />{watchingLocation ? 'Konumumu kapat' : 'Konumumu göster'}</button>
              </div>
              {locationError && <p className="location-message" role="status">{locationError}</p>}
              {watchingLocation && <p className="location-message location-privacy-note" role="note">Konum cihazda geçici bellekte tutulur. Harita sağlayıcısı, gösterilen alanı harita kutucuk isteklerinden görebilir.</p>}
              <CategoryFilter value={filter} onChange={setFilter} />
              <Suspense fallback={<div className="map-frame map-loading" role="status"><MapPinned size={24} /><span>Harita atlası yükleniyor…</span></div>}>
                <MapCanvas places={mapPlaces} selectedId={selectedPlace.id} filter={filter} route={routeMapResult} routeColor={activeRoute ? (routeMode === 'driving' ? '#3478c6' : activeRoute.color) : undefined} routeStopIds={routeStopIds} network={network} userPosition={userPosition} onSelect={(place) => { setSelectedPlaceId(place.id); changeMode('places'); }} />
              </Suspense>
              <div className="map-legend"><span><i className="legend-dot" /> Yer işareti</span><span><i className="legend-route-stop" /> Seçili rota durağı</span><span><i className="legend-line" /> {routeMode === 'walking' ? 'Hesaplanmış yaya rotası' : 'Hesaplanmış otomobil rotası'}</span><span className="legend-attribution">Harita verisi <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">© OpenStreetMap · ODbL</a></span></div>
              <div className="place-index">
                <div className="place-index-heading"><span className="eyebrow"><ListFilter size={13} /> DURAK DİZİNİ · {currentFilterLabel.toLocaleUpperCase('tr')}</span><span>{visiblePlaces.length} kayıt</span></div>
                {visiblePlaces.length ? <div className="place-chip-list">{visiblePlaces.map((place, index) => <button key={place.id} className={`place-chip ${selectedPlace.id === place.id ? 'is-selected' : ''}`} onClick={() => { setSelectedPlaceId(place.id); changeMode('places'); }}><span className="chip-index">{String(index + 1).padStart(2, '0')}</span><i style={{ background: categoryInfo[place.category].color }} /><span>{place.shortName}</span><ArrowRight size={13} /></button>)}</div> : <p className="no-search-results">Bu aramayla eşleşen durak bulunamadı. Arama sözcüğünü veya sınıf filtresini değiştir.</p>}
                <p className="map-alternative">Harita işaretleri klavyeyle seçilebilir. Aynı duraklar yukarıdaki erişilebilir listede de yer alır.</p>
              </div>
            </section>

      <aside className="workspace-aside" aria-label="Seçili atlas içeriği">
              <div className="panel-mode-tabs" role="tablist" aria-label="Atlas içeriği">
          <button id="atlas-tab-places" role="tab" aria-controls="atlas-panel" aria-selected={mode === 'places'} className={mode === 'places' ? 'active' : ''} onClick={() => changeMode('places')}><Landmark size={14} /> Mekân</button>
          <button id="atlas-tab-routes" role="tab" aria-controls="atlas-panel" aria-selected={mode === 'routes'} className={mode === 'routes' ? 'active' : ''} onClick={() => changeMode('routes')}><RouteIcon size={14} /> Rotam</button>
          <button id="atlas-tab-songs" role="tab" aria-controls="atlas-panel" aria-selected={mode === 'songs'} className={mode === 'songs' ? 'active' : ''} onClick={() => changeMode('songs')}><AudioLines size={14} /> Türküler</button>
        </div>
        <div id="atlas-panel" className="atlas-tab-panel" role="tabpanel" aria-labelledby={`atlas-tab-${mode}`}>
          {mode === 'places' && visiblePlaces.some((place) => place.id === selectedPlace.id) && <PlaceDetail place={selectedPlace} onSong={(song) => selectSong(song, true)} onAddStop={addRouteStop} />}
          {mode === 'places' && !visiblePlaces.some((place) => place.id === selectedPlace.id) && <div className="empty-detail"><MapPinned size={22} /><strong>Aramana uygun durak bulunamadı.</strong><span>Başka bir kelime ara veya sınıf filtresini değiştir.</span><button className="button button-outline" onClick={() => { setSearch(''); setFilter('all'); }}>Aramayı ve filtreyi temizle</button></div>}
          {mode === 'routes' && <RouteBuilder selectedStops={customStops} onAdd={addStop} onRemove={(id) => { setCustomStops((current) => current.filter((stop) => stop !== id)); clearRoute(); }} onMove={moveStop} onBuild={buildCustomRoute} onPreset={activateRoute} activeRoute={activeRoute} routeResult={routeResult} routeError={routeError} routeLoading={routeLoading} addedNotice={addedNotice} networkSource={networkSource} routeMode={routeMode} onRouteModeChange={(nextMode) => { setRouteMode(nextMode); setRouteResult(null); setRouteError(''); }} routeFromLocation={routeFromLocation} userPosition={userPosition} onToggleRouteStart={toggleRouteStart} onClear={() => { clearRoute(); setCustomStops([]); }} onSelectPlace={(place) => { setSelectedPlaceId(place.id); changeMode('places'); }} />}
          {mode === 'songs' && <SongCatalogue songsList={songs} selectedSong={selectedSong} onPlay={toggleSongPlayback} isPlaying={playingSongId === selectedSong.id} onPlace={(place) => { setSelectedPlaceId(place.id); changeMode('places'); }} />}
        </div>
            </aside>
          </div>
        </section>

        <MethodSection />
      </main>

      <footer className="site-footer">
        <div className="footer-brand"><span className="brand-symbol"><MapIcon size={19} /><i>♫</i></span><span><strong>Diyarbakır’ın Türkü Haritası</strong><small>DİTÜRKAT · MÜZİK COĞRAFYASI ATLASI</small></span></div>
        <p>Türküler · Tarihî duraklar · Rotalar</p>
        <div className="footer-links"><a href="#yontem" onClick={(event) => { event.preventDefault(); navigateMethod(); }}>Kaynakça</a><a href="kaynak/tez/">Tezler</a><a href="kaynak/pdf/">PDF künyeleri</a><a href="kaynak/repertuvar/">Repertuvar</a><a href="kaynak/ornek/">Yöntem</a><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">Harita lisansı</a></div>
      </footer>

      {activeSong && <div className="audio-dock" role="region" aria-label="Türkü ses oynatıcısı">
        <div className="audio-dock-meta"><span className="audio-dock-icon"><AudioLines size={17} /></span><span><strong>{activeSong.title}</strong><small>{activeSong.performer} · yayın kaynağından</small></span></div>
        <button className="audio-dock-skip" onClick={() => playAdjacentSong(-1)} aria-label="Önceki türküyü çal"><SkipBack size={17} /></button>
        <button className="audio-dock-skip" onClick={() => playAdjacentSong(1)} aria-label="Sonraki türküyü çal"><SkipForward size={17} /></button>
        <a className="audio-dock-source" href={activeSong.audioUrl} target="_blank" rel="noopener noreferrer">Kaynağı aç <ExternalLink size={12} /></a>
        <button className="audio-dock-close" onClick={() => setPlayingSongId(null)} aria-label="Ses oynatıcısını kapat"><X size={17} /></button>
      </div>}
    </div>
  );
}
