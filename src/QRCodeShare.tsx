import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { ExternalLink, QrCode } from 'lucide-react';

export function QRCodeShare({ kind, id, title }: { kind: 'durak' | 'turku'; id: string; title: string }) {
  const [image, setImage] = useState('');
  const [href, setHref] = useState('');

  useEffect(() => {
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
    return () => { cancelled = true; };
  }, [kind, id]);

  return (
    <aside className="qr-share" aria-label={`${title} için QR bağlantısı`}>
      <div className="qr-share-image">
        {image ? <img src={image} alt={`${title} hikâyesini açan QR kod`} /> : <QrCode size={24} aria-hidden="true" />}
      </div>
      <div className="qr-share-copy">
        <span className="story-kind">YERİNDE KEŞFET · QR REHBER</span>
        <strong>{kind === 'durak' ? 'Durağın hikâyesini paylaş' : 'Türkü anlatısını paylaş'}</strong>
        <p>Kodu telefonla taratınca {title} sayfası; anlatı, kaynaklar ve varsa dinleme bağlantısıyla açılır.</p>
        {href && <a href={href} target="_blank" rel="noopener noreferrer">Kalıcı bağlantıyı aç <ExternalLink size={12} /></a>}
      </div>
    </aside>
  );
}
