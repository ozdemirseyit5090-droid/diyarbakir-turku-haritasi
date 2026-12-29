import { Suspense, lazy, useEffect, useRef, useState } from 'react';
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
  LocateFixed,
  Map as MapIcon,
  MapPinned,
  Maximize2,
  Menu,
  Plus,
  Route as RouteIcon,
  Search,
  ShieldCheck,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { categoryInfo, featuredPlaceIds, methodologySources, places, researchBaseSources, routes, songs } from './data';
import type { CultureRoute, LinkSource, PhotoCredit, Place, Song } from './data';
import { calculateDrivingRoute, calculateRoutedFootRoute } from './routes';
import { SongAudioPlayer } from './SongAudioPlayer';
import { QRCodeShare } from './QRCodeShare';
import { ReadAloud } from './ReadAloud';
import type { RouteMode, RoutePoint, RouteResult } from './routes';
const MapCanvas = lazy(() => import('./MapCanvas').then((module) => ({ default: module.MapCanvas })));

type Mode = 'places' | 'routes' | 'songs';
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
const noRouteStops: string[] = [];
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


function StoryText({ body }: { body: string }) {
  return <>{body.split(/\n\n+/).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</>;
}

function PhotoGallery({ title, photos, song = false }: { title: string; photos: PhotoCredit[]; song?: boolean }) {
  const gallery = photos.slice(0, 12);
  const lightbox = useRef<HTMLDialogElement>(null);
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
    <>
    <figure className={`detail-photo photo-gallery ${song ? 'song-photo' : ''}`} aria-label={`${title} fotoğraf galerisi`}>
      <div className="gallery-image-wrap">
        {imageFailed ? <div className="gallery-image-fallback" role="img" aria-label={`${title} fotoğrafı yüklenemedi`}><ImageOff size={30} /><strong>Fotoğraf şu an yüklenemedi</strong><span>Kaynak ve lisans künyesi aşağıda duruyor.</span></div> : <img src={current.src.startsWith('http') ? current.src : publicAsset(current.src)} alt={current.alt} onError={handleImageError} />}
        {!imageFailed && <button type="button" className="gallery-expand" onClick={() => lightbox.current?.showModal()} aria-label={`${title} fotoğrafını tam boy aç`}><Maximize2 size={16} /> Tam boy</button>}
        {gallery.length > 1 && <>
          <button className="gallery-arrow gallery-previous" onClick={() => move(-1)} aria-label={`${title}: önceki fotoğraf`}><SkipBack size={17} /></button>
          <button className="gallery-arrow gallery-next" onClick={() => move(1)} aria-label={`${title}: sonraki fotoğraf`}><SkipForward size={17} /></button>
          <span className="gallery-counter" aria-live="polite">{safeIndex + 1} / {gallery.length}</span>
        </>}
      </div>
      <dialog ref={lightbox} className="gallery-lightbox" aria-label={`${title} fotoğrafı`} onClick={(event) => { if (event.target === event.currentTarget) lightbox.current?.close(); }}>
        <div className="gallery-lightbox-content">
          <button type="button" className="lightbox-close" onClick={() => lightbox.current?.close()} aria-label="Fotoğrafı kapat"><X size={20} /></button>
          <img src={current.src.startsWith('http') ? current.src : publicAsset(current.src)} alt={current.alt} />
          <p>{current.alt} · Çekim tarihi: {current.date ?? 'doğrulanamadı'} · {current.author} · {current.sourceUrl ? <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer">Kaynak</a> : current.sourceLabel} · {current.licenseUrl ? <a href={current.licenseUrl} target="_blank" rel="noopener noreferrer">{current.license}</a> : current.license} · Kaynak kontrolü: {current.accessDate}</p>
        </div>
      </dialog>
      <figcaption>
        <span className="gallery-credit"><strong>{current.mediaType === 'shared' ? 'Ortak fotoğraf' : current.mediaType === 'illustration' ? 'Çizim' : 'Fotoğraf'}: {current.author}</strong><span>Çekim tarihi: {current.date ?? 'doğrulanamadı'} · {current.sourceUrl ? <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer">Kaynak <ExternalLink size={11} /></a> : current.sourceLabel} · {current.licenseUrl ? <a href={current.licenseUrl} target="_blank" rel="noopener noreferrer">{current.license} <ExternalLink size={11} /></a> : current.license} · Kaynak kontrolü: {current.accessDate}</span>
          {current.note && <small className="photo-note">{current.note}</small>}
        </span>
        {gallery.length > 1 && <span className="gallery-dots" role="group" aria-label="Fotoğraf seç">
          {gallery.map((photo, index) => <button key={photo.src} className={safeIndex === index ? 'active' : ''} onClick={() => { setActiveIndex(index); setImageFailed(false); }} aria-label={`${title}: ${index + 1}. fotoğrafı göster`} aria-pressed={safeIndex === index} />)}
        </span>}
      </figcaption>
    </figure>
    {gallery.length > 1 && <details className="gallery-all">
      <summary>Tüm {gallery.length} fotoğrafı büyük göster</summary>
      <div className="gallery-all-list">
        {gallery.map((item, index) => <figure key={item.src}>
          <img loading="lazy" src={item.src.startsWith('http') ? item.src : publicAsset(item.src)} alt={item.alt} />
          <figcaption><strong>{index + 1}. {item.alt}</strong><span>Çekim tarihi: {item.date ?? 'doğrulanamadı'} · {item.author} · {item.sourceUrl ? <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">Kaynak</a> : item.sourceLabel} · {item.licenseUrl ? <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">{item.license}</a> : item.license} · Kaynak kontrolü: {item.accessDate}</span></figcaption>
        </figure>)}
      </div>
    </details>}
    </>
  );
}

function songPlaceConfidenceLabel(confidence: Song['placeLinks'][number]['confidence']) {
  if (confidence === 'yüksek') return 'Doğrudan · yüksek güven';
  if (confidence === 'orta') return 'Rivayet bağı · orta güven';
  return 'Bağlamsal yorum · düşük güven';
}

function songPlaceConfidenceClass(confidence: Song['placeLinks'][number]['confidence']) {
  if (confidence === 'yüksek') return 'confidence-high';
  if (confidence === 'orta') return 'confidence-medium';
  return 'confidence-low';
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
  const galleryPhotos = [place.photo, ...(place.photos ?? [])].filter((photo): photo is PhotoCredit => Boolean(photo)).slice(0, 12);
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
        {place.visualReference?.url && <a className="text-link" href={place.visualReference.url} target="_blank" rel="noopener noreferrer">{place.visualReference.label} <ExternalLink size={12} /></a>}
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
        {!place.folkStory && <div className="story-block folk-story-block">
          <span className="story-kind">RİVAYET / SÖZLÜ ANLATI</span>
          <p className="no-evidence">Bu durak için kaynaklandırılmış ayrı bir halk rivayeti henüz eklenmedi; doğrulanmamış anlatı tarihî bilgi gibi sunulmaz.</p>
        </div>}
        <div className="evidence-block">
          <div className="block-label"><ShieldCheck size={14} /> TÜRKÜLER VE BAĞLANTI GÜVENİ</div>
          {related.length ? related.map(({ link, song }) => song && (
            <button className="evidence-link" key={`${song.id}-${link.placeId}`} onClick={() => onSong(song)}>
              <span className="evidence-song-icon"><AudioLines size={15} /></span>
              <span className="evidence-song-copy">
                <strong>{song.title}</strong>
                <small className={`relationship-confidence ${songPlaceConfidenceClass(link.confidence)}`}>{songPlaceConfidenceLabel(link.confidence)} · {link.status}</small>
                <small className="song-link-evidence">{link.evidence}</small>
              </span>
              <ArrowRight size={15} />
            </button>
          )) : <p className="no-evidence">Bu yer için sağlanan kaynaklarda doğrulanmış tekil bir türkü bağı bulunmadı. Yer hikâyesi müzik kaydından ayrı gösteriliyor.</p>}
        </div>

        <div className="coordinate-note"><LocateFixed size={14} /><span>{place.coordinateApproximate && <strong>Yaklaşık konum. </strong>}{place.coordinateNote}<span className="coordinate-sources">Konum kaynakları: {(place.coordinateSources ?? [mapLink]).map((source, index) => <span key={`${source.label}-${index}`}>{index > 0 && ' · '}{source.url ? <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ExternalLink size={10} /></a> : source.label}</span>)}</span></span></div>
        <a className="button button-outline button-full directions-link" href={directionsUrl} target="_blank" rel="noopener noreferrer"><MapPinned size={15} /> Telefon harita uygulamasında yol tarifi al</a>
        <QRCodeShare kind="durak" id={place.id} title={place.shortName} />
        <button className="button button-outline button-full" onClick={() => onAddStop(place)}><Plus size={15} /> Rotama durak olarak ekle</button>
      </div>
    </article>
  );
}

function SongDetail({ song, onPlace }: { song: Song; onPlace: (place: Place) => void }) {
  const placeAssociations = song.placeLinks.flatMap((link) => {
    const place = places.find((candidate) => candidate.id === link.placeId);
    return place ? [{ link, place }] : [];
  });
  const primaryAssociation = placeAssociations.find(({ link }) => link.confidence === 'yüksek');
  const featuredPlace = primaryAssociation?.place;
  const featuredPhotos = featuredPlace ? [featuredPlace.photo, ...(featuredPlace.photos ?? [])].filter((photo): photo is PhotoCredit => Boolean(photo)).slice(0, 12) : [];
  return (
    <article className="song-detail detail-card">
      <div className="detail-body song-player-first">
        <SongAudioPlayer title={song.title} sourceUrl={song.audioUrl} audioId={song.audioId} localAudioPath={song.localAudioPath ?? song.localAudioCandidate} fallbackEmbedUrl={song.audioFallbackEmbedUrl} fallbackProvider={song.audioFallbackProvider} fallbackYoutubeId={song.audioFallbackId} fallbackYoutubeUrl={song.audioFallbackSourceUrl} />
      </div>
      {featuredPlace && featuredPhotos.length ? <PhotoGallery title={featuredPlace.shortName} photos={featuredPhotos} song /> : <div className="song-no-place-image"><AudioLines size={36} /><span>{featuredPlace ? `${featuredPlace.shortName} için doğrulanmış fotoğraf yok.` : 'Doğrudan birincil mekân doğrulanmadı; aşağıdaki bağlantılar güven düzeyiyle açıklanır.'}</span><small>Başka durakların fotoğrafı bu esere eklenmedi.</small></div>}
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
        {primaryAssociation && <section className="linked-place-narrative" aria-label={`${primaryAssociation.place.name} hikâyesi ve türkü bağlantısı`}>
          <div className="linked-place-heading">
            <span className="story-kind">{songPlaceConfidenceLabel(primaryAssociation.link.confidence)} · {primaryAssociation.link.status}</span>
            <h3>{primaryAssociation.place.name}</h3>
          </div>
          <div className="story-block">
            <span className="story-kind">{primaryAssociation.place.category === 'DOG' ? 'MEKÂNIN COĞRAFİ ÖYKÜSÜ' : 'MEKÂNIN TARİHÎ HİKÂYESİ'}</span>
            <div className="story-heading"><BookOpen size={15} /><h3>{primaryAssociation.place.story.heading}</h3></div>
            <StoryText body={primaryAssociation.place.story.body} />
            <StorySources label="Mekân tarihinin kaynakları" items={primaryAssociation.place.story.sources} />
          </div>
          <button className="text-link linked-place-open" onClick={() => onPlace(primaryAssociation.place)}>Atlas durağını aç <ArrowRight size={14} /></button>
        </section>}

        <QRCodeShare kind="turku" id={song.id} title={song.title} />

        <div className="evidence-block">
          <div className="block-label"><MapPinned size={14} /> TÜRKÜNÜN MEKÂN BAĞLANTILARI</div>
          {placeAssociations.length ? placeAssociations.map(({ link, place }) => (
            <div className="song-place-association" key={`${song.id}-${place.id}`}>
              <div className="song-place-association-heading">
                <strong>{place.shortName}</strong>
                <span className={`relationship-confidence ${songPlaceConfidenceClass(link.confidence)}`}>{songPlaceConfidenceLabel(link.confidence)}</span>
              </div>
              <small className="song-place-association-status">{link.status}</small>
              <p>{link.evidence}</p>
              <button className="text-link" onClick={() => onPlace(place)}>Durağın hikâyesini aç <ArrowRight size={14} /></button>
            </div>
          )) : <p className="no-evidence">Bu eser için belirli bir tarihî mekân bağı doğrulanmadı; mekân bilgisi uydurularak eklenmedi.</p>}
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
        {routeLoading && <p className="route-state info" role="status">{routeMode === 'walking' ? 'OpenStreetMap routed-foot yaya ağı üzerinde rota hesaplanıyor…' : 'OpenStreetMap yol ağı üzerinden otomobil rotası hesaplanıyor…'}</p>}
        {routeError && <p className="route-state error" role="alert"><CircleHelp size={15} />{routeError}</p>}
        {routeResult && activeRoute && <div className="route-summary" aria-live="polite"><div><strong>{formatDistance(routeResult.distanceMeters)}</strong><small>yaklaşık mesafe</small></div><div><strong>{formatDuration(routeResult.durationMinutes)}</strong><small>{routeMode === 'walking' ? 'yürüyüş tahmini' : 'sürüş tahmini'}</small></div></div>}
        {routeMode === 'walking' && (routeResult?.maxAccessGapMeters ?? 0) > 5 && <p className="route-disclaimer">Kesikli çizgi, durağı yaya ağına bağlayan yaklaşık {Math.round(routeResult!.maxAccessGapMeters!)} m erişim aralığını gösterir; bu bağlantı yaya ağı mesafesine dahil değildir.</p>}
        <p className="route-disclaimer"><ShieldCheck size={13} /> {routeMode === 'walking' ? 'Yaya yolu routed-foot servisi ve OSM verisiyle hesaplanır; geçişler, merdivenler ve erişilebilirlik sahada doğrulanmamıştır.' : 'Otomobil çizgisi OSRM yol servisi ve OSM verisini kullanır; süre tahminidir, canlı trafik veya navigasyon değildir.'}</p>
        {routeMode === 'walking' && networkSource && <p className="network-source">Yaya ağı: {networkSource}. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap · ODbL</a></p>}
        {routeMode === 'driving' && <p className="network-source">Otomobil ağı: <a href="https://project-osrm.org/docs/v26.6.1/http.html" target="_blank" rel="noopener noreferrer">OSRM · OpenStreetMap</a>. Bu herkese açık demo hizmetinin sürekliliği garanti edilmez.</p>}
      </div>
    </div>
  );
}

function SongCatalogue({ songsList, selectedSong, onSelectSong, onPlace }: {
  songsList: Song[];
  selectedSong: Song;
  onSelectSong: (song: Song) => void;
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
      <p className="panel-lede">Türküleri kaynaklarıyla keşfet; doğrudan, rivayet ve bağlamsal mekân bağlantıları güven düzeyiyle açıklanır.</p>
      <label className="catalogue-search"><Search size={15} /><span className="sr-only">Türkü arşivinde ara</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Türkü, sanatçı veya hikâyede ara" />{query && <button type="button" aria-label="Türkü aramasını temizle" onClick={() => setQuery('')}><X size={14} /></button>}</label>
      <p className="catalogue-count" aria-live="polite">{visibleSongs.length} / {songsList.length} türkü gösteriliyor</p>
      <div className="song-catalogue-list" id="song-catalogue-list" aria-label="Türkü seç">
        {visibleSongs.map((song, index) => {
          const option = <>
            <span className="song-order">{String(index + 1).padStart(2, '0')}</span>
            <span className="song-option-copy"><strong>{song.title}</strong><small>{song.repertory}</small><em>{song.performer}</em></span>
            {selectedSong.id === song.id ? <AudioLines size={16} /> : <BookOpen size={15} />}
          </>;
          const className = `song-option ${selectedSong.id === song.id ? 'is-active' : ''}`;
          return <button type="button" className={className} key={song.id} onClick={() => onSelectSong(song)} aria-pressed={selectedSong.id === song.id}>{option}</button>;
        })}
        {!visibleSongs.length && <p className="catalogue-empty">Bu aramayla eşleşen türkü yok. Başlığı, sanatçıyı veya başka bir sözcüğü deneyin.</p>}
      </div>
      <div className="catalogue-detail-wrap">
        <span className="eyebrow">SEÇİLİ TÜRKÜ · SES, ANLATI VE KAYNAKLAR</span>
        <button type="button" className="text-link catalogue-return" onClick={() => document.getElementById('song-catalogue-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}><BookOpen size={14} /> Türkü listesine dön</button>
        <SongDetail song={selectedSong} onPlace={onPlace} />
      </div>
      <p className="catalogue-limit"><ShieldCheck size={14} /> Bir türkü birden çok durağa bağlanabilir; her bağın kanıtı ayrı gösterilir, ikincil durakların fotoğrafı ve hikâyesi ana içeriğe karışmaz.</p>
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
      <section className="contributors-block" aria-labelledby="contributors-heading">
        <div className="block-label"><ShieldCheck size={14} /> EMEĞİ GEÇENLER VE TEKNOLOJİLER</div>
        <h3 id="contributors-heading">Veri, tasarım ve açık kaynak katkıları</h3>
        <ul>
          <li><strong>Mekân ve türkü araştırması:</strong> UNESCO, Kültür ve Turizm Bakanlığı, Diyarbakır kent kurumları, DergiPark, YÖK tezleri ve TRT repertuvar kaynakları.</li>
          <li><strong>Fotoğraf ve görsel emekleri:</strong> Wikimedia Commons ve UNESCO belgeleme fotoğrafçıları; her görselin adı, tarih, kaynak ve lisansı mekân galerisinde gösterilir.</li>
          <li><strong>Harita verisi:</strong> OpenStreetMap topluluğu ve katkıda bulunanları; rota hesaplamada routed-foot ve OSRM açık yollar ağı.</li>
          <li><strong>Uydu ve CBS:</strong> Esri World Imagery seçeneği (anahtar ile); lisanslı 2022 Maxar/Vantor Open Data yedeği.</li>
          <li><strong>Teknoloji:</strong> Vite, React, TypeScript, Leaflet ve GitHub Pages.</li>
        </ul>
      </section>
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
  const [language, setLanguage] = useState<'tr' | 'en'>(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('diturkat-language') : null;
    return saved === 'en' ? 'en' : 'tr';
  });
  const [mode, setMode] = useState<Mode>(() => sharedView?.kind === 'turku' ? 'songs' : 'places');
  const [selectedPlaceId, setSelectedPlaceId] = useState(() => sharedView?.kind === 'durak' ? sharedView.id : 'mardin-kapi');
  const [selectedSongId, setSelectedSongId] = useState(() => sharedView?.kind === 'turku' ? sharedView.id : 'mardin-kapi');
  const [customStops, setCustomStops] = useState<string[]>([]);
  const [activeRoute, setActiveRoute] = useState<CultureRoute | null>(null);
  const [routeMode, setRouteMode] = useState<RouteMode>('walking');
  const [routeResult, setRouteResult] = useState<RouteResult | null>(null);
  const [routeError, setRouteError] = useState('');
  const [routeLoading, setRouteLoading] = useState(false);
  const [routeFromLocation, setRouteFromLocation] = useState(false);
  const [addedNotice, setAddedNotice] = useState('');
  const [userPosition, setUserPosition] = useState<[number, number] | null>(null);
  const [userAccuracy, setUserAccuracy] = useState<number | null>(null);
  const [locationError, setLocationError] = useState('');
  const locationWatchId = useRef<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const selectedPlace = places.find((place) => place.id === selectedPlaceId) ?? places[0]!;
  const selectedSong = songs.find((song) => song.id === selectedSongId) ?? songs[0]!;

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem('diturkat-language', language);
  }, [language]);

  useEffect(() => () => {
    if (locationWatchId.current !== null) navigator.geolocation?.clearWatch(locationWatchId.current);
  }, []);

  const toggleLocation = () => {
    if (locationWatchId.current !== null) {
      navigator.geolocation?.clearWatch(locationWatchId.current);
      locationWatchId.current = null;
      setUserPosition(null);
      setUserAccuracy(null);
      setLocationError('');
      return;
    }
    if (!navigator.geolocation) {
      setLocationError('Bu tarayıcı konum paylaşımını desteklemiyor.');
      return;
    }
    setLocationError('');
    locationWatchId.current = navigator.geolocation.watchPosition(
      (position) => {
        setUserPosition([position.coords.latitude, position.coords.longitude]);
        setUserAccuracy(position.coords.accuracy);
      },
      (error) => {
        setLocationError(error.code === error.PERMISSION_DENIED ? 'Konum izni verilmedi; atlası konumsuz kullanabilirsin.' : 'Konum alınamadı; biraz sonra yeniden dene.');
        if (locationWatchId.current !== null) navigator.geolocation.clearWatch(locationWatchId.current);
        locationWatchId.current = null;
        setUserPosition(null);
        setUserAccuracy(null);
      },
      { enableHighAccuracy: true, maximumAge: 5000, timeout: 15000 },
    );
  };

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === '#rotam') setMode('routes');
    if (hash === '#turkuler') setMode('songs');
    if (sharedView) window.setTimeout(() => document.querySelector('#atlas-panel .detail-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 180);
  }, []);

  const routeOrigin = routeFromLocation ? userPosition : null;
  useEffect(() => {
    if (!activeRoute) return;
    const routePlaces = activeRoute.stops.map((id) => places.find((place) => place.id === id)).filter((place): place is Place => Boolean(place));
    if (routeFromLocation && !routeOrigin) {
      setRouteResult(null);
      setRouteLoading(false);
      setRouteError('Bu rotayı çizmek için önce tarayıcı konum izni vermelisin.');
      return;
    }
    const routePoints: RoutePoint[] = [
      ...(routeFromLocation && routeOrigin ? [{ coordinates: routeOrigin, shortName: 'Konumum' }] : []),
      ...routePlaces,
    ];
    setRouteError('');
    setRouteResult(null);
    setRouteLoading(true);
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        if (routeMode === 'driving') {
          setRouteResult(await calculateDrivingRoute(routePoints, controller.signal));
        } else {
          setRouteResult(await calculateRoutedFootRoute(routePoints, controller.signal));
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
  }, [activeRoute, routeMode, routeFromLocation, routeOrigin]);

  const changeMode = (nextMode: Mode) => {
    setMode(nextMode);
  };

  const scrollToWorkspace = (nextMode: Mode, hash: string) => {
    changeMode(nextMode);
    setMobileMenuOpen(false);
    history.replaceState(null, '', hash);
    document.querySelector('#atlas')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const selectSong = (song: Song) => {
    setSelectedSongId(song.id);
    setMode('songs');
    setMobileMenuOpen(false);
    history.replaceState(null, '', '#turkuler');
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
    if (!enabling && locationWatchId.current !== null) toggleLocation();
  };

  const clearRoute = () => {
    setActiveRoute(null); setRouteResult(null); setRouteError(''); setRouteLoading(false);
    if (routeFromLocation && locationWatchId.current !== null) toggleLocation();
    setRouteFromLocation(false);
  };

  const navigateMethod = () => {
    setMobileMenuOpen(false);
    history.replaceState(null, '', '#yontem');
    document.querySelector('#yontem')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const routeMapResult = activeRoute ? routeResult : null;
  const routeStopIds = activeRoute?.stops ?? noRouteStops;
  const networkSource = 'OpenStreetMap routing.openstreetmap.de · routed-foot';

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
          <a className={mode === 'places' ? 'current' : ''} href="#atlas" onClick={(event) => { event.preventDefault(); scrollToWorkspace('places', '#atlas'); }}>{language === 'en' ? 'Map & places' : 'Atlas'}</a>
          <a className={mode === 'routes' ? 'current' : ''} href="#rotam" onClick={(event) => { event.preventDefault(); scrollToWorkspace('routes', '#rotam'); }}>{language === 'en' ? 'My route' : 'Rotam'}</a>
          <a className={mode === 'songs' ? 'current' : ''} href="#turkuler" onClick={(event) => { event.preventDefault(); scrollToWorkspace('songs', '#turkuler'); }}>{language === 'en' ? 'Songs' : 'Türküler'}</a>
          <a href="#yontem" onClick={(event) => { event.preventDefault(); navigateMethod(); }}>{language === 'en' ? 'Sources' : 'Kaynakça'}</a>
        </nav>
        <button type="button" className="language-toggle" aria-label={language === 'tr' ? 'Switch to English' : 'Türkçe’ye geç'} onClick={() => setLanguage((current) => current === 'tr' ? 'en' : 'tr')}>{language === 'tr' ? 'EN' : 'TR'}</button>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
          <div className="hero-eyebrow"><span className="eyebrow-line" /><span className="hero-eyebrow-copy">DİTÜRKAT · MÜZİK COĞRAFYASI · DİYARBAKIR</span></div>
            <h1>{language === 'en' ? <>Discover Diyarbakır<br /><em>through its songs</em>.</> : <>Diyarbakır’ı<br /><em>ezgilerinden</em><br />tanı.</>}</h1>
            <p className="hero-description">{language === 'en' ? 'Explore the geography of Diyarbakır folk songs, read sourced historical stories and create a cultural route.' : 'Diyarbakır türkülerindeki coğrafi izleri haritada keşfet; tarihî durakların hikâyelerini oku, türkü rotanı oluştur.'}</p>
            <div className="hero-actions">
              <button className="button button-primary hero-button" onClick={() => scrollToWorkspace('places', '#atlas')}><MapPinned size={16} /> Haritayı keşfet <ArrowRight size={15} /></button>
              <button className="hero-text-button" onClick={() => scrollToWorkspace('songs', '#turkuler')}><AudioLines size={15} /> Türküleri dinle</button>
            </div>
            <div className="hero-proof"><span className="proof-stamp"><ShieldCheck size={14} /> EĞİTİM · KÜLTÜREL MİRAS · MÜZİK TURİZMİ</span></div>
          </div>
          <div className="hero-visual all-arches">
            <img src={publicAsset('/assets/on-gozlu-dehderi.jpg')} alt="Dicle kıyısındaki On Gözlü Köprü’nün kemerlerinin tamamını gösteren geniş görünüm" />
            <div className="hero-image-shade" />
            <div className="hero-photo-caption"><strong>On Gözlü Köprü</strong><small>Fotoğraf: Dûrzan cîrano · <a href="https://commons.wikimedia.org/wiki/File:Dehder%C3%AE.jpg" target="_blank" rel="noreferrer">Kaynak</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a> · 1280 × 755</small></div>
          </div>
          <div className="hero-side-note">TARİHÎ MERKEZDEN DİCLE VADİSİNE <ArrowDown size={13} /></div>
        </section>

        <section className="workspace-section" id="atlas">
          <div className="section-heading workspace-heading">
            <div><span className="eyebrow">DİYARBAKIR’IN EZGİ ATLASI</span><h2>{mode === 'places' ? 'Diyarbakır Atlası' : mode === 'routes' ? 'Rotam' : 'Türküler'}</h2></div>
          </div>
          <div className="workspace-grid">
            <section className="map-column" aria-label="Diyarbakır harita paneli">
              <Suspense fallback={<div className="map-frame map-loading" role="status"><MapPinned size={24} /><span>Harita atlası yükleniyor…</span></div>}>
                <MapCanvas places={places} selectedId={selectedPlace.id} route={routeMapResult} routeColor={activeRoute ? (routeMode === 'driving' ? '#3478c6' : activeRoute.color) : undefined} routeStopIds={routeStopIds} userPosition={userPosition} userAccuracy={userAccuracy} onSelect={(place) => { setSelectedPlaceId(place.id); changeMode('places'); }} />
              </Suspense>
              <div className="place-index">
                <div className="place-index-heading"><span className="eyebrow">DURAKLAR</span><span>{places.length} kayıt</span></div>
                <div className="place-chip-list">{places.map((place, index) => <button key={place.id} className={`place-chip ${selectedPlace.id === place.id ? 'is-selected' : ''}`} onClick={() => { setSelectedPlaceId(place.id); changeMode('places'); }}><span className="chip-index">{String(index + 1).padStart(2, '0')}</span><span>{place.shortName}</span><ArrowRight size={13} /></button>)}</div>
              </div>
            </section>

      <aside className="workspace-aside" aria-label="Seçili atlas içeriği">
              <div className="panel-mode-tabs" role="tablist" aria-label="Atlas içeriği">
          <button id="atlas-tab-places" role="tab" aria-controls="atlas-panel" aria-selected={mode === 'places'} className={mode === 'places' ? 'active' : ''} onClick={() => changeMode('places')}><Landmark size={14} /> Mekân</button>
          <button id="atlas-tab-routes" role="tab" aria-controls="atlas-panel" aria-selected={mode === 'routes'} className={mode === 'routes' ? 'active' : ''} onClick={() => changeMode('routes')}><RouteIcon size={14} /> Rotam</button>
          <button id="atlas-tab-songs" role="tab" aria-controls="atlas-panel" aria-selected={mode === 'songs'} className={mode === 'songs' ? 'active' : ''} onClick={() => changeMode('songs')}><AudioLines size={14} /> Türküler</button>
        </div>
        <div id="atlas-panel" className="atlas-tab-panel" role="tabpanel" aria-labelledby={`atlas-tab-${mode}`}>
          {mode === 'places' && <PlaceDetail place={selectedPlace} onSong={selectSong} onAddStop={addRouteStop} />}
          {mode === 'routes' && locationError && <p className="location-message" role="status">{locationError}</p>}
          {mode === 'routes' && <RouteBuilder selectedStops={customStops} onAdd={addStop} onRemove={(id) => { setCustomStops((current) => current.filter((stop) => stop !== id)); clearRoute(); }} onMove={moveStop} onBuild={buildCustomRoute} onPreset={activateRoute} activeRoute={activeRoute} routeResult={routeResult} routeError={routeError} routeLoading={routeLoading} addedNotice={addedNotice} networkSource={networkSource} routeMode={routeMode} onRouteModeChange={(nextMode) => { setRouteMode(nextMode); setRouteResult(null); setRouteError(''); }} routeFromLocation={routeFromLocation} userPosition={userPosition} onToggleRouteStart={toggleRouteStart} onClear={() => { clearRoute(); setCustomStops([]); }} onSelectPlace={(place) => { setSelectedPlaceId(place.id); changeMode('places'); }} />}
          {mode === 'songs' && <SongCatalogue songsList={songs} selectedSong={selectedSong} onSelectSong={selectSong} onPlace={(place) => { setSelectedPlaceId(place.id); changeMode('places'); }} />}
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

    </div>
  );
}
