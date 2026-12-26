import { useEffect, useRef, useState } from 'react';
import { ExternalLink, FileAudio, Play, Trash2 } from 'lucide-react';
import { useAuthorizedAudio } from './authorizedAudio';

type SongAudioPlayerProps = {
  songId: string;
  title: string;
  sourceUrl: string;
  videoId?: string;
};

export function SongAudioPlayer({ songId, title, sourceUrl, videoId }: SongAudioPlayerProps) {
  const { files, setFile, removeFile } = useAuthorizedAudio();
  const file = files.get(songId) ?? null;
  const [objectUrl, setObjectUrl] = useState('');
  const [error, setError] = useState('');
  const playerRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!file) { setObjectUrl(''); return; }
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const playSelected = async () => {
    if (!playerRef.current) return;
    setError('');
    try {
      await playerRef.current.play();
    } catch {
      setError('Tarayıcı oynatmayı başlatamadı. Oynatıcıdaki düğmeye yeniden bas.');
    }
  };

  return <section className="song-player-frame authorized-player" aria-label={`${title} türkü oynatıcısı`}>
    <div className="song-player-heading">
      <div>
        <span className="story-kind">TÜRKÜYÜ DİNLE</span>
        <strong>{title}</strong>
        <small>{videoId ? 'Yayıncı kanalındaki kayıt, sayfa içindeki YouTube oynatıcısında açılır.' : 'Bu eser için doğrulanmış tekil bir çevrim içi ses kaydı bulunamadı.'}</small>
      </div>
      <a className="text-link" href={videoId ? `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}` : sourceUrl} target="_blank" rel="noopener noreferrer">
        {videoId ? 'YouTube’da aç' : 'Repertuvar kaynağı'} <ExternalLink size={13} />
      </a>
    </div>

    {videoId ? <>
      <div className="youtube-player-viewport">
        <iframe
          title={`${title} · YouTube oynatıcı`}
          src={`https://www.youtube.com/embed/${encodeURIComponent(videoId)}?playsinline=1&hl=tr&rel=0`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
      <p className="youtube-player-status">Oynatmak için YouTube oynatıcısındaki düğmeye bas. Bir yayın kısıtı çıkarsa <a href={`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`} target="_blank" rel="noopener noreferrer">kaydı YouTube’da aç</a>.</p>
    </> : <div className="recording-unavailable" role="status">
      <FileAudio size={18} />
      <span><strong>Bu türkü için doğrulanmış yayın videosu bulunamadı.</strong><small>Repertuvar ve kayıt bilgisini kaynak bağlantısından inceleyebilirsin. İzinli bir ses dosyan varsa bu cihazda dinleyebilirsin.</small></span>
    </div>}

    <details className="local-audio-details">
      <summary>{file ? 'Seçtiğin izinli ses dosyası' : 'İzinli ses dosyan varsa bu cihazda dinle'}</summary>
      <div className="song-player-actions">
        {file && <button className="button button-primary local-play-button" type="button" onClick={playSelected}><Play size={15} fill="currentColor" /> Kaydı dinle</button>}
        <label className="audio-file-label"><FileAudio size={16} /> {file ? 'Başka kayıt seç' : 'Ses dosyası seç'}
          <input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac" onChange={(event) => {
            const selected = event.target.files?.[0];
            if (!selected) return;
            setError('');
            setFile(songId, selected);
            event.currentTarget.value = '';
          }} />
        </label>
        {file && <button className="button local-clear-button" type="button" onClick={() => { setError(''); removeFile(songId); }}><Trash2 size={14} /> Seçimi kaldır</button>}
      </div>
      <small className="song-player-privacy">Seçtiğin dosya yalnızca bu sekme açıkken cihazında tutulur; sunucuya yüklenmez.</small>
      {objectUrl && <audio ref={playerRef} key={objectUrl} controls preload="metadata" src={objectUrl} onError={() => setError('Bu ses dosyası tarayıcıda açılamadı. Başka bir desteklenen dosya seç.')} />}
      {error && <p role="alert">{error}</p>}
    </details>
  </section>;
}
