import { buildPixelPaths } from './pixelGrid';

const RECYCLE_PIXEL_GRID: readonly string[] = [
  '............DDD..DD.............',
  '.........DDDWWWDDWD..DDD........',
  '......DDDWWWDDDWWWDDDWWWDD......',
  '....DDWWWDDDDWWWWWDWWWWWWWD.....',
  '...DWWDDDWWDWDWWWWDWWWDDWWD.....',
  '...DWDDDWWWDWDLWWWWDWDWWDWD.....',
  '...DWWDDWWWDWWDLWWWDLDWWWDD.....',
  '...DLLWWDDWDWWWDLWWDDWWWWWDDD...',
  '...DLLLLWWDDWWWWDLWDWWWWWWWDWDD.',
  '....DLLLLLWWDDWWDLDWWWWWWWLLLWWB',
  '....DLLLLLLLWWDDDLLDWWWWWLLLLWWB',
  '....DLLLLLLLLLWWDDLDWWLLLLWWWDDB',
  '....DLLLLLLLLLLLWWDDLLLWWWDDDDDB',
  '.....DLLLLLLLDGGLLWWWWWDDDDDDDB.',
  '.....DLLLLLLGGGGGLGLLDDDDDDDDDB.',
  '.....DLLGGGGLLLGGGGLLDDDDDDDDDB.',
  '.....DLLLGGGLLLLGGGLLDDDDDDDDDB.',
  '......DLGGGGLLLGGGGLLDDDDDDDDB..',
  '......DLGGLGLLLLLLLLLDDDDDDDDB..',
  '......DLGGLLLLLLLLGLLDDDDDDDDB..',
  '......DLGGLLLLGLLLGLLDDDDDDDDB..',
  '.......DLGDLLGGLLDGLLDDDDDDDB...',
  '.......DLLGLGGGGGGGLLDDDDDDDB...',
  '.......DLLLLDGGGGGLLLDDDDDDDB...',
  '.......DDDLLLDGLLLLLLDDDDDDDB...',
  '........BBDDLLDLLLLLLDDDDDDB....',
  '..........BBDDLLLLLLLDDDDDDB....',
  '............BBDDLLLLLDDDDDDB....',
  '..............BBDDLLLDDDDDDB....',
  '................BBDDLDDDDBB.....',
  '..................BBDDDBB.......',
  '....................BBB.........',
];

const RECYCLE_COLOR_TOKENS: Readonly<Record<string, string>> = {
  D: 'var(--win-recycle-gray)',
  L: 'var(--win-recycle-light)',
  G: 'var(--win-recycle-green)',
  W: 'var(--win-highlight)',
  B: 'var(--win-dark-shadow)',
};

const RECYCLE_PATHS = buildPixelPaths(RECYCLE_PIXEL_GRID, RECYCLE_COLOR_TOKENS);

export type WinRecycleIconProps = {
  className?: string;
  size?: number;
};

/** Pixel-perfect 32x32 recreation of the classic Windows Recycle Bin icon. */
export function WinRecycleIcon({ className, size = 32 }: WinRecycleIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {RECYCLE_PATHS.map(({ key, fill, d }) => (
        <path key={key} d={d} fill={fill} />
      ))}
    </svg>
  );
}
