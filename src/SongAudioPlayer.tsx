import { useEffect, useRef, useState } from 'react';
import { ExternalLink, FileAudio, Play, Trash2 } from 'lucide-react';
import { useAuthorizedAudio } from './authorizedAudio';

export function SongAudioPlayer({ songId, title, sourceUrl, hasOnlineRecording }: { songId: string; title: string; sourceUrl: string; hasOnlineRecording: boolean }) {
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

  return <div className="song-player-frame authorized-player" role="group" aria-label={`${title} dinleme seçenekleri`}>
    <div className="song-player-heading">
      <div><strong>{title}</strong><small>{file ? 'Bu oturum için seçilmiş yerel kayıt' : hasOnlineRecording ? 'İzinli ses kaydını cihazından seçerek burada dinle' : 'Türkü Arşivi bu eser için ses kaydı listelemiyor. İzinli dosyan varsa cihazından seçebilirsin.'}</small></div>
      <a className="text-link" href={sourceUrl} target="_blank" rel="noopener noreferrer">{hasOnlineRecording ? 'Yayın kaynağı' : 'Repertuvar ve kayıt durumu'} <ExternalLink size={13} /></a>
    </div>
    <div className="song-player-actions">
      {file && <button className="button button-primary local-play-button" type="button" onClick={playSelected}><Play size={15} fill="currentColor" /> Kaydı dinle</button>}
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
    <small className="song-player-privacy">Dosya bu sekme açıkken cihazında tutulur. Dosya yüklenmez ve sayfayı yenileyince seçim temizlenir.</small>
    {objectUrl && <audio ref={playerRef} key={objectUrl} controls preload="metadata" src={objectUrl} onError={() => setError('Bu ses dosyası tarayıcıda açılamadı. Başka bir desteklenen dosya seç.')} />}
    {error && <p role="alert">{error}</p>}
  </div>;
}
