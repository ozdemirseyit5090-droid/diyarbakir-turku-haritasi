import { ExternalLink } from 'lucide-react';

/**
 * Keep the publisher's own player in the page. A plain iframe avoids relying on
 * the IFrame API's script callback (which can stall in privacy-restricted
 * browsers) and explicitly sends the site origin as the referrer YouTube uses
 * to identify embedded playback requests.
 */
export function YouTubePlayer({
  videoId,
  title,
  performer,
  sourceUrl,
}: {
  videoId: string;
  title: string;
  performer: string;
  sourceUrl: string;
}) {
  const origin = typeof window === 'undefined' ? '' : `&origin=${encodeURIComponent(window.location.origin)}`;
  const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&playsinline=1&rel=0${origin}`;

  return (
    <div className="song-player-frame" role="group" aria-label={`${title} YouTube oynatıcısı`}>
      <div className="youtube-player-viewport">
        <iframe
          title={`${title} — ${performer}`}
          src={embedUrl}
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <p className="youtube-player-status" aria-live="polite">
        Oynatıcı açılmazsa <a href={sourceUrl} target="_blank" rel="noopener noreferrer">YouTube’da dinle <ExternalLink size={11} /></a>
      </p>
    </div>
  );
}
