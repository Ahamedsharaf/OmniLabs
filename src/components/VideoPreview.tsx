import { useRef, useState, type HTMLAttributes } from 'react';
import assets from '../site/assets.json';
import type { MediaItem } from '../site/runtime';

export function VideoPreview({ item, ...props }: HTMLAttributes<HTMLDivElement> & { item: MediaItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const format = item.ratio === '9:16' ? 'portrait' : 'landscape';
  const poster = assets[item.image].at(-1)?.src;

  function play() {
    setFailed(false);
    void videoRef.current?.play().catch(() => setFailed(true));
  }

  return (
    <div {...props}>
      <video
        ref={videoRef}
        src={`/videos/demo-${item.image}-${format}.mp4`}
        poster={poster}
        controls={started}
        playsInline
        preload="none"
        aria-label={`${item.title} concept clip`}
        onPlay={() => { setStarted(true); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
        onClick={event => {
          const video = event.currentTarget;
          const bounds = video.getBoundingClientRect();
          if (event.clientY > bounds.bottom - 48) return;
          if (video.paused) play();
          else video.pause();
        }}
      />
      {!playing && !failed && (
        <button type="button" className="creative-project-play" aria-label={`Play ${item.title} concept clip`} onClick={play}>
          <span aria-hidden="true">▶</span>
        </button>
      )}
      {failed && <div className="creative-project-error" role="status">
        Video unavailable. <button type="button" onClick={() => { videoRef.current?.load(); play(); }}>Try again</button>
      </div>}
    </div>
  );
}
