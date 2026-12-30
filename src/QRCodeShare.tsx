import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, ExternalLink, QrCode } from 'lucide-react';

export function QRCodeShare({ kind, id, title, language = 'tr' }: { kind: 'durak' | 'turku'; id: string; title: string; language?: 'tr' | 'en' }) {
  const isEnglish = language === 'en';
  const [image, setImage] = useState('');
  const [svg, setSvg] = useState('');
  const [href, setHref] = useState('');
  const localPreview = typeof window !== 'undefined' && (window.location.protocol === 'file:' || ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname));

  useEffect(() => {
    if (localPreview) {
      setHref('');
      setImage('');
      setSvg('');
      return;
    }
    const url = new URL(import.meta.env.BASE_URL, window.location.origin);
    url.hash = `${kind}/${encodeURIComponent(id)}`;
    const target = url.toString();
    let cancelled = false;
    setHref(target);
    QRCode.toDataURL(target, {
      width: 148,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: { dark: '#243d31', light: '#fffefa' },
    }).then((dataUrl) => { if (!cancelled) setImage(dataUrl); });
    QRCode.toString(target, {
      type: 'svg',
      width: 1024,
      margin: 2,
      errorCorrectionLevel: 'H',
      color: { dark: '#243d31', light: '#fffefa' },
    }).then((value) => { if (!cancelled) setSvg(value); });
    return () => { cancelled = true; };
  }, [kind, id, localPreview]);

  return (
    <aside className="qr-share" aria-label={isEnglish ? `QR link for ${title}` : `${title} için QR bağlantısı`}>
      <div className="qr-share-image">
        {!localPreview && image ? <img src={image} alt={isEnglish ? `QR code to open the ${title} page` : `${title} hikâyesini açan QR kod`} /> : <QrCode size={24} aria-hidden="true" />}
      </div>
      <div className="qr-share-copy">
        <span className="story-kind">{isEnglish ? 'EXPLORE ON SITE · QR GUIDE' : 'YERİNDE KEŞFET · QR REHBER'}</span>
        <strong>{kind === 'durak' ? (isEnglish ? 'Share this place’s story' : 'Durağın hikâyesini paylaş') : (isEnglish ? 'Share this song’s story' : 'Türkü anlatısını paylaş')}</strong>
        <p>{isEnglish ? `Scan the code to open the ${title} page with its story, sources and, when available, listening link.` : `Kodu telefonla taratınca ${title} sayfası; anlatı, kaynaklar ve varsa dinleme bağlantısıyla açılır.`}</p>
        {localPreview
          ? <p className="qr-preview-note">{isEnglish ? 'Local preview. The QR code is generated on the published HTTPS site; do not print this preview.' : 'Yerel önizleme. QR, yayımlanmış HTTPS adresinde açıldığında üretilecek; bu ekrandan baskı alma.'}</p>
          : href && <>
            <a href={href} target="_blank" rel="noopener noreferrer">{isEnglish ? 'Open permanent link' : 'Kalıcı bağlantıyı aç'} <ExternalLink size={12} /></a>
            {image && <div className="qr-downloads" aria-label={isEnglish ? 'Download QR code' : 'QR kodu indir'}>
              <a href={image} download={`diyarbakir-turku-atlasi-${kind}-${id}.png`}><Download size={12} /> {isEnglish ? 'Download PNG' : 'PNG indir'}</a>
              {svg && <a href={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`} download={`diyarbakir-turku-atlasi-${kind}-${id}.svg`}><Download size={12} /> {isEnglish ? 'Download SVG' : 'SVG indir'}</a>}
            </div>}
          </>}
      </div>
    </aside>
  );
}
