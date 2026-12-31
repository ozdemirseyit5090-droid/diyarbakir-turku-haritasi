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
  LocateFixed,
  Map as MapIcon,
  MapPinned,
  Maximize2,
  Menu,
  Pause,
  Plus,
  Play,
  Route as RouteIcon,
  Search,
  ShieldCheck,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { categoryInfo, featuredPlaceIds, methodologySources, places, researchBaseSources, routes, songs } from './data';
import type { CultureRoute, LinkSource, PhotoCredit, Place, Song } from './data';
import { categoryTitle, localizePlace, localizeRoute, localizeSong, localizeRouteError } from './localization';
import type { Language } from './localization';
import { calculateDrivingRoute, calculateRoutedFootRoute } from './routes';
import { SongAudioPlayer } from './SongAudioPlayer';
import { QRCodeShare } from './QRCodeShare';
import { ReadAloud } from './ReadAloud';
import type { RouteMode, RoutePoint, RouteResult } from './routes';
const MapCanvas = lazy(() => import('./MapCanvas').then((module) => ({ default: module.MapCanvas })));

type Mode = 'places' | 'routes' | 'songs';
const publicAsset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
const sourcePageHref = (language: Language, section: string) => language === 'en' ? `en/kaynak/#${section}` : `kaynak/${section}/`;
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

function formatDistance(meters: number, language: Language = 'tr'): string {
  const distance = (meters / 1000).toFixed(1).replace('.', language === 'en' ? '.' : ',');
  return meters >= 1000 ? `${distance} km` : `${Math.round(meters)} m`;
}

