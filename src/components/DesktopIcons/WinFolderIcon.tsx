import { buildPixelPaths } from './pixelGrid';

const FOLDER_PIXEL_GRID: readonly string[] = [
  '................................',
  '................................',
  '................................',
  '.......GGGGGGGGG................',
  '......GWWWWWWWWWG...............',
  '.....GWYTYTYTYTYSG..............',
  '....GWYTYTYTYTYTYSG.............',
  '...GWYTYTYTYTYTYTYSGGGGGGGGGGG..',
  '...GWTYTYTYTYTYTYTYWWWWWWWWWWWB.',
  '...GWYTYTYTYTYTYTYTYTYTYTYTYTYOB',
  '...GWTYTYTYTYTYTYTYTYTYTYTYTYTOB',
  '...GWYTYTYTYTYTYTYTYTYTYTYTYTYOB',
  '.GGSSSSSSSSSSSSSSSSSSSSSSSSTYTOB',
  'GWWWWWWWWWWWWWWWWWWWWWWWWWWBGYOB',
  'GYTYTYTYTYTYTYTYTYTYTYTYTYTGBTOB',
  'GTYTYTYTYTYTYTYTYTYTYTYTYTYGBYOB',
  'GYTYTYTYTYTYTYTYTYTYTYTYTYTGBGOB',
  'GTYTYTYTYTYTYTYTYTYTYTYTYTYTBGOB',
  '.GTYTYTYTYTYTYTYTYTYTYTYTYTYGBOB',
  '.GYTYTYTYTYTYTYTYTYTYTYTYTYTGBOB',
  '.GTYTYTYTYTYTYTYTYTYTYTYTYTYSBOB',
  '.GYTYTYTYTYTYTYTYTYTYTYTYTYTYBOB',
  '..GYTYTYTYTYTYTYTYTYTYTYTYTYTGBB',
  '..GTYTYTYTYTYTYTYTYTYTYTYTYTYGBB',
  '..GYTYTYTYTYTYTYTYTYTYTYTYTYTSBB',
  '..GTYTYTYTYTYTYTYTYTYTYTYTYTYSBB',
  '...GTYTYTYTYTYTYTYTYTYTYTYTYTYOB',
  '...GYTYTYTYTYTYTYTYTYTYTYTYTYTOB',
  '...GOOOOOOOOOOOOOOOOOOOOOOOOOOOB',
  '....BBBBBBBBBBBBBBBBBBBBBBBBBBB.',
  '................................',
  '................................',
];

const FOLDER_COLOR_TOKENS: Readonly<Record<string, string>> = {
  Y: 'var(--win-folder-yellow)',
  T: 'var(--win-folder-tan)',
  O: 'var(--win-folder-olive)',
  G: 'var(--win-folder-outline)',
  S: 'var(--win-folder-silver)',
  W: 'var(--win-highlight)',
  B: 'var(--win-dark-shadow)',
};

const FOLDER_PATHS = buildPixelPaths(FOLDER_PIXEL_GRID, FOLDER_COLOR_TOKENS);

export type WinFolderIconProps = {
  className?: string;
  size?: number;
};

/** Pixel-perfect 32x32 recreation of the classic Windows folder icon. */
export function WinFolderIcon({ className, size = 32 }: WinFolderIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {FOLDER_PATHS.map(({ key, fill, d }) => (
        <path key={key} d={d} fill={fill} />
      ))}
    </svg>
  );
}
