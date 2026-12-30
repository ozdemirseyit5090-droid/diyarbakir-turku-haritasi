import { useEffect, useRef, useState } from 'react';
import { FileAudio } from 'lucide-react';

type SongAudioPlayerProps = {
  title: string;
  sourceUrl: string;
  language?: 'tr' | 'en';
  audioId?: string;
  localAudioPath?: string;
  fallbackEmbedUrl?: string;
  fallbackProvider?: string;
  fallbackYoutubeId?: string;
  fallbackYoutubeUrl?: string;
};

type YouTubePlayer = { destroy: () => void; getCurrentTime: () => number; getPlayerState: () => number; getDuration: () => number };
type YouTubeApi = { Player: new (element: HTMLElement, options: { videoId?: string; playerVars?: { origin: string; rel: number; playsinline: number }; events: { onReady: (event: { target: YouTubePlayer & { getIframe: () => HTMLIFrameElement } }) => void; onStateChange: (event: { data: number; target: YouTubePlayer }) => void; onError: (event: { data: number }) => void } }) => YouTubePlayer };
declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
    __diturkatPlaybackProbe?: { title: string; videoId: string; state: number; currentTime: number; duration: number };
  }
}

let youtubeApiPromise: Promise<YouTubeApi> | null = null;
function loadYouTubeApi(): Promise<YouTubeApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!youtubeApiPromise) {
    youtubeApiPromise = new Promise<YouTubeApi>((resolve, reject) => {
      const timeout = window.setTimeout(() => reject(new Error('YouTube IFrame API yanıt vermedi.')), 10000);
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        window.clearTimeout(timeout);
        if (window.YT?.Player) resolve(window.YT);
        else reject(new Error('YouTube IFrame Player API yüklenemedi.'));
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.onerror = () => { window.clearTimeout(timeout); reject(new Error('YouTube IFrame Player API yüklenemedi.')); };
        document.head.append(script);
      }
    }).catch((error: unknown) => { youtubeApiPromise = null; throw error; });
  }
  return youtubeApiPromise;
}

