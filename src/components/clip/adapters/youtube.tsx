import { useEffect, useId, useRef, useState, type SyntheticEvent } from 'react';
import type { YouTubeClipSource } from '@/content/site';
import { clipCoordinator } from '../clipCoordinator';
import { loadYouTubeIframeApi, YT_PLAYER_STATE, type YTPlayerInstance } from '../youtubeApi';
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
    enablejsapi: '1',
  });
  if (typeof window !== 'undefined' && window.location.origin) {
    params.set('origin', window.location.origin);
  }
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
  onPlay,
  onPause,
  onEnd,
}: ClipAdapterProps<YouTubeClipSource>) {
  const instanceId = useId();
  const [isActivated, setIsActivated] = useState(false);
  const [useFallbackThumb, setUseFallbackThumb] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const callbacksRef = useRef({ onPlay, onPause, onEnd });
  useEffect(() => {
    callbacksRef.current = { onPlay, onPause, onEnd };
  }, [onPlay, onPause, onEnd]);

  useEffect(() => {
    if (!isActivated || !iframeRef.current) return;

    let disposed = false;
    const iframeEl = iframeRef.current;

    const controller = {
      id: instanceId,
      pause: () => {
        playerRef.current?.pauseVideo?.();
      },
    };

    // Optimistically claim active slot & duck on activation while API loads.
    clipCoordinator.notifyPlay(controller);
    callbacksRef.current.onPlay?.();

    loadYouTubeIframeApi()
      .then((YT) => {
        if (disposed || !iframeEl.isConnected) return;

        playerRef.current = new YT.Player(iframeEl, {
          events: {
            onStateChange: (event) => {
              if (disposed) return;
              switch (event.data) {
                case YT_PLAYER_STATE.PLAYING:
                  clipCoordinator.notifyPlay(controller);
                  callbacksRef.current.onPlay?.();
                  break;
                case YT_PLAYER_STATE.PAUSED:
                  clipCoordinator.notifyInactive(instanceId);
                  callbacksRef.current.onPause?.();
                  break;
                case YT_PLAYER_STATE.ENDED:
                  clipCoordinator.notifyInactive(instanceId);
                  callbacksRef.current.onEnd?.();
                  break;
                default:
                  break;
              }
            },
          },
        });
      })
      .catch(() => {
        // Fallback: iframe still plays natively even if YT IFrame API script is blocked.
      });

    return () => {
      disposed = true;
      clipCoordinator.notifyInactive(instanceId);
      playerRef.current?.destroy?.();
      playerRef.current = null;
    };
  }, [isActivated, instanceId]);

  if (isActivated) {
    return (
      <iframe
        ref={iframeRef}
        id={instanceId}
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
