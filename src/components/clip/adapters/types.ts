import type { ClipSource, ImageRef } from '@/content/site';

export type ClipAdapterProps<TSource extends ClipSource = ClipSource> = {
  title: string;
  playLabel: string;
  source: TSource;
  poster?: ImageRef;
  onPlay?: () => void;
  onPause?: () => void;
  onEnd?: () => void;
};
