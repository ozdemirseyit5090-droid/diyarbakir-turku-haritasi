import { useEffect, useId, useState } from 'react';
import { Pause, Play } from 'lucide-react';

let activeNarrationId: string | null = null;

export function ReadAloud({ title, text, language = 'tr' }: { title: string; text: string; language?: 'tr' | 'en' }) {
  const isEnglish = language === 'en';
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
      setError(isEnglish ? 'Read-aloud is not supported in this browser. You can read the text or open its source links.' : 'Bu tarayıcıda sesli okuma desteklenmiyor. Metni okuyabilir veya kaynak bağlantılarını açabilirsin.');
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
    utterance.lang = isEnglish ? 'en-US' : 'tr-TR';
    utterance.rate = 0.94;
    utterance.onend = () => { if (activeNarrationId === id) activeNarrationId = null; setPlaying(false); };
    utterance.onerror = (event) => {
      if (activeNarrationId === id) activeNarrationId = null;
      setPlaying(false);
      if (event.error !== 'canceled' && event.error !== 'interrupted') setError(isEnglish ? 'Read-aloud could not start; the text remains available on the page.' : 'Sesli okuma başlatılamadı; metin sayfada okunabilir.');
    };
    activeNarrationId = id;
    setError('');
    setPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  return <div className="read-aloud-wrap">
    <button className="read-aloud-button" type="button" onClick={toggle} aria-pressed={playing}>
      {playing ? <Pause size={14} /> : <Play size={14} />}
      {playing ? (isEnglish ? 'Stop reading aloud' : 'Sesli anlatımı durdur') : (isEnglish ? 'Listen to this text' : 'Sesli anlatımı dinle')}
    </button>
    <span className="read-aloud-note">{isEnglish ? 'Uses the device’s English text-to-speech voice.' : 'Cihazın Türkçe sesli okuma motoru kullanılır.'}</span>
    {error && <span className="read-aloud-error" role="status">{error}</span>}
  </div>;
}
