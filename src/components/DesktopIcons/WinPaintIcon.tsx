import { buildPixelPaths } from './pixelGrid';

const PAINT_PIXEL_GRID: readonly string[] = [
  '.......BBBBBBBB.................',
  '.....BBSWWWWWWSBB...............',
  '....BWWWSYSYSYSSOB..............',
  '...BWSYSYSYSYSYSYOB...........B.',
  '..BWSYSYMMMMMMSYSYOB..........BB',
  '..BWYSYSYMMMMMMPYSOB..........BB',
  '.BSWSYSYMMMMMMMPSYSOB........BWB',
  '.BWSYSYSYPMMMMMMPSYOB.......BWBB',
  '.BWYSYSYSYPPMMMPPYSYOB......BBBB',
  '.BWSYSYSYSYSPPPPYSYSOB.....BBBB.',
  'BWSYSLGLSYSYSYSYSYSYSOB...BWB...',
  'BWYSLGLGLGYSYSYSYSYSYSOB.BWB....',
  'BWSYGLGLGLGYSYSYSYSYSYSOBWB.....',
  'BWYGLGLGLGGSYSYSYSYOOOSBUBB.....',
  'BWSGGLGLGGSYSYSYSYOBBBBUBDDB....',
  'BWYSGGGGGSYSYSYSYOB..BUBBDSOB...',
  'BWSYSYSYSYSYSYSYSOB.BUB.BSSSOB..',
  'BWYSYSYSRRRSYSYSYOBBUB..BSYSOB..',
  'BWSYSYSRRRRKSYSYSYOBB..BSYSYSOB.',
  '.BYSYSRRRRRKYSYSYSYOBBBSYSYSYOB.',
  '.BSYSYRRRRRRKYSYSYSYSYSYSYSYSOB.',
  '.BYSYSKRRRRRRKYSYSYSYSYSYSYSYOB.',
  '..BYSYSKRRRKKYSYSUUUSYSYSYSYSOB.',
  '..BWYSYSKKKSYSYUUUUUUNYSYSYSYOB.',
  '...BWYSYSYSYSYUUUUUUUUNYSYSYOOB.',
  '....BWYSYSYSYSUUUUUUUUNSYSYSOB..',
  '.....BWYSYSYSYNUUUUUNNSYSYSOOB..',
  '......BDYSYSYSYNNNNNYSYSYSOOB...',
  '.......BBOSYSYSYSYSYSYSOOOBB....',
  '.......BBBBBOOOOOOOOOOOBBB......',
  '......BB....BBBBBBBBBBB.........',
  '................................',
];

const PAINT_COLOR_TOKENS: Readonly<Record<string, string>> = {
  S: 'var(--win-paint-silver)',
  D: 'var(--win-paint-gray)',
  B: 'var(--win-dark-shadow)',
  W: 'var(--win-highlight)',
  Y: 'var(--win-paint-yellow)',
  O: 'var(--win-paint-olive)',
  U: 'var(--win-paint-blue)',
  N: 'var(--win-paint-navy)',
  M: 'var(--win-paint-magenta)',
  P: 'var(--win-paint-purple)',
  R: 'var(--win-paint-red)',
  K: 'var(--win-paint-crimson)',
  L: 'var(--win-paint-lime)',
  G: 'var(--win-paint-green)',
};

const PAINT_PATHS = buildPixelPaths(PAINT_PIXEL_GRID, PAINT_COLOR_TOKENS);

export type WinPaintIconProps = {
  className?: string;
  size?: number;
};

/** Pixel-perfect 32x32 recreation of the classic Windows Paint icon. */
export function WinPaintIcon({ className, size = 32 }: WinPaintIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {PAINT_PATHS.map(({ key, fill, d }) => (
        <path key={key} d={d} fill={fill} />
      ))}
    </svg>
  );
}
