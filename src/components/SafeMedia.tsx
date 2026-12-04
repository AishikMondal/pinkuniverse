import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';
import { mediaSource } from '../lib/journey';
import { imageKitSrc, imageKitSrcSet } from '../data/gallery';
import type { Memory } from '../data/memories';

export function MemoryPhoto({ memory, className = '', sizes = '(min-width: 1120px) 760px, (min-width: 900px) 60vw, 100vw', ambient = false }: { memory: Memory; className?: string; sizes?: string; ambient?: boolean }) {
  const url = mediaSource(memory.imageUrl, import.meta.env.BASE_URL);
  const imgRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>(url ? 'loading' : 'error');
  useEffect(() => {
    setStatus(url ? 'loading' : 'error');
    // A cached image can finish before this effect runs, so check for that case too.
    const img = imgRef.current;
    if (img?.complete && img.naturalWidth > 0) setStatus('ready');
  }, [url]);
  const alt = memory.alt && !memory.alt.startsWith('[') ? memory.alt : `Memory ${memory.id}`;

  return <div className={`memory-photo ${className} ${status === 'ready' ? 'loaded' : ''}`}>
    {status === 'loading' && <span className="photo-skeleton" aria-hidden="true"/>}
    {url && status !== 'error' && <>
      {ambient && <span className="photo-ambient" aria-hidden="true" style={{ backgroundImage: `url("${imageKitSrc(memory, 64)}")` }}/>}
      <img
        ref={imgRef}
        src={imageKitSrc(memory, 800)}
        srcSet={imageKitSrcSet(memory) || undefined}
        sizes={sizes}
        width={memory.width}
        height={memory.height}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setStatus('ready')}
        onError={() => setStatus('error')}
      />
    </>}
    {status === 'error' && <div className="photo-placeholder" role="img" aria-label={`Photo ${memory.id} awaiting an image`}><span className="placeholder-orbit" aria-hidden="true">✧</span><span className="eyebrow">MEMORY / {String(memory.id).padStart(2, '0')}</span><span className="placeholder-caption">A little moment, waiting to be added.</span></div>}
  </div>;
}

// Playback position and sound preference survive scene changes, so returning to a
// chapter does not restart the clip from zero.
const playedClips = new Set<string>();
const clipPositions = new Map<string, number>();
const soundClips = new Set<string>();

// The illustration is always visible until actual video playback starts. A failed
// or unavailable clip never blocks navigation.
export function OptionalVideo({ path, fallback, label, replay = 0 }: { path: string; fallback: ReactNode; label: string; replay?: number }) {
  const reduced = useReducedMotion();
  const url = mediaSource(path, import.meta.env.BASE_URL);
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastReplay = useRef(replay);
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setActive(false); setPlaying(false); setEnded(false); setFailed(false);
    setMuted(!soundClips.has(url));
  }, [url]);

  useEffect(() => {
    if (!url || reduced || playedClips.has(url)) return;
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    setMuted(true);
    void video.play().catch(() => {/* Autoplay may be blocked; the gate below remains usable. */});
  }, [url, reduced]);

  useEffect(() => {
    if (replay === lastReplay.current) return;
    lastReplay.current = replay;
    const video = videoRef.current;
    if (!video) return;
    playedClips.delete(url);
    clipPositions.delete(url);
    video.currentTime = 0;
    setEnded(false);
    setActive(true);
    void video.play().catch(() => setActive(false));
  }, [replay, url]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const save = () => { if (video.currentTime > 0) clipPositions.set(url, video.currentTime); };
    video.addEventListener('timeupdate', save);
    return () => { save(); video.removeEventListener('timeupdate', save); };
  }, [url]);

  function begin(withSound: boolean) {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !withSound;
    setMuted(!withSound);
    if (withSound) soundClips.add(url);
    if (video.ended || video.currentTime >= video.duration) video.currentTime = 0;
    setActive(true);
    setEnded(false);
    void video.play().catch(() => setActive(false));
  }

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) begin(!muted);
    else video.pause();
  }

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
    if (!next) {
      soundClips.add(url);
      if (video.paused) void video.play().catch(() => {});
    } else {
      soundClips.delete(url);
    }
  }

  const showGate = Boolean(url) && !failed && !active;

  return <div className="media-frame" data-media-state={failed ? 'fallback' : playing ? 'playing' : active ? 'paused' : 'illustration'}>
    <div className="media-fallback" aria-hidden={active}>{fallback}</div>
    {url && !failed && <video
      ref={videoRef}
      className={`scene-video ${active ? 'visible' : ''}`}
      src={url}
      aria-label={label}
      aria-hidden={!active}
      tabIndex={active ? undefined : -1}
      muted={muted}
      playsInline
      controls
      preload="metadata"
      onLoadedMetadata={() => {
        const video = videoRef.current;
        if (!video || !playedClips.has(url)) return;
        const saved = clipPositions.get(url);
        if (saved && Number.isFinite(video.duration) && saved < video.duration - 0.5) video.currentTime = saved;
        setActive(true);
      }}
      onPlay={() => { setActive(true); setPlaying(true); setEnded(false); playedClips.add(url); }}
      onPlaying={() => { setActive(true); setPlaying(true); }}
      onPause={() => setPlaying(false)}
      onEnded={() => { setPlaying(false); setEnded(true); }}
      onError={() => { setFailed(true); setActive(false); setPlaying(false); }}
    />}
    {showGate && <div className="video-gate">
      <button type="button" className="video-play" onClick={() => begin(false)}>Play clip <span aria-hidden="true">▸</span></button>
      <button type="button" className="video-play sound" onClick={() => begin(true)}>Play with sound <span aria-hidden="true">♫</span></button>
    </div>}
    {active && !failed && <button type="button" className="video-sound" onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? 'Turn video sound on' : 'Mute video'}>{muted ? 'Sound on ♫' : 'Mute ♩'}</button>}
    {active && !failed && <button type="button" className="video-pause" onClick={togglePlay} aria-label={ended ? 'Replay clip' : playing ? 'Pause clip' : 'Play clip'}>{ended ? 'Replay ↻' : playing ? 'Pause Ⅱ' : 'Play ▸'}</button>}
    {failed && <p className="media-note" role="status">This clip is unavailable right now — showing the illustrated scene.</p>}
  </div>;
}
