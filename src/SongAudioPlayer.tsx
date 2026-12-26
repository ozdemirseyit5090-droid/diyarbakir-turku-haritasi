import { useEffect, useState } from 'react';
import { ExternalLink, FileAudio, Trash2 } from 'lucide-react';
import { useAuthorizedAudio } from './authorizedAudio';

type SongAudioPlayerProps = {
  songId: string;
  title: string;
  sourceUrl: string;
  recordingAvailable: boolean;
};

export function SongAudioPlayer({ songId, title, sourceUrl, recordingAvailable }: SongAudioPlayerProps) {
  const { files, setFile, removeFile } = useAuthorizedAudio();
  const file = files.get(songId) ?? null;
  const [objectUrl, setObjectUrl] = useState('');
  const [error, setError] = useState('');
  const youtubeUrl = /(?:youtube\.com\/watch|youtu\.be\/)/i.test(sourceUrl);

  useEffect(() => {
    if (!file) { setObjectUrl(''); return; }
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return <section className="song-player-frame authorized-player" aria-label={`${title} türkü oynatıcısı`}>
    <div className="song-player-heading">
      <div>
        <span className="story-kind">TÜRKÜYÜ DİNLE</span>
        <strong>{title}</strong>
        <small>{file ? 'Seçtiğin kayıt bu cihazda açılır.' : recordingAvailable ? 'Yayıncıdaki kayıt sayfası açılır. İzinli ses dosyanı seçersen bu sayfada dinleyebilirsin.' : 'Kontrol edilen arşivde bu eser için ses kaydı bulunamadı.'}</small>
      </div>
      <a className="text-link" href={sourceUrl} target="_blank" rel="noopener noreferrer">
        {recordingAvailable ? youtubeUrl ? 'YouTube’da dinle' : 'Yayıncıda dinle' : 'Kayıt bilgisini gör'} <ExternalLink size={13} />
      </a>
    </div>

    {file ? <div className="local-audio-ready">
      <audio key={objectUrl} controls preload="metadata" src={objectUrl} onError={() => setError('Bu dosya tarayıcıda açılamadı. MP3, WAV, M4A veya OGG biçiminde başka bir kayıt seç.')} />
      <small className="song-player-privacy">{file.name} · Yalnızca bu sekmede kullanılır; siteye yüklenmez.</small>
    </div> : <div className="recording-unavailable" role="status">
      <FileAudio size={18} />
      <span><strong>{recordingAvailable ? 'Bu sayfada dinlemek için ses dosyası seç.' : 'Doğrulanmış bir ses kaydı listelenmiyor.'}</strong><small>{recordingAvailable ? 'Dosya bu cihazda açılır ve siteye yüklenmez.' : 'Repertuvar ve nota bilgisi kaynak sayfasında görülebilir.'}</small></span>
    </div>}

    <div className="song-player-actions">
      <label className="audio-file-label"><FileAudio size={16} /> {file ? 'Başka kayıt seç' : 'İzinli ses dosyası seç'}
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
    {error && <p className="audio-file-error" role="alert">{error}</p>}
  </section>;
}
