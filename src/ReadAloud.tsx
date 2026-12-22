import { useEffect, useId, useState } from 'react';
import { Pause, Play } from 'lucide-react';

let activeNarrationId: string | null = null;

export function ReadAloud({ title, text }: { title: string; text: string }) {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState('');
  const id = useId();

  useEffect(() => () => {
    if (activeNarrationId === id && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      activeNarrationId = null;
    }
  }, [id]);

  const toggle = () => {
    if (!('speechSynthesis' in window) || typeof SpeechSynthesisUtterance === 'undefined') {
      setError('Bu tarayıcıda sesli okuma desteklenmiyor. Metni okuyabilir veya kaynak bağlantılarını açabilirsin.');
      return;
    }
    if (activeNarrationId === id && window.speechSynthesis.speaking) {
      window.speechSynthesis.cancel();
      activeNarrationId = null;
      setPlaying(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${title}. ${text}`);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.94;
    utterance.onend = () => { if (activeNarrationId === id) activeNarrationId = null; setPlaying(false); };
    utterance.onerror = (event) => {
      if (activeNarrationId === id) activeNarrationId = null;
      setPlaying(false);
      if (event.error !== 'canceled' && event.error !== 'interrupted') setError('Sesli okuma başlatılamadı; metin sayfada okunabilir.');
    };
    activeNarrationId = id;
    setError('');
    setPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  return <div className="read-aloud-wrap">
    <button className="read-aloud-button" type="button" onClick={toggle} aria-pressed={playing}>
      {playing ? <Pause size={14} /> : <Play size={14} />}
      {playing ? 'Sesli anlatımı durdur' : 'Sesli anlatımı dinle'}
    </button>
    <span className="read-aloud-note">Cihazın Türkçe sesli okuma motoru kullanılır.</span>
    {error && <span className="read-aloud-error" role="status">{error}</span>}
  </div>;
}