function formatDuration(minutes: number, language: Language = 'tr'): string {
  if (minutes < 60) return `${Math.max(1, Math.round(minutes))} ${language === 'en' ? 'min' : 'dk'}`;
  const hours = Math.floor(minutes / 60);
  const rest = Math.round(minutes % 60);
  return language === 'en'
    ? rest ? `${hours} hr ${rest} min` : `${hours} hr`
    : rest ? `${hours} sa ${rest} dk` : `${hours} sa`;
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

function PhotoGallery({ title, photos, song = false, language = 'tr' }: { title: string; photos: PhotoCredit[]; song?: boolean; language?: 'tr' | 'en' }) {
  const gallery = photos.slice(0, 12);
  const lightbox = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [imageFailed, setImageFailed] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);
  const galleryKey = gallery.map((photo) => photo.src).join('|');
  useEffect(() => { setActiveIndex(0); setImageFailed(false); }, [title, galleryKey]);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setAutoRotate(gallery.length > 1 && !preference.matches);
    const updatePreference = (event: MediaQueryListEvent) => setAutoRotate(gallery.length > 1 && !event.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, [gallery.length, galleryKey]);
  useEffect(() => {
    if (!autoRotate || isInteracting || imageFailed || gallery.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % gallery.length);
      setImageFailed(false);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [activeIndex, autoRotate, gallery.length, imageFailed, isInteracting]);
  const safeIndex = gallery.length ? activeIndex % gallery.length : 0;
  const current = gallery[safeIndex];
  if (!current) return null;
  const dateFor = (photo: PhotoCredit) => photo.mediaType === 'illustration'
    ? (language === 'en' ? 'Not a photograph · illustration date not tracked' : 'Fotoğraf değil · çizim tarihi kaydedilmedi')
    : `${language === 'en' ? 'Photo date' : 'Çekim tarihi'}: ${photo.date ?? (language === 'en' ? 'unverified' : 'doğrulanamadı')}`;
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
    <figure
      className={`detail-photo photo-gallery ${song ? 'song-photo' : ''}`}
      aria-label={language === 'en' ? `${title} photo gallery` : `${title} fotoğraf galerisi`}
      onMouseEnter={() => setIsInteracting(true)}
      onMouseLeave={() => setIsInteracting(false)}
      onFocusCapture={() => setIsInteracting(true)}
      onBlurCapture={(event) => {
        const nextTarget = event.relatedTarget;
        if (!(nextTarget instanceof Node) || !event.currentTarget.contains(nextTarget)) setIsInteracting(false);
      }}
    >
      <div className="gallery-image-wrap">
        {imageFailed ? <div className="gallery-image-fallback" role="img" aria-label={language === 'en' ? `Photo of ${title} could not be loaded` : `${title} fotoğrafı yüklenemedi`}><ImageOff size={30} /><strong>{language === 'en' ? 'This photo could not be loaded' : 'Fotoğraf şu an yüklenemedi'}</strong><span>{language === 'en' ? 'Source and license details are listed below.' : 'Kaynak ve lisans künyesi aşağıda duruyor.'}</span></div> : <img src={current.src.startsWith('http') ? current.src : publicAsset(current.src)} alt={current.alt} onError={handleImageError} />}
        {!imageFailed && <button type="button" className="gallery-expand" onClick={() => lightbox.current?.showModal()} aria-label={language === 'en' ? `Open ${title} photo full size` : `${title} fotoğrafını tam boy aç`}><Maximize2 size={16} /> {language === 'en' ? 'Full size' : 'Tam boy'}</button>}
        {gallery.length > 1 && <>
          <button className="gallery-arrow gallery-previous" onClick={() => move(-1)} aria-label={language === 'en' ? `${title}: previous photo` : `${title}: önceki fotoğraf`}><SkipBack size={17} /></button>
          <button className="gallery-arrow gallery-next" onClick={() => move(1)} aria-label={language === 'en' ? `${title}: next photo` : `${title}: sonraki fotoğraf`}><SkipForward size={17} /></button>
          <span className="gallery-counter" aria-live="polite">{safeIndex + 1} / {gallery.length}</span>
        </>}
      </div>
      <dialog ref={lightbox} className="gallery-lightbox" aria-label={language === 'en' ? `${title} photo` : `${title} fotoğrafı`} onClick={(event) => { if (event.target === event.currentTarget) lightbox.current?.close(); }}>
        <div className="gallery-lightbox-content">
          <button type="button" className="lightbox-close" onClick={() => lightbox.current?.close()} aria-label={language === 'en' ? 'Close photo' : 'Fotoğrafı kapat'}><X size={20} /></button>
          <img src={current.src.startsWith('http') ? current.src : publicAsset(current.src)} alt={current.alt} />
          <p>{current.alt} · {dateFor(current)} · {current.author} · {current.sourceUrl ? <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer">{language === 'en' ? 'Source' : 'Kaynak'}</a> : current.sourceLabel} · {current.licenseUrl ? <a href={current.licenseUrl} target="_blank" rel="noopener noreferrer">{current.license}</a> : current.license} · {language === 'en' ? 'Source checked' : 'Kaynak kontrolü'}: {current.accessDate}</p>
        </div>
      </dialog>
      <figcaption>
        <span className="gallery-credit"><strong>{language === 'en' ? (current.mediaType === 'shared' ? 'Shared photo' : current.mediaType === 'illustration' ? 'Illustration' : 'Photo') : (current.mediaType === 'shared' ? 'Ortak fotoğraf' : current.mediaType === 'illustration' ? 'Çizim' : 'Fotoğraf')}: {current.author}</strong><span>{dateFor(current)} · {current.sourceUrl ? <a href={current.sourceUrl} target="_blank" rel="noopener noreferrer">{language === 'en' ? 'Source' : 'Kaynak'} <ExternalLink size={11} /></a> : current.sourceLabel} · {current.licenseUrl ? <a href={current.licenseUrl} target="_blank" rel="noopener noreferrer">{current.license} <ExternalLink size={11} /></a> : current.license} · {language === 'en' ? 'Source checked' : 'Kaynak kontrolü'}: {current.accessDate}</span>
          {current.note && <small className="photo-note">{current.note}</small>}
        </span>
        {gallery.length > 1 && <span className="gallery-dots" role="group" aria-label={language === 'en' ? 'Choose photo' : 'Fotoğraf seç'}>
          <button type="button" className="gallery-rotation-toggle" onClick={() => setAutoRotate((currentState) => !currentState)} aria-pressed={autoRotate} aria-label={autoRotate ? (language === 'en' ? 'Pause slideshow' : 'Slayt gösterimini durdur') : (language === 'en' ? 'Start slideshow' : 'Slayt gösterimini başlat')}>{autoRotate ? <Pause size={13} /> : <Play size={13} />}</button>
          {gallery.map((photo, index) => <button type="button" key={photo.src} className={safeIndex === index ? 'active' : ''} onClick={() => { setActiveIndex(index); setImageFailed(false); }} aria-label={language === 'en' ? `${title}: show photo ${index + 1}` : `${title}: ${index + 1}. fotoğrafı göster`} aria-pressed={safeIndex === index} />)}
        </span>}
      </figcaption>
    </figure>
    {gallery.length > 1 && <details className="gallery-all">
      <summary>{language === 'en' ? `View all ${gallery.length} photos` : `Tüm ${gallery.length} fotoğrafı büyük göster`}</summary>
      <div className="gallery-all-list">
        {gallery.map((item, index) => <figure key={item.src}>
          <img loading="lazy" src={item.src.startsWith('http') ? item.src : publicAsset(item.src)} alt={item.alt} />
          <figcaption><strong>{index + 1}. {item.alt}</strong><span>{dateFor(item)} · {item.author} · {item.sourceUrl ? <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">{language === 'en' ? 'Source' : 'Kaynak'}</a> : item.sourceLabel} · {item.licenseUrl ? <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">{item.license}</a> : item.license} · {language === 'en' ? 'Source checked' : 'Kaynak kontrolü'}: {item.accessDate}</span></figcaption>
        </figure>)}
      </div>
    </details>}
    </>
  );
}

function PlaceDetail({
  place,
  onAddStop,
  relatedSongs,
  language,
}: {
  place: Place;
  onAddStop: (place: Place) => void;
  relatedSongs: Song[];
  language: Language;
}) {
  const isEnglish = language === 'en';
  const category = categoryInfo[place.category];
  const mapLink = place.coordinateSource;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.coordinates[0]},${place.coordinates[1]}`;
  const galleryPhotos = [place.photo, ...(place.photos ?? [])].filter((photo): photo is PhotoCredit => Boolean(photo)).slice(0, 12);
  const featuredIndex = featuredPlaceIds.indexOf(place.id);

  return (
    <article className="detail-card" aria-live="polite">
      {galleryPhotos.length ? <PhotoGallery title={place.shortName} photos={galleryPhotos} language={language} /> : (
        <div className="photo-placeholder" role="img" aria-label={isEnglish ? `A map marker is shown instead of a photo for ${place.name}` : `${place.name} için fotoğraf yerine harita işareti gösteriliyor`}>
          <MapPinned size={30} strokeWidth={1.3} />
          <span>{isEnglish ? 'No photo with a verified location and license is available for this stop.' : 'Bu durak için lisansı ve yer eşleşmesi doğrulanmış fotoğraf bulunamadı.'}</span>
        </div>
      )}
      <div className="detail-body">
        <div className="detail-eyebrow"><span className="category-mark" style={{ background: category.color }} />{categoryTitle(place, language) || category.title}<span>·</span>{place.district}</div>
        {featuredIndex >= 0 && <span className="featured-place-label">{isEnglish ? 'DITURKAT DIYARBAKIR FOLK-SONG ATLAS' : 'DİYARBAKIR TÜRKÜ ATLASI'} · {String(featuredIndex + 1).padStart(2, '0')}</span>}
        <h2>{place.name}</h2>
        <p className="detail-summary">{place.summary}</p>
        {place.visualReference?.url && <a className="text-link" href={place.visualReference.url} target="_blank" rel="noopener noreferrer">{place.visualReference.label} <ExternalLink size={12} /></a>}
        <div className="story-block">
          <span className="story-kind">{isEnglish ? (place.category === 'DOG' ? 'GEOGRAPHICAL RECORD' : 'HISTORICAL RECORD') : (place.category === 'DOG' ? 'COĞRAFİ KAYIT' : 'TARİHÎ KAYIT')}</span>
          <div className="story-heading"><BookOpen size={15} /><h3>{place.story.heading}</h3></div>
          <StoryText body={place.story.body} />
          <ReadAloud title={place.story.heading} text={place.story.body} language={language} />
            <StorySources label={isEnglish ? 'Sources for the historical account' : 'Tarihî anlatının kaynakları'} items={place.story.sources} />
        </div>
        {place.folkStory && <div className="story-block folk-story-block">
          <span className="story-kind">{place.folkStory.kind ?? (isEnglish ? 'FOLK NARRATIVE · ORAL MEMORY' : 'HALK ANLATISI · SÖZLÜ BELLEK')}</span>
          <div className="story-heading"><BookOpen size={15} /><h3>{place.folkStory.heading}</h3></div>
          <StoryText body={place.folkStory.body} />
          <ReadAloud title={place.folkStory.heading} text={place.folkStory.body} language={language} />
          <StorySources label={isEnglish ? 'Sources for the legend / oral account' : 'Rivayet / sözlü anlatı kaynakları'} items={place.folkStory.sources} />
        </div>}
        {!place.folkStory && <div className="story-block folk-story-block">
          <span className="story-kind">{isEnglish ? 'LEGEND / ORAL ACCOUNT' : 'RİVAYET / SÖZLÜ ANLATI'}</span>
          <p className="no-evidence">{place.id === 'yeni-kapi'
            ? (isEnglish
              ? 'No reliable direct source has been verified for a Yeni Kapı-specific folk legend, including the Necla and Harun story. It is therefore not presented as folklore or historical fact.'
              : 'Necla ile Harun anlatısı dâhil, Yeni Kapı’ya özgü bir halk rivayetini doğrulayan güvenilir doğrudan kaynak henüz saptanmadı; bu yüzden rivayet veya tarihî gerçek gibi geri konmadı.')
            : (isEnglish
              ? 'No separately sourced folk legend has been added for this stop; unverified accounts are not presented as historical fact.'
              : 'Bu durak için kaynaklandırılmış ayrı bir halk rivayeti henüz eklenmedi; doğrulanmamış anlatı tarihî bilgi gibi sunulmaz.')}</p>
        </div>}
        {relatedSongs.length > 0 && <section className="story-block related-songs-block" aria-label={isEnglish ? 'Folk songs connected to this place' : 'Bu mekânla ilişkili türküler'}>
          <span className="story-kind">{isEnglish ? 'SOURCE-BASED SONG CONNECTIONS' : 'KAYNAKLI TÜRKÜ BAĞLANTILARI'}</span>
          <div className="story-heading"><AudioLines size={15} /><h3>{isEnglish ? 'Folk songs connected to this place' : 'Bu mekânla ilişkili türküler'}</h3></div>
          {relatedSongs.map((song) => {
            const placeLink = song.placeLinks.find((link) => link.placeId === place.id);
            if (!placeLink) return null;
            const confidence = isEnglish
              ? ({ yüksek: 'High', orta: 'Moderate', düşük: 'Low' } as const)[placeLink.confidence]
              : placeLink.confidence;
            const confidenceClass = placeLink.confidence === 'yüksek' ? 'high' : placeLink.confidence === 'düşük' ? 'low' : 'moderate';
            return <article className="related-song-card" key={song.id}>
              <div className="related-song-heading">
                <h4>{song.title}</h4>
                <span className={`related-song-confidence confidence-${confidenceClass}`}>{isEnglish ? 'Connection confidence' : 'Bağlantı güveni'}: {confidence}</span>
              </div>
              <p className="related-song-evidence">{song.placeLinkEvidence?.[place.id] ?? placeLink.evidence}</p>
              <SongAudioPlayer title={song.title} sourceUrl={song.audioUrl} language={language} audioId={song.audioId} localAudioPath={song.localAudioPath ?? song.localAudioCandidate} fallbackEmbedUrl={song.audioFallbackEmbedUrl} fallbackProvider={song.audioFallbackProvider} fallbackYoutubeId={song.audioFallbackId} fallbackYoutubeUrl={song.audioFallbackSourceUrl} />
              <div className="related-song-story">
                <strong>{song.storyHeading}</strong>
                <StoryText body={song.story} />
                {song.storyVariants?.map((variant) => <div className="variant-card" key={variant.heading}>
                  <strong>{variant.heading}</strong>
                  <StoryText body={variant.body} />
                  <small>{variant.certainty}</small>
                </div>)}
                <StorySources label={isEnglish ? 'Song and place-connection sources' : 'Türkü ve mekân bağlantısı kaynakları'} items={song.storySources?.length ? song.storySources : song.sources} />
              </div>
            </article>;
          })}
        </section>}
        <div className="coordinate-note"><LocateFixed size={14} /><span>{place.coordinateApproximate && <strong>{isEnglish ? 'Approximate location. ' : 'Yaklaşık konum. '}</strong>}{place.coordinateNote}<span className="coordinate-sources">{isEnglish ? 'Location sources: ' : 'Konum kaynakları: '}{(place.coordinateSources ?? [mapLink]).map((source, index) => <span key={`${source.label}-${index}`}>{index > 0 && ' · '}{source.url ? <a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}<ExternalLink size={10} /></a> : source.label}</span>)}</span></span></div>
        <a className="button button-outline button-full directions-link" href={directionsUrl} target="_blank" rel="noopener noreferrer"><MapPinned size={15} /> {isEnglish ? 'Get directions in your map app' : 'Telefon harita uygulamasında yol tarifi al'}</a>
        <QRCodeShare kind="durak" id={place.id} title={place.shortName} language={language} />
        <button className="button button-outline button-full" onClick={() => onAddStop(place)}><Plus size={15} /> {isEnglish ? 'Add as a stop to my route' : 'Rotama durak olarak ekle'}</button>
      </div>
    </article>
  );
}

function SongDetail({ song, placesList, language }: { song: Song; placesList: Place[]; language: Language }) {
  const isEnglish = language === 'en';
  const primaryPlaceLink = song.placeLinks.find((link) => link.confidence === 'yüksek');
  const featuredPlace = primaryPlaceLink ? placesList.find((place) => place.id === primaryPlaceLink.placeId) : undefined;
  const featuredPhotos = featuredPlace ? [featuredPlace.photo, ...(featuredPlace.photos ?? [])].filter((photo): photo is PhotoCredit => Boolean(photo)).slice(0, 12) : [];
  return (
    <article className="song-detail detail-card">
      <div className="detail-body song-player-first">
        <SongAudioPlayer title={song.title} sourceUrl={song.audioUrl} language={language} audioId={song.audioId} localAudioPath={song.localAudioPath ?? song.localAudioCandidate} fallbackEmbedUrl={song.audioFallbackEmbedUrl} fallbackProvider={song.audioFallbackProvider} fallbackYoutubeId={song.audioFallbackId} fallbackYoutubeUrl={song.audioFallbackSourceUrl} />
      </div>
      {featuredPlace && featuredPhotos.length > 0 && <PhotoGallery title={featuredPlace.shortName} photos={featuredPhotos} song language={language} />}
      <div className="detail-body">
        <div className="detail-eyebrow"><span className="category-mark" style={{ background: '#bd6a4a' }} />{isEnglish ? 'DİYARBAKIR REGION · FOLK-SONG RECORD' : 'DİYARBAKIR YÖRESİ · TÜRKÜ KAYDI'}</div>
        <h2>{song.title}{song.alternateTitle && <span className="alternate-title">{song.alternateTitle}</span>}</h2>
        <p className="detail-summary">{song.repertory}</p>
        <div className="song-recording"><Headphones size={15} /><span><strong>{isEnglish ? 'Performer / source informant:' : 'İcra / kaynak kişi:'} {song.performer}</strong><small>{song.recording}</small><small className="composition-credit">{song.compositionCredit ?? (isEnglish ? 'Composition and lyric credits are not stated in the sources.' : 'Beste ve söz bilgisi: kaynaklarda belirtilmemiş.')}</small></span></div>
        <div className="story-block song-story">
          <div className="story-heading"><BookOpen size={15} /><h3>{song.storyHeading}</h3></div>
          <StoryText body={song.story} />
          <ReadAloud title={song.title} text={[song.story, ...(song.storyVariants ?? []).map((variant) => `${variant.heading}. ${variant.body}`)].join('\n\n')} language={language} />
          {song.storySources?.length ? <StorySources label={isEnglish ? 'Sources for the main song account' : 'Ana türkü anlatısının kaynakları'} items={song.storySources} /> : null}
          {song.storyVariants?.map((variant) => <div className="variant-card" key={variant.heading}><strong>{variant.heading}</strong><StoryText body={variant.body} />{variant.sources?.length ? <StorySources label={isEnglish ? `Sources for ${variant.heading}` : `${variant.heading} kaynakları`} items={variant.sources} /> : null}</div>)}
          <StorySources label={isEnglish ? 'Repertory, recording and additional sources' : 'Repertuvar, kayıt ve ek kaynaklar'} items={song.sources} />
        </div>
        <QRCodeShare kind="turku" id={song.id} title={song.title} language={language} />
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
  placesList,
  routesList,
  language,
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
  placesList: Place[];
  routesList: CultureRoute[];
  language: Language;
}) {
  const isEnglish = language === 'en';
  const [placeToAdd, setPlaceToAdd] = useState('');
  const available = placesList.filter((place) => !selectedStops.includes(place.id));
  const displayedRoute = activeRoute ? localizeRoute(activeRoute, language, placesList) : null;
  return (
    <div className="route-panel">
      <div className="panel-eyebrow"><RouteIcon size={14} /> {isEnglish ? 'WALKING AND DRIVING ROUTES' : 'YÜRÜYÜŞ VE OTOMOBİL ROTALARI'}</div>
      <h2>{isEnglish ? 'My route' : 'Rotam'}</h2>
      <p className="panel-lede">{isEnglish ? 'Choose the stop order, select a travel mode and draw your route on the map.' : 'Durak sırasını oluştur, ulaşım türünü seç ve güzergâhı harita üzerinde çiz.'}</p>
      <div className="route-presets">
        <div className="block-label"><RouteIcon size={14} /> {isEnglish ? 'SUGGESTED ROUTES' : 'HAZIR ROTALAR'}</div>
        {routesList.map((route) => (
          <button className={`route-option ${displayedRoute?.id === route.id ? 'is-active' : ''}`} key={route.id} onClick={() => onPreset(route)}>
            <span className="route-color" style={{ backgroundColor: route.color }} />
            <span className="route-option-copy"><strong>{route.title}</strong><small>{route.subtitle}</small><em>{route.durationHint}</em></span>
            {displayedRoute?.id === route.id ? <span className="selected-tag">{isEnglish ? 'SELECTED' : 'SEÇİLİ'}</span> : <ArrowRight size={15} />}
          </button>
        ))}
      </div>

      <div className="custom-builder">
        <div className="builder-title"><span className="block-label"><MapPinned size={14} /> {isEnglish ? 'BUILD YOUR OWN ROUTE' : 'KENDİ ROTANI OLUŞTUR'}</span><span>{selectedStops.length + (routeFromLocation ? 1 : 0)} {isEnglish ? 'points' : 'nokta'}</span></div>
        <div className="route-mode-select" role="group" aria-label={isEnglish ? 'Route travel mode' : 'Rota ulaşım türü'}>
          <button type="button" className={routeMode === 'walking' ? 'active' : ''} aria-pressed={routeMode === 'walking'} onClick={() => onRouteModeChange('walking')}><Footprints size={15} /> {isEnglish ? 'Walking' : 'Yürüyüş'}</button>
          <button type="button" className={routeMode === 'driving' ? 'active' : ''} aria-pressed={routeMode === 'driving'} onClick={() => onRouteModeChange('driving')}><Car size={15} /> {isEnglish ? 'Driving' : 'Otomobil'}</button>
        </div>
        <div className="route-location-control">
          <button type="button" className={`route-location-toggle ${routeFromLocation ? 'active' : ''}`} aria-pressed={routeFromLocation} onClick={onToggleRouteStart}>
            <LocateFixed size={15} /> {routeFromLocation ? (isEnglish ? 'My location is the starting point' : 'Konumum başlangıç noktası') : (isEnglish ? 'Start from my location' : 'Konumumdan başlat')}
          </button>
          <p>{routeFromLocation
            ? userPosition ? (isEnglish ? 'The blue dot is the start. Your location is sent to the routing service only to calculate this route.' : 'Mavi nokta başlangıçtır. Konum yalnızca rota hesabı için rota servisine gider.') : (isEnglish ? 'Waiting for browser permission to use your starting location.' : 'Başlangıç konumu için tarayıcı izni bekleniyor.')
            : (isEnglish ? 'You can grant permission and use your current location as the first stop.' : 'İstersen izin verip güncel konumunu ilk durak yapabilirsin.')}</p>
        </div>
        <div className="add-stop-row">
          <label className="sr-only" htmlFor="route-place-select">{isEnglish ? 'Choose a historic place to add' : 'Eklenecek tarihî yeri seç'}</label>
          <select id="route-place-select" value={placeToAdd} onChange={(event) => setPlaceToAdd(event.target.value)}>
            <option value="">{isEnglish ? 'Choose a stop…' : 'Durak seç…'}</option>
            {available.map((place) => <option value={place.id} key={place.id}>{place.name}</option>)}
          </select>
          <button className="icon-button add-stop-button" aria-label={isEnglish ? 'Add selected stop to route' : 'Seçilen durağı rotaya ekle'} disabled={!placeToAdd} onClick={() => { onAdd(placeToAdd); setPlaceToAdd(''); }}><Plus size={17} /></button>
        </div>
        <ol className="builder-stop-list">
          {selectedStops.length === 0 ? <li className="builder-empty">{isEnglish ? 'Choose a place to add the first stop to your route.' : 'Bir yer seçerek rotana ilk durağı ekle.'}</li> : selectedStops.map((id, index) => {
            const place = placesList.find((item) => item.id === id);
            if (!place) return null;
            return (
              <li className="builder-stop" key={id}>
                <span className="stop-index">{String(index + 1).padStart(2, '0')}</span>
                <button className="builder-stop-name" onClick={() => onSelectPlace(place)}>{place.name}</button>
                <span className="builder-stop-controls">
                  <button aria-label={isEnglish ? `Move ${place.name} up` : `${place.name} durağını yukarı taşı`} disabled={index === 0} onClick={() => onMove(index, -1)}><ArrowUp size={14} /></button>
                  <button aria-label={isEnglish ? `Move ${place.name} down` : `${place.name} durağını aşağı taşı`} disabled={index === selectedStops.length - 1} onClick={() => onMove(index, 1)}><ArrowDown size={14} /></button>
                  <button aria-label={isEnglish ? `Remove ${place.name} from route` : `${place.name} durağını rotadan çıkar`} onClick={() => onRemove(id)}><X size={14} /></button>
                </span>
              </li>
            );
          })}
        </ol>
        {addedNotice && <p className="builder-notice" role="status">{addedNotice}</p>}
        <div className="builder-actions">
          <button className="button button-primary" disabled={selectedStops.length < (routeFromLocation ? 1 : 2) || routeLoading || (routeFromLocation && !userPosition)} onClick={onBuild}>
            {routeLoading ? <><span className="spinner" /> {isEnglish ? 'Calculating' : 'Hesaplanıyor'}</> : <><RouteIcon size={15} /> {isEnglish ? 'Show route on map' : 'Rotayı haritada çiz'}</>}
          </button>
          {(activeRoute || selectedStops.length > 0) && <button className="text-button" onClick={onClear}>{isEnglish ? 'Clear' : 'Temizle'}</button>}
        </div>
        {routeLoading && <p className="route-state info" role="status">{routeMode === 'walking' ? (isEnglish ? 'Calculating a route on the OpenStreetMap routed-foot walking network…' : 'OpenStreetMap routed-foot yaya ağı üzerinde rota hesaplanıyor…') : (isEnglish ? 'Calculating a driving route on the OpenStreetMap road network…' : 'OpenStreetMap yol ağı üzerinden otomobil rotası hesaplanıyor…')}</p>}
        {routeError && <p className="route-state error" role="alert"><CircleHelp size={15} />{routeError}</p>}
        {routeResult && displayedRoute && <div className="route-summary" aria-live="polite"><div><strong>{formatDistance(routeResult.distanceMeters, language)}</strong><small>{isEnglish ? 'approximate distance' : 'yaklaşık mesafe'}</small></div><div><strong>{formatDuration(routeResult.durationMinutes, language)}</strong><small>{routeMode === 'walking' ? (isEnglish ? 'estimated walking time' : 'yürüyüş tahmini') : (isEnglish ? 'estimated driving time' : 'sürüş tahmini')}</small></div></div>}
        {routeMode === 'walking' && (routeResult?.maxAccessGapMeters ?? 0) > 5 && <p className="route-disclaimer">{isEnglish ? 'The dashed line shows an approximate ' : 'Kesikli çizgi, durağı yaya ağına bağlayan yaklaşık '}{Math.round(routeResult!.maxAccessGapMeters!)} m {isEnglish ? 'access link connecting the stop to the walking network; it is not included in the walking-network distance.' : 'erişim aralığını gösterir; bu bağlantı yaya ağı mesafesine dahil değildir.'}</p>}
        <p className="route-disclaimer"><ShieldCheck size={13} /> {routeMode === 'walking' ? (isEnglish ? 'Walking directions use the routed-foot service and OSM data; crossings, stairs and accessibility have not been verified on site.' : 'Yaya yolu routed-foot servisi ve OSM verisiyle hesaplanır; geçişler, merdivenler ve erişilebilirlik sahada doğrulanmamıştır.') : (isEnglish ? 'Driving directions use the OSRM service and OSM data. Times are estimates, not live traffic or navigation.' : 'Otomobil çizgisi OSRM yol servisi ve OSM verisini kullanır; süre tahminidir, canlı trafik veya navigasyon değildir.')}</p>
        {routeMode === 'walking' && networkSource && <p className="network-source">{isEnglish ? 'Walking network: ' : 'Yaya ağı: '}{networkSource}. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap · ODbL</a></p>}
        {routeMode === 'driving' && <p className="network-source">{isEnglish ? 'Driving network: ' : 'Otomobil ağı: '}<a href="https://project-osrm.org/docs/v26.6.1/http.html" target="_blank" rel="noopener noreferrer">OSRM · OpenStreetMap</a>. {isEnglish ? 'Availability of this public demo service is not guaranteed.' : 'Bu herkese açık demo hizmetinin sürekliliği garanti edilmez.'}</p>}
      </div>
    </div>
  );
}

function SongCatalogue({ songsList, selectedSong, onSelectSong, placesList, language }: {
  songsList: Song[];
  selectedSong: Song;
  onSelectSong: (song: Song) => void;
  placesList: Place[];
  language: Language;
}) {
  const isEnglish = language === 'en';
  const [query, setQuery] = useState('');
  const visibleSongs = songsList.filter((song) => {
    const haystack = `${song.title} ${song.alternateTitle ?? ''} ${song.repertory} ${song.performer} ${song.story} ${song.storyVariants?.map((variant) => `${variant.heading} ${variant.body}`).join(' ') ?? ''}`;
    const locale = isEnglish ? 'en' : 'tr';
    return haystack.toLocaleLowerCase(locale).includes(query.trim().toLocaleLowerCase(locale));
  });
  return (
    <div className="catalogue-panel">
      <div className="panel-eyebrow"><AudioLines size={14} /> {isEnglish ? 'FOLK-SONG ARCHIVE' : 'TÜRKÜ ARŞİVİ'} · {songsList.length} {isEnglish ? 'RECORDS' : 'KAYIT'}</div>
      <h2>{isEnglish ? 'Folk-song archive' : 'Türkü arşivi'}</h2>
      <p className="panel-lede">{isEnglish ? 'Explore folk songs with their sources, recording details and stories.' : 'Türküleri kaynakları, kayıt bilgileri ve anlatılarıyla keşfet.'}</p>
      <label className="catalogue-search"><Search size={15} /><span className="sr-only">{isEnglish ? 'Search the folk-song archive' : 'Türkü arşivinde ara'}</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={isEnglish ? 'Search songs, performers or stories' : 'Türkü, sanatçı veya hikâyede ara'} />{query && <button type="button" aria-label={isEnglish ? 'Clear song search' : 'Türkü aramasını temizle'} onClick={() => setQuery('')}><X size={14} /></button>}</label>
      <p className="catalogue-count" aria-live="polite">{isEnglish ? `Showing ${visibleSongs.length} of ${songsList.length} songs` : `${visibleSongs.length} / ${songsList.length} türkü gösteriliyor`}</p>
      <div className="song-catalogue-list" id="song-catalogue-list" aria-label={isEnglish ? 'Choose a folk song' : 'Türkü seç'}>
        {visibleSongs.map((song, index) => {
          const option = <>
            <span className="song-order">{String(index + 1).padStart(2, '0')}</span>
            <span className="song-option-copy"><strong>{song.title}</strong><small>{song.repertory}</small><em>{song.performer}</em></span>
            {selectedSong.id === song.id ? <AudioLines size={16} /> : <BookOpen size={15} />}
          </>;
          const className = `song-option ${selectedSong.id === song.id ? 'is-active' : ''}`;
          return <button type="button" className={className} key={song.id} onClick={() => onSelectSong(song)} aria-pressed={selectedSong.id === song.id}>{option}</button>;
        })}
        {!visibleSongs.length && <p className="catalogue-empty">{isEnglish ? 'No folk songs match this search. Try a title, performer or another word.' : 'Bu aramayla eşleşen türkü yok. Başlığı, sanatçıyı veya başka bir sözcüğü deneyin.'}</p>}
      </div>
      <div className="catalogue-detail-wrap">
        <span className="eyebrow">{isEnglish ? 'SELECTED SONG · AUDIO, STORY AND SOURCES' : 'SEÇİLİ TÜRKÜ · SES, ANLATI VE KAYNAKLAR'}</span>
        <button type="button" className="text-link catalogue-return" onClick={() => document.getElementById('song-catalogue-list')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}><BookOpen size={14} /> {isEnglish ? 'Back to song list' : 'Türkü listesine dön'}</button>
        <SongDetail song={selectedSong} placesList={placesList} language={language} />
      </div>
    </div>
  );
}

function MethodSection({ language }: { language: Language }) {
  const isEnglish = language === 'en';
  return (
    <section className="method-section" id="yontem">
      <div className="section-heading">
        <div><span className="eyebrow">{isEnglish ? 'DITURKAT · SOURCES AND USE' : 'DİTÜRKAT · KAYNAK VE KULLANIM'}</span><h2>{isEnglish ? 'Sources' : 'Kaynakça'}</h2></div>
      </div>
      <details className="method-disclosure">
        <summary>{isEnglish ? 'Sources and map classifications' : 'Kaynakça ve harita sınıfları'} <ChevronDown size={15} /></summary>
        <div className="bibliography"><div className="block-label"><BookOpen size={14} /> {isEnglish ? 'FOLK-SONG AND RESEARCH SOURCES' : 'TÜRKÜ VE ARAŞTIRMA KAYNAKLARI'}</div><SourceList items={researchBaseSources} /></div>
        <div className="bibliography"><div className="block-label"><BookOpen size={14} /> {isEnglish ? 'PLACE, MAP AND IMAGE SOURCES' : 'MEKÂN, HARİTA VE GÖRSEL KAYNAKLARI'}</div><SourceList items={methodologySources} /></div>
      </details>
      <section className="contributors-block" aria-labelledby="contributors-heading">
        <div className="block-label"><ShieldCheck size={14} /> {isEnglish ? 'CONTRIBUTORS AND TECHNOLOGIES' : 'EMEĞİ GEÇENLER VE TEKNOLOJİLER'}</div>
        <h3 id="contributors-heading">{isEnglish ? 'Research, design and open-source contributions' : 'Veri, tasarım ve açık kaynak katkıları'}</h3>
        <ul>
          <li><strong>{isEnglish ? 'Place and folk-song research:' : 'Mekân ve türkü araştırması:'}</strong> {isEnglish ? 'UNESCO, the Ministry of Culture and Tourism, Diyarbakır institutions, DergiPark, YÖK theses and TRT repertory sources.' : 'UNESCO, Kültür ve Turizm Bakanlığı, Diyarbakır kent kurumları, DergiPark, YÖK tezleri ve TRT repertuvar kaynakları.'}</li>
          <li><strong>{isEnglish ? 'Photography and visual contributions:' : 'Fotoğraf ve görsel emekleri:'}</strong> {isEnglish ? 'Wikimedia Commons and UNESCO documentation photographers; each gallery lists the image, date, source and license.' : 'Wikimedia Commons ve UNESCO belgeleme fotoğrafçıları; her görselin adı, tarih, kaynak ve lisansı mekân galerisinde gösterilir.'}</li>
          <li><strong>{isEnglish ? 'Map data:' : 'Harita verisi:'}</strong> {isEnglish ? 'The OpenStreetMap community and contributors; routed-foot and OSRM open road networks for routing.' : 'OpenStreetMap topluluğu ve katkıda bulunanları; rota hesaplamada routed-foot ve OSRM açık yollar ağı.'}</li>
          <li><strong>{isEnglish ? 'Satellite imagery and GIS:' : 'Uydu ve CBS:'}</strong> {isEnglish ? 'Esri World Imagery option (with a key); licensed 2022 Maxar/Vantor Open Data fallback.' : 'Esri World Imagery seçeneği (anahtar ile); lisanslı 2022 Maxar/Vantor Open Data yedeği.'}</li>
          <li><strong>{isEnglish ? 'Technology:' : 'Teknoloji:'}</strong> Vite, React, TypeScript, Leaflet and GitHub Pages.</li>
        </ul>
      </section>
      <nav className="source-pages-links" aria-label={isEnglish ? 'Detailed source pages' : 'Ayrıntılı kaynak sayfaları'}>
        <a href={sourcePageHref(language, 'theses')}>{isEnglish ? 'Theses and research' : 'Tez ve araştırmalar'}</a>
        <a href={sourcePageHref(language, 'pdf')}>{isEnglish ? 'PDF references' : 'PDF künyeleri'}</a>
        <a href={sourcePageHref(language, 'repertory')}>{isEnglish ? 'Folk-song repertory' : 'Türkü repertuvarı'}</a>
        <a href={sourcePageHref(language, 'method')}>{isEnglish ? 'Source-use method' : 'Kaynak kullanım yöntemi'}</a>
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
  const isEnglish = language === 'en';

  const localizedPlaces = useMemo(() => places.map((place) => localizePlace(place, language)), [language]);
  const localizedSongs = useMemo(() => songs.map((song) => localizeSong(song, language)), [language]);
  const localizedRoutes = useMemo(() => routes.map((route) => localizeRoute(route, language, localizedPlaces)), [language, localizedPlaces]);
  const selectedPlace = localizedPlaces.find((place) => place.id === selectedPlaceId) ?? localizedPlaces[0]!;
  const selectedSong = localizedSongs.find((song) => song.id === selectedSongId) ?? localizedSongs[0]!;

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem('diturkat-language', language);
    document.title = language === 'en'
      ? 'Diyarbakır Folk-Song Atlas · DITURKAT'
      : 'Diyarbakır Türkü Atlası · DİTÜRKAT';
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = language === 'en'
      ? 'DITURKAT — Diyarbakır Folk-Song Atlas. Explore folk-song geography, sourced stories, QR guides and cultural routes.'
      : 'DİTÜRKAT — Diyarbakır Türkü Atlası. Türkü coğrafyasını haritada keşfedin; hikâyeleri dinleyin, QR rehberleri ve kültür rotalarını kullanın.';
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
      setLocationError(isEnglish ? 'This browser does not support location sharing.' : 'Bu tarayıcı konum paylaşımını desteklemiyor.');
      return;
    }
    setLocationError('');
    locationWatchId.current = navigator.geolocation.watchPosition(
      (position) => {
        setUserPosition([position.coords.latitude, position.coords.longitude]);
        setUserAccuracy(position.coords.accuracy);
      },
      (error) => {
        setLocationError(error.code === error.PERMISSION_DENIED
          ? (isEnglish ? 'Location permission was denied; you can still use the atlas without it.' : 'Konum izni verilmedi; atlası konumsuz kullanabilirsin.')
          : (isEnglish ? 'Could not get your location; try again shortly.' : 'Konum alınamadı; biraz sonra yeniden dene.'));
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
      setRouteError(isEnglish ? 'Allow location access in your browser before drawing this route.' : 'Bu rotayı çizmek için önce tarayıcı konum izni vermelisin.');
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
        if (!controller.signal.aborted) setRouteError(error instanceof Error ? error.message : (isEnglish ? 'A problem occurred while calculating the route.' : 'Rota hesaplanırken bir sorun oluştu.'));
      } finally {
        if (!controller.signal.aborted) setRouteLoading(false);
      }
    // The shared OSRM demo asks clients to stay under roughly one request per
    // second. Live-position updates therefore have a small debounce window.
    }, routeMode === 'driving' ? 1200 : 24);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [activeRoute, routeMode, routeFromLocation, routeOrigin, isEnglish]);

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
    setAddedNotice(isEnglish ? `${place.shortName} was added to your route.` : `${place.shortName} durak listene eklendi.`);
    setMode('routes');
    window.setTimeout(() => setAddedNotice(''), 3200);
  };

  const activateRoute = (route: CultureRoute) => {
    const canonicalRoute = routes.find((candidate) => candidate.id === route.id) ?? route;
    if (canonicalRoute.recommendedMode) setRouteMode(canonicalRoute.recommendedMode);
    setActiveRoute(canonicalRoute);
    setCustomStops(canonicalRoute.stops);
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
      <a className="skip-link" href="#atlas">{isEnglish ? 'Skip to content' : 'İçeriğe atla'}</a>
      <header className="site-header">
        <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} aria-label={isEnglish ? 'Diyarbakır Folk-Song Atlas home' : 'Diyarbakır Türkü Atlası ana sayfa'}>
          <span className="brand-symbol"><MapIcon size={20} strokeWidth={1.5} /><i>♫</i></span>
          <span className="brand-wordmark"><strong>{isEnglish ? 'Diyarbakır Folk-Song Atlas' : 'Diyarbakır Türkü Atlası'}</strong><small>{isEnglish ? 'DITURKAT · MUSIC GEOGRAPHY ATLAS' : 'DİTÜRKAT · MÜZİK COĞRAFYASI ATLASI'}</small></span>
        </a>
        <button className="mobile-menu-toggle" aria-label={mobileMenuOpen ? (isEnglish ? 'Close menu' : 'Menüyü kapat') : (isEnglish ? 'Open menu' : 'Menüyü aç')} aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen((open) => !open)}>{mobileMenuOpen ? <X /> : <Menu />}</button>
        <nav className={`main-nav ${mobileMenuOpen ? 'is-open' : ''}`} aria-label={isEnglish ? 'Main navigation' : 'Ana menü'}>
          <a className={mode === 'places' ? 'current' : ''} href="#atlas" onClick={(event) => { event.preventDefault(); scrollToWorkspace('places', '#atlas'); }}>{isEnglish ? 'Map & places' : 'Atlas'}</a>
          <a className={mode === 'routes' ? 'current' : ''} href="#rotam" onClick={(event) => { event.preventDefault(); scrollToWorkspace('routes', '#rotam'); }}>{isEnglish ? 'My route' : 'Rotam'}</a>
          <a className={mode === 'songs' ? 'current' : ''} href="#turkuler" onClick={(event) => { event.preventDefault(); scrollToWorkspace('songs', '#turkuler'); }}>{isEnglish ? 'Folk songs' : 'Türküler'}</a>
          <a href="#yontem" onClick={(event) => { event.preventDefault(); navigateMethod(); }}>{isEnglish ? 'Sources' : 'Kaynakça'}</a>
        </nav>
        <button type="button" className="language-toggle" aria-label={isEnglish ? 'Switch to Turkish' : 'Switch to English'} onClick={() => setLanguage((current) => current === 'tr' ? 'en' : 'tr')}>{language === 'tr' ? 'EN' : 'TR'}</button>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
          <div className="hero-eyebrow"><span className="eyebrow-line" /><span className="hero-eyebrow-copy">{isEnglish ? 'DITURKAT · MUSIC GEOGRAPHY · DIYARBAKIR' : 'DİTÜRKAT · MÜZİK COĞRAFYASI · DİYARBAKIR'}</span></div>
            <h1>{isEnglish ? <>Discover Diyarbakır<br /><em>through its folk songs</em>.</> : <>Diyarbakır’ı<br /><em>ezgilerinden</em><br />tanı.</>}</h1>
            <p className="hero-description">{isEnglish ? 'Explore the geography of Diyarbakır folk songs, read sourced historical accounts and create a cultural route.' : 'Diyarbakır türkülerindeki coğrafi izleri haritada keşfet; tarihî durakların hikâyelerini oku, türkü rotanı oluştur.'}</p>
            <div className="hero-actions">
              <button className="button button-primary hero-button" onClick={() => scrollToWorkspace('places', '#atlas')}><MapPinned size={16} /> {isEnglish ? 'Explore the map' : 'Haritayı keşfet'} <ArrowRight size={15} /></button>
              <button className="hero-text-button" onClick={() => scrollToWorkspace('songs', '#turkuler')}><AudioLines size={15} /> {isEnglish ? 'Listen to folk songs' : 'Türküleri dinle'}</button>
            </div>
            <div className="hero-proof"><span className="proof-stamp"><ShieldCheck size={14} /> {isEnglish ? 'EDUCATION · CULTURAL HERITAGE · MUSIC TOURISM' : 'EĞİTİM · KÜLTÜREL MİRAS · MÜZİK TURİZMİ'}</span></div>
          </div>
          <div className="hero-visual all-arches">
            <img src={publicAsset('/assets/on-gozlu-dehderi.jpg')} alt={isEnglish ? 'Wide view showing all arches of the Ten-Arched Bridge by the Tigris' : 'Dicle kıyısındaki On Gözlü Köprü’nün kemerlerinin tamamını gösteren geniş görünüm'} />
            <div className="hero-image-shade" />
            <div className="hero-photo-caption"><strong>{isEnglish ? 'Ten-Arched Bridge' : 'On Gözlü Köprü'}</strong><small>{isEnglish ? 'Photo' : 'Fotoğraf'}: Dûrzan cîrano · <a href="https://commons.wikimedia.org/wiki/File:Dehder%C3%AE.jpg" target="_blank" rel="noreferrer">{isEnglish ? 'Source' : 'Kaynak'}</a> · <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noreferrer">CC BY-SA 3.0</a> · 1280 × 755</small></div>
          </div>
          <div className="hero-side-note">{isEnglish ? 'FROM THE HISTORIC CENTRE TO THE TIGRIS VALLEY' : 'TARİHÎ MERKEZDEN DİCLE VADİSİNE'} <ArrowDown size={13} /></div>
        </section>

        <section className="workspace-section" id="atlas">
          <div className="section-heading workspace-heading">
            <div><span className="eyebrow">{isEnglish ? 'DIYARBAKIR MUSIC ATLAS' : 'DİYARBAKIR’IN EZGİ ATLASI'}</span><h2>{mode === 'places' ? (isEnglish ? 'Diyarbakır Atlas' : 'Diyarbakır Atlası') : mode === 'routes' ? (isEnglish ? 'My route' : 'Rotam') : (isEnglish ? 'Folk songs' : 'Türküler')}</h2></div>
          </div>
          <div className="workspace-grid">
            <section className="map-column" aria-label={isEnglish ? 'Diyarbakır map panel' : 'Diyarbakır harita paneli'}>
              <Suspense fallback={<div className="map-frame map-loading" role="status"><MapPinned size={24} /><span>{isEnglish ? 'Loading the map atlas…' : 'Harita atlası yükleniyor…'}</span></div>}>
                <MapCanvas places={localizedPlaces} language={language} selectedId={selectedPlace.id} route={routeMapResult} routeColor={activeRoute ? (routeMode === 'driving' ? '#3478c6' : activeRoute.color) : undefined} routeStopIds={routeStopIds} userPosition={userPosition} userAccuracy={userAccuracy} onSelect={(place) => { setSelectedPlaceId(place.id); changeMode('places'); }} />
              </Suspense>
              <div className="place-index">
                <div className="place-index-heading"><span className="eyebrow">{isEnglish ? 'STOPS' : 'DURAKLAR'}</span><span>{localizedPlaces.length} {isEnglish ? 'records' : 'kayıt'}</span></div>
                <div className="place-chip-list">{localizedPlaces.map((place, index) => <button key={place.id} className={`place-chip ${selectedPlace.id === place.id ? 'is-selected' : ''}`} onClick={() => { setSelectedPlaceId(place.id); changeMode('places'); }}><span className="chip-index">{String(index + 1).padStart(2, '0')}</span><span>{place.shortName}</span><ArrowRight size={13} /></button>)}</div>
              </div>
            </section>

      <aside className="workspace-aside" aria-label={isEnglish ? 'Selected atlas content' : 'Seçili atlas içeriği'}>
              <div className="panel-mode-tabs" role="tablist" aria-label={isEnglish ? 'Atlas content' : 'Atlas içeriği'}>
          <button id="atlas-tab-places" role="tab" aria-controls="atlas-panel" aria-selected={mode === 'places'} className={mode === 'places' ? 'active' : ''} onClick={() => changeMode('places')}><Landmark size={14} /> {isEnglish ? 'Place' : 'Mekân'}</button>
          <button id="atlas-tab-routes" role="tab" aria-controls="atlas-panel" aria-selected={mode === 'routes'} className={mode === 'routes' ? 'active' : ''} onClick={() => changeMode('routes')}><RouteIcon size={14} /> {isEnglish ? 'My route' : 'Rotam'}</button>
          <button id="atlas-tab-songs" role="tab" aria-controls="atlas-panel" aria-selected={mode === 'songs'} className={mode === 'songs' ? 'active' : ''} onClick={() => changeMode('songs')}><AudioLines size={14} /> {isEnglish ? 'Folk songs' : 'Türküler'}</button>
        </div>
        <div id="atlas-panel" className="atlas-tab-panel" role="tabpanel" aria-labelledby={`atlas-tab-${mode}`}>
          {mode === 'places' && <PlaceDetail place={selectedPlace} onAddStop={addRouteStop} relatedSongs={localizedSongs.filter((song) => song.placeLinks.some((link) => link.placeId === selectedPlace.id))} language={language} />}
          {mode === 'routes' && locationError && <p className="location-message" role="status">{localizeRouteError(locationError, language)}</p>}
          {mode === 'routes' && <RouteBuilder selectedStops={customStops} onAdd={addStop} onRemove={(id) => { setCustomStops((current) => current.filter((stop) => stop !== id)); clearRoute(); }} onMove={moveStop} onBuild={buildCustomRoute} onPreset={activateRoute} activeRoute={activeRoute} routeResult={routeResult} routeError={localizeRouteError(routeError, language)} routeLoading={routeLoading} addedNotice={addedNotice} networkSource={networkSource} routeMode={routeMode} onRouteModeChange={(nextMode) => { setRouteMode(nextMode); setRouteResult(null); setRouteError(''); }} routeFromLocation={routeFromLocation} userPosition={userPosition} onToggleRouteStart={toggleRouteStart} onClear={() => { clearRoute(); setCustomStops([]); }} onSelectPlace={(place) => { setSelectedPlaceId(place.id); changeMode('places'); }} placesList={localizedPlaces} routesList={localizedRoutes} language={language} />}
          {mode === 'songs' && <SongCatalogue songsList={localizedSongs} selectedSong={selectedSong} onSelectSong={selectSong} placesList={localizedPlaces} language={language} />}
        </div>
            </aside>
          </div>
        </section>

        <MethodSection language={language} />
      </main>

      <footer className="site-footer">
        <div className="footer-brand"><span className="brand-symbol"><MapIcon size={19} /><i>♫</i></span><span><strong>{isEnglish ? 'Diyarbakır Folk-Song Atlas' : 'Diyarbakır Türkü Atlası'}</strong><small>{isEnglish ? 'DITURKAT · MUSIC GEOGRAPHY ATLAS' : 'DİTÜRKAT · MÜZİK COĞRAFYASI ATLASI'}</small></span></div>
        <section className="footer-purpose" aria-labelledby="footer-purpose-title">
          <h2 id="footer-purpose-title">{isEnglish ? 'About the project' : 'Projenin amacı'}</h2>
          <p>{isEnglish
            ? 'To help visitors discover Diyarbakır through the places, stories and musical heritage connected to its folk songs, with a sourced, accessible cultural atlas.'
            : 'Diyarbakır’ı türkülerindeki coğrafi izler, tarihî mekânlar ve anlatılar üzerinden keşfetmeye yardımcı olan; kaynaklı ve erişilebilir bir kültür atlası sunmak.'}</p>
        </section>
        <section className="footer-contact" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">{isEnglish ? 'Contact' : 'İletişim'}</h2>
          <a href="mailto:ozdemir.seyit5090@gmail.com">ozdemir.seyit5090@gmail.com</a>
          <a href="tel:+905395792621">0539 579 26 21</a>
        </section>
        <div className="footer-links"><a href="#yontem" onClick={(event) => { event.preventDefault(); navigateMethod(); }}>{isEnglish ? 'Sources' : 'Kaynakça'}</a><a href={sourcePageHref(language, 'theses')}>{isEnglish ? 'Theses' : 'Tezler'}</a><a href={sourcePageHref(language, 'pdf')}>{isEnglish ? 'PDF references' : 'PDF künyeleri'}</a><a href={sourcePageHref(language, 'repertory')}>{isEnglish ? 'Repertory' : 'Repertuvar'}</a><a href={sourcePageHref(language, 'method')}>{isEnglish ? 'Method' : 'Yöntem'}</a><a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">{isEnglish ? 'Map license' : 'Harita lisansı'}</a></div>
      </footer>

    </div>
  );
}