const youtubeErrorText: Record<number, { tr: string; en: string }> = {
  100: { tr: 'YouTube bu videoyu bulamadı; video kaldırılmış veya gizli olabilir.', en: 'YouTube could not find this video; it may have been removed or made private.' },
  101: { tr: 'Yayıncı bu videonun gömülü oynatılmasına izin vermiyor.', en: 'The publisher does not allow this video to be embedded.' },
  150: { tr: 'Yayıncı bu videonun gömülü oynatılmasına izin vermiyor.', en: 'The publisher does not allow this video to be embedded.' },
  153: { tr: 'YouTube oynatıcı isteğinde HTTP Referer bilgisi bulunamadı.', en: 'The YouTube player request did not include an HTTP Referer.' },
};
const formatPlaybackTime = (seconds: number) => {
  const total = Math.floor(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

export function SongAudioPlayer({ title, sourceUrl, language = 'tr', audioId, localAudioPath, fallbackEmbedUrl, fallbackProvider, fallbackYoutubeId, fallbackYoutubeUrl }: SongAudioPlayerProps) {
  const isEnglish = language === 'en';
  const playerMount = useRef<HTMLDivElement>(null);
  const [apiError, setApiError] = useState('');
  const [playbackSeconds, setPlaybackSeconds] = useState<number | null>(null);
  const [localStatus, setLocalStatus] = useState<'checking' | 'ready' | 'missing'>(localAudioPath ? 'checking' : 'missing');
  const [localAudioUrl, setLocalAudioUrl] = useState('');

  useEffect(() => {
    let active = true;
    if (!localAudioPath) { setLocalStatus('missing'); return; }
    setLocalStatus('checking');
    setLocalAudioUrl('');
    const baseName = localAudioPath.replace(/^\/+/, '').replace(/\.(mp3|m4a)$/i, '');
    const candidates = [`${baseName}.mp3`, `${baseName}.m4a`];
    void (async () => {
      for (const candidate of candidates) {
        try {
          const url = `${import.meta.env.BASE_URL}audio/${candidate}`;
          const response = await fetch(url, { method: 'HEAD' });
          if (response.ok) {
            if (active) { setLocalAudioUrl(url); setLocalStatus('ready'); }
            return;
          }
        } catch { /* Try the alternate supported extension. */ }
      }
      if (active) setLocalStatus('missing');
    })();
    return () => { active = false; };
  }, [localAudioPath]);

  useEffect(() => {
    if (!audioId || localStatus !== 'missing' || !playerMount.current) return;
    setApiError('');
    setPlaybackSeconds(null);
    let player: YouTubePlayer | undefined;
    let active = true;
    let readyTimer: number | undefined;
    let progressTimer: number | undefined;
    let host: HTMLDivElement | null = null;
    let apiMount: HTMLDivElement | null = null;
    loadYouTubeApi().then((api) => {
      if (!active || !playerMount.current) return;
      // YouTube replaces its mount node with an iframe. Give it an imperative
      // child so React never tries to remove a node the API already replaced.
      host = playerMount.current;
      apiMount = document.createElement('div');
      host.appendChild(apiMount);
      player = new api.Player(apiMount, {
        videoId: audioId,
        playerVars: { origin: window.location.origin, rel: 0, playsinline: 1 },
        events: {
          onReady: (event) => {
            window.clearTimeout(readyTimer);
            event.target.getIframe().referrerPolicy = 'strict-origin-when-cross-origin';
            progressTimer = window.setInterval(() => {
              const state = event.target.getPlayerState();
              const seconds = event.target.getCurrentTime();
              if (import.meta.env.DEV && Number.isFinite(seconds)) {
                window.__diturkatPlaybackProbe = { title, videoId: audioId, state, currentTime: seconds, duration: event.target.getDuration() };
              }
              if (state === 1) {
                if (Number.isFinite(seconds) && seconds >= 0) setPlaybackSeconds(seconds);
              }
            }, 1000);
          },
          onStateChange: (event) => {
            if (event.data === 1) {
              const seconds = event.target.getCurrentTime();
              if (Number.isFinite(seconds) && seconds >= 0) setPlaybackSeconds(seconds);
            }
          },
          onError: (event) => {
            window.clearTimeout(readyTimer);
            setApiError(youtubeErrorText[event.data]?.[language] ?? (isEnglish ? `YouTube player error (${event.data}).` : `YouTube oynatıcı hatası (${event.data}).`));
          },
        },
      });
      readyTimer = window.setTimeout(() => setApiError(isEnglish ? 'The YouTube player could not load. Check your connection.' : 'YouTube oynatıcı yüklenemedi. Bağlantıyı kontrol edin.'), 12000);
    }).catch((reason: unknown) => {
      if (active) setApiError(isEnglish ? 'The YouTube player could not be initialized. Check your connection.' : reason instanceof Error ? reason.message : 'YouTube oynatıcısı başlatılamadı.');
    });
    return () => { active = false; window.clearTimeout(readyTimer); window.clearInterval(progressTimer); if (import.meta.env.DEV && window.__diturkatPlaybackProbe?.videoId === audioId) delete window.__diturkatPlaybackProbe; player?.destroy(); host?.replaceChildren(); };
  }, [audioId, localStatus]);

  const onLocalError = () => setLocalStatus('missing');
  return <section className="song-player-frame authorized-player" aria-label={isEnglish ? `${title} folk song player` : `${title} türkü oynatıcısı`}>
    <div className="song-player-heading">
      <div>
        <span className="story-kind">{isEnglish ? 'LISTEN TO THE SONG' : 'TÜRKÜYÜ DİNLE'}</span>
        <strong>{title}</strong>
        <small>{localStatus === 'checking' ? (isEnglish ? 'Checking for an authorized local recording…' : 'İzinli yerel kayıt aranıyor…') : localStatus === 'ready' ? (isEnglish ? 'Authorized recording hosted by the project.' : 'Proje içindeki izinli ses kaydı.') : audioId ? (isEnglish ? 'Official YouTube release · playback stays on YouTube.' : 'Resmî YouTube yayını · oynatma YouTube üzerinden yapılır.') : fallbackEmbedUrl ? `${fallbackProvider} · ${isEnglish ? 'platform preview' : 'platform önizlemesi'}` : (isEnglish ? 'No authorized embeddable recording is available yet.' : 'Bu eser için izinli, gömülebilir kayıt henüz hazır değil.')}</small>
      </div>
    </div>
    {localStatus === 'ready' ? <div className="local-audio-ready">
      <audio controls preload="metadata" src={localAudioUrl} onTimeUpdate={(event) => setPlaybackSeconds(event.currentTarget.currentTime)} onPlay={() => setPlaybackSeconds(0)} onError={onLocalError} />
      <small className="song-player-privacy">{isEnglish ? 'Authorized local recording · public/audio' : 'İzinli yerel kayıt · public/audio'}</small>
      {playbackSeconds !== null && <small className="song-player-privacy" role="status">{isEnglish ? 'Playback position' : 'Oynatma konumu'}: {formatPlaybackTime(playbackSeconds)}</small>}
    </div> : localStatus === 'checking' ? <div className="recording-unavailable" role="status"><FileAudio size={18} /><span><strong>{isEnglish ? 'Checking for a recording' : 'Kayıt aranıyor'}</strong><small>{isEnglish ? 'Checking for an authorized local file.' : 'İzinli yerel dosya kontrol ediliyor.'}</small></span></div> : audioId ? <div className="youtube-player-viewport" aria-label={`${title} · ${apiError && fallbackEmbedUrl ? fallbackProvider : 'YouTube'} ${isEnglish ? 'player' : 'oynatıcı'}`}>
      {apiError && fallbackEmbedUrl ? <iframe title={`${title} · ${fallbackProvider}`} src={fallbackEmbedUrl} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" loading="eager" /> : apiError && fallbackYoutubeId ? <iframe title={`${title} · ${isEnglish ? 'backup official YouTube recording' : 'yedek resmî YouTube kaydı'}`} src={`https://www.youtube.com/embed/${fallbackYoutubeId}?enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}&rel=0&playsinline=1`} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="eager" /> : <div ref={playerMount} />}
      {apiError && <p className="audio-file-error" role="status">{fallbackEmbedUrl ? `${apiError} ${fallbackProvider} ${isEnglish ? 'is shown as a backup player.' : 'yedek oynatıcı olarak gösteriliyor.'}` : fallbackYoutubeId ? `${apiError} · ${isEnglish ? 'backup YouTube recording opened in the player.' : 'yedek YouTube kaydı oynatıcıda açıldı.'}` : apiError} <a href={fallbackYoutubeId && fallbackYoutubeUrl ? fallbackYoutubeUrl : sourceUrl} target="_blank" rel="noopener noreferrer">{isEnglish ? 'Open on YouTube' : 'YouTube’da aç'}</a></p>}
      {playbackSeconds !== null && <p className="youtube-player-status" role="status">{isEnglish ? 'Playback position' : 'Oynatma konumu'}: {formatPlaybackTime(playbackSeconds)}</p>}
    </div> : fallbackEmbedUrl ? <div className="youtube-player-viewport" aria-label={`${title} · ${fallbackProvider} ${isEnglish ? 'player' : 'oynatıcı'}`}><iframe title={`${title} · ${fallbackProvider}`} src={fallbackEmbedUrl} referrerPolicy="strict-origin-when-cross-origin" allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" loading="eager" /><p className="youtube-player-status">{isEnglish ? 'This may be a platform preview; full-duration details are unavailable.' : 'Bu yayın platform önizlemesi olabilir; tam süre hesabına erişim yoktur.'}</p></div> : <div className="recording-unavailable" role="status"><FileAudio size={18} /><span><strong>{isEnglish ? 'Recording coming soon' : 'Kayıt yakında'}</strong><small>{isEnglish ? 'An authorized recording can be played here when available.' : 'İzinli ses kaydı hazır olunca burada çalınabilir.'}</small></span></div>}
  </section>;
}
