import { useState, type SyntheticEvent } from 'react';
import type { YouTubeClipSource } from '@/content/site';
import type { ClipAdapterProps } from './types';
import styles from '../ClipPlayer.module.css';

const YOUTUBE_EMBED_ORIGIN = 'https://www.youtube-nocookie.com/embed/';
const YOUTUBE_THUMB_ORIGIN = 'https://i.ytimg.com/vi/';
const MAXRES_PLACEHOLDER_WIDTH = 120;

function getYouTubeThumbnailUrl(videoId: string, quality: 'maxresdefault' | 'hqdefault'): string {
  return `${YOUTUBE_THUMB_ORIGIN}${encodeURIComponent(videoId)}/${quality}.jpg`;
}

function getYouTubeEmbedUrl(source: YouTubeClipSource): string {
  const params = new URLSearchParams({
    autoplay: '1',
    rel: '0',
    playsinline: '1',
  });
  if (typeof source.start === 'number' && source.start > 0) {
    params.set('start', String(Math.floor(source.start)));
  }
  return `${YOUTUBE_EMBED_ORIGIN}${encodeURIComponent(source.videoId)}?${params.toString()}`;
}

export function YouTubeAdapter({
  title,
  playLabel,
  source,
  poster,
}: ClipAdapterProps<YouTubeClipSource>) {
  const [isActivated, setIsActivated] = useState(false);
  const [useFallbackThumb, setUseFallbackThumb] = useState(false);

  if (isActivated) {
    return (
      <iframe
        className={styles.frame}
        src={getYouTubeEmbedUrl(source)}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }

  const posterSrc = poster
    ? poster.src
    : getYouTubeThumbnailUrl(source.videoId, useFallbackThumb ? 'hqdefault' : 'maxresdefault');

  const handleImageError = () => {
    if (!poster && !useFallbackThumb) {
      setUseFallbackThumb(true);
    }
  };

  // YouTube returns a 120x90 grey placeholder when maxresdefault does not exist.
  const handleImageLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    if (!poster && !useFallbackThumb && event.currentTarget.naturalWidth <= MAXRES_PLACEHOLDER_WIDTH) {
      setUseFallbackThumb(true);
    }
  };

  return (
    <button
      type="button"
      className={styles.facadeButton}
      aria-label={playLabel}
      onClick={() => setIsActivated(true)}
    >
      <img
        className={styles.poster}
        src={posterSrc}
        alt={poster?.alt ?? ''}
        width={poster?.width ?? 1280}
        height={poster?.height ?? 720}
        loading="lazy"
        decoding="async"
        onError={handleImageError}
        onLoad={handleImageLoad}
      />
      <span className={styles.playGlyph} aria-hidden="true">
        <svg className={styles.playIcon} viewBox="0 0 24 24" fill="currentColor">
          <polygon points="7,5 20,12 7,19" />
        </svg>
      </span>
    </button>
  );
}
