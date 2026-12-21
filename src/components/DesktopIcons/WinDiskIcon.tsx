import { buildPixelPaths } from './pixelGrid';

const DISK_PIXEL_GRID: readonly string[] = [
  '................DDDDDD..........',
  '.............DDDYYYSSSBBB.......',
  '...........DDDCCYYYSSSSSSBB.....',
  '..........DLLCCCYYYSSSSSSSSB....',
  '.........DLLLLCCCYYSSSSSSSSWB...',
  '........DSSLLLCCCYYSSSSSSSWSWB..',
  '........DCSSLLLCCYYSSSSSSWSWDB..',
  '.......DCCCSSLLCCYYSSSSSWSWDSDB.',
  '.......DSSCCSSLLCYYSSSSWSWDSDSB.',
  '......DSSSSSCSSLLDDDDSWSWDSDSDSB',
  '......DSSSSSSCSSDBBBBDWWDSDSDSDB',
  '......DSSSSSSSCDB....BDDSDSDSDSB',
  '......DSSSSSSSSDB....BDSSSSSSSSB',
  '......DDSDSDSDSDB....BDSSSSSSSSB',
  '......DSDSDSDSDDB....BDSSSSSSSSB',
  '......DDSDSDSDWSDBBBBDSSSSSSSSSB',
  '......DSDSDSDWSWSDDDDCSSSSSSSSSB',
  '...DDDDDSDSDWSWSSSSYSCCSSSSSSSB.',
  '..DSSSSDDSDWSWSSSSYYLSCCSSSSSSB.',
  '.DSSSSSSDDWSWSSSSSSYLSCCCSSSSB..',
  'DWWWWWWWDWSWSSSSSSYYLLSCCCSSSB..',
  'DWSSSSSSSDWSSSSSSSSYLLSCCCCSBB..',
  'DWSWWWWWWWDSSSSSSSYYYLLSCCCBDB..',
  'DWSDDDDDDDDDDSSSSSSYYLLS.BBDDB..',
  'DWSBBBBBBBBBBDDDSSYYYLBBBDDDDB..',
  'DWSWWWWWWWWWWWDBBBBBBBDDDSDDDB..',
  'DWSLLLSSSSSSSSSSSDDDDDDSSSDDDB..',
  'DWSGGGSSSSSSSSSSSSSSSSSSSSDDDB..',
  'DWSSSSSSSSSSSSSSSSSSSSSSSSDDB...',
  'DDDDDDDDDDDDDDDDDDDDDDDDDDDB....',
  '.BBBBBBBBBBBBBBBBBBBBBBBBBB.....',
  '................................',
];

const DISK_COLOR_TOKENS: Readonly<Record<string, string>> = {
  S: 'var(--win-face)',
  D: 'var(--win-disk-gray)',
  B: 'var(--win-dark-shadow)',
  W: 'var(--win-highlight)',
  C: 'var(--win-disk-cyan)',
  Y: 'var(--win-disk-yellow)',
  L: 'var(--win-disk-lime)',
  G: 'var(--win-disk-green)',
};

const DISK_PATHS = buildPixelPaths(DISK_PIXEL_GRID, DISK_COLOR_TOKENS);

export type WinDiskIconProps = {
  className?: string;
  size?: number;
};

/** Pixel-perfect 32x32 recreation of the classic Windows CD-ROM drive icon. */
export function WinDiskIcon({ className, size = 32 }: WinDiskIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {DISK_PATHS.map(({ key, fill, d }) => (
        <path key={key} d={d} fill={fill} />
      ))}
    </svg>
  );
}
