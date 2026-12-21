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

type FolderPathLayer = {
  key: string;
  fill: string;
  d: string;
};

function buildFolderPaths(grid: readonly string[]): FolderPathLayer[] {
  const segmentsByKey: Record<string, string[]> = {};
  for (const key of Object.keys(FOLDER_COLOR_TOKENS)) {
    segmentsByKey[key] = [];
  }

  for (let y = 0; y < grid.length; y++) {
    const row = grid[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch !== '.' && segmentsByKey[ch]) {
        let end = x + 1;
        while (end < row.length && row[end] === ch) {
          end++;
        }
        const run = end - x;
        segmentsByKey[ch].push(`M${x} ${y}h${run}v1h-${run}z`);
        x = end;
      } else {
        x++;
      }
    }
  }

  const layers: FolderPathLayer[] = [];
  for (const [key, fill] of Object.entries(FOLDER_COLOR_TOKENS)) {
    const d = segmentsByKey[key].join('');
    if (d) {
      layers.push({ key, fill, d });
    }
  }
  return layers;
}

const FOLDER_PATHS = buildFolderPaths(FOLDER_PIXEL_GRID);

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
