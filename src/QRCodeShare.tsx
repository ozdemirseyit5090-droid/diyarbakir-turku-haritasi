import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, ExternalLink, QrCode } from 'lucide-react';

export function QRCodeShare({ kind, id, title }: { kind: 'durak' | 'turku'; id: string; title: string }) {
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
    <aside className="qr-share" aria-label={`${title} için QR bağlantısı`}>
      <div className="qr-share-image">
        {!localPreview && image ? <img src={image} alt={`${title} hikâyesini açan QR kod`} /> : <QrCode size={24} aria-hidden="true" />}
      </div>
      <div className="qr-share-copy">
        <span className="story-kind">YERİNDE KEŞFET · QR REHBER</span>
        <strong>{kind === 'durak' ? 'Durağın hikâyesini paylaş' : 'Türkü anlatısını paylaş'}</strong>
        <p>Kodu telefonla taratınca {title} sayfası; anlatı, kaynaklar ve varsa dinleme bağlantısıyla açılır.</p>
        {localPreview
          ? <p className="qr-preview-note">Yerel önizleme. QR, yayımlanmış HTTPS adresinde açıldığında üretilecek; bu ekrandan baskı alma.</p>
          : href && <>
            <a href={href} target="_blank" rel="noopener noreferrer">Kalıcı bağlantıyı aç <ExternalLink size={12} /></a>
            {image && <div className="qr-downloads" aria-label="QR kodu indir">
              <a href={image} download={`diyarbakir-turku-atlasi-${kind}-${id}.png`}><Download size={12} /> PNG indir</a>
              {svg && <a href={`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`} download={`diyarbakir-turku-atlasi-${kind}-${id}.svg`}><Download size={12} /> SVG indir</a>}
            </div>}
          </>}
      </div>
    </aside>
  );
}
