import { useRef, useState } from 'react';
import { pauseOtherConceptPreviews } from '../site/concept-playback.mjs';

type Props = { item: { id: string; title: string }; portrait: boolean };

export function PortfolioVideo({ item, portrait }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const base = `https://sharaf.bond/media/${item.id}`;

  function play() {
    const player = video.current;
    if (!player) return;
    setFailed(false);
    if (!player.src) player.src = `${base}?v=web-v1`;
    setStarted(true);
    void player.play().catch(() => setFailed(true));
  }

  return <div className="creative-project-poster" data-portrait={portrait}>
    <img className="portfolio-video-poster" src={`${base}?poster=web-v1`} alt="" loading="lazy" decoding="async" />
    <video ref={video} data-portfolio-video controls={started} playsInline preload="none"
      className={started ? 'portfolio-video-started' : 'portfolio-video-waiting'} aria-label={item.title}
      onPlay={event => pauseOtherConceptPreviews(event.currentTarget, document.querySelectorAll<HTMLVideoElement>('video[data-portfolio-video]'))}
      onError={() => setFailed(true)} />
    {!started && !failed && <button type="button" className="creative-project-play" aria-label={`Play ${item.title}`} onClick={play}><span aria-hidden="true">▶</span></button>}
    {failed && <div className="creative-project-error" role="status">Video unavailable. <button type="button" onClick={play}>Try again</button></div>}
  </div>;
}
