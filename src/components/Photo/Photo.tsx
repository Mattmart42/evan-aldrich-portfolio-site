import styles from './Photo.module.css';

export type PhotoProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  className?: string;
};

export function Photo({
  src,
  alt,
  width,
  height,
  loading = 'lazy',
  decoding = 'async',
  className,
}: PhotoProps) {
  const classes = className ? `${styles.photo} ${className}` : styles.photo;

  return (
    <img
      className={classes}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding={decoding}
    />
  );
}
