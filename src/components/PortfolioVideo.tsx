import { useRef, useState } from 'react';
import { pauseOtherConceptPreviews } from '../site/concept-playback.mjs';

type Props = { item: { id: string; title: string; src?: string; poster?: string }; portrait: boolean };

export function PortfolioVideo({ item, portrait }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loading, setLoading] = useState(false);
  const base = `https://sharaf.bond/media/${item.id}`;
  const src = item.src || `${base}?v=web-v1`;
  const poster = item.poster || (item.src ? undefined : `${base}?poster=web-v1`);

  function play() {
    const player = video.current;
    if (!player) return;
    const retrying = failed;
    setFailed(false);
    setLoading(true);
    if (!player.getAttribute('src')) player.src = src;
    else if (retrying) player.load();
    setStarted(true);
    void player.play().catch(error => {
      if (error?.name !== 'AbortError') { setLoading(false); setFailed(true); }
    });
  }

  return <div className="creative-project-poster" data-portrait={portrait} aria-busy={loading}>
    {poster && <img className="portfolio-video-poster" src={poster} alt="" loading="lazy" decoding="async" />}
    <video ref={video} data-portfolio-video controls={started} playsInline preload="none"
      className={started ? 'portfolio-video-started' : 'portfolio-video-waiting'} aria-label={item.title}
      onPlay={event => pauseOtherConceptPreviews(event.currentTarget, document.querySelectorAll<HTMLVideoElement>('video[data-portfolio-video]'))}
      onPlaying={() => setLoading(false)} onWaiting={() => setLoading(true)}
      onPause={() => setLoading(false)} onError={() => { setLoading(false); setFailed(true); }} />
    {!started && !failed && <button type="button" className="creative-project-play" aria-label={`Play ${item.title}`} onClick={play}><span aria-hidden="true">▶</span></button>}
    {loading && !failed && <div className="portfolio-video-loading" role="status">Loading video…</div>}
    {failed && <div className="creative-project-error" role="status">Video unavailable. <button type="button" onClick={play}>Try again</button></div>}
  </div>;
}
