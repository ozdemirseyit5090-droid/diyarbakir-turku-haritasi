import { useEffect, useState } from 'react';
import { ExternalLink, FileAudio } from 'lucide-react';

export function SongAudioPlayer({ title, sourceUrl }: { title: string; sourceUrl: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [objectUrl, setObjectUrl] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!file) { setObjectUrl(''); return; }
    const url = URL.createObjectURL(file);
    setObjectUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  return <div className="song-player-frame authorized-player" role="group" aria-label={`${title} dinleme seçenekleri`}>
    <a className="text-link" href={sourceUrl} target="_blank" rel="noopener noreferrer">Yayın kaynağını aç <ExternalLink size={13} /></a>
    <label className="audio-file-label"><FileAudio size={16} /> İzinli ses dosyanı seç
      <input type="file" accept="audio/*,.mp3,.wav,.m4a,.ogg,.flac" onChange={(event) => {
        const selected = event.target.files?.[0];
        if (!selected) return;
        setError('');
        setFile(selected);
      }} />
    </label>
    <small>Yalnızca kullanma iznin olan dosyayı seç. Dosya bu oturumda cihazında kalır.</small>
    {objectUrl && <audio key={objectUrl} controls src={objectUrl} onError={() => setError('Bu ses dosyası tarayıcıda açılamadı. Başka bir desteklenen dosya seç.')} />}
    {error && <p role="alert">{error}</p>}
  </div>;
}
