import { useEffect, useRef, useState, type HTMLAttributes } from 'react';
import assets from '../site/assets.json';
import { pauseOtherConceptPreviews } from '../site/concept-playback.mjs';
import type { MediaItem } from '../site/runtime';

export function VideoPreview({ item, ...props }: HTMLAttributes<HTMLDivElement> & { item: MediaItem }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const retryRef = useRef<HTMLButtonElement>(null);
  const nextFocus = useRef<'video' | 'retry' | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);
  const format = item.ratio === '9:16' ? 'portrait' : 'landscape';
  const poster = assets[item.image].at(-1)?.src;

  useEffect(() => {
    if (nextFocus.current === 'video' && playing) {
      nextFocus.current = null;
      videoRef.current?.focus({ preventScroll: true });
    } else if (nextFocus.current === 'retry' && failed) {
      nextFocus.current = null;
      retryRef.current?.focus({ preventScroll: true });
    }
  }, [playing, failed]);

  function showFailure() {
    if (document.activeElement === playRef.current || document.activeElement === videoRef.current) {
      nextFocus.current = 'retry';
    }
    setPlaying(false);
    setFailed(true);
  }

  function play() {
    void videoRef.current?.play().catch(error => {
      if (error?.name !== 'AbortError') showFailure();
    });
  }

  return (
    <div {...props}>
      <video
        ref={videoRef}
        data-concept-preview
        src={`/videos/demo-${item.image}-${format}.mp4`}
        poster={poster}
        controls={started}
        tabIndex={started ? 0 : -1}
        playsInline
        preload="none"
        aria-label={`${item.title} concept clip`}
        onPlay={event => {
          pauseOtherConceptPreviews(event.currentTarget, document.querySelectorAll<HTMLVideoElement>('video[data-concept-preview]'));
          if (document.activeElement === playRef.current || document.activeElement === retryRef.current) {
            nextFocus.current = 'video';
          }
          setFailed(false);
          setStarted(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={showFailure}
        onClick={event => {
          const video = event.currentTarget;
          const bounds = video.getBoundingClientRect();
          if (event.clientY > bounds.bottom - 48) return;
          if (video.paused) play();
          else video.pause();
        }}
      />
      {!playing && !failed && (
        <button ref={playRef} type="button" className="creative-project-play" aria-label={`Play ${item.title} concept clip`} onClick={play}>
          <span aria-hidden="true">▶</span>
        </button>
      )}
      {failed && <div className="creative-project-error" role="status">
        Video unavailable. <button ref={retryRef} type="button" onClick={() => { videoRef.current?.load(); play(); }}>Try again</button>
      </div>}
    </div>
  );
}
