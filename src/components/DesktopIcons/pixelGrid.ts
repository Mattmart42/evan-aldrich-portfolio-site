export type PixelPathLayer = {
  key: string;
  fill: string;
  d: string;
};

/** Merge contiguous horizontal runs per palette key into compact SVG path layers. */
export function buildPixelPaths(
  grid: readonly string[],
  colorTokens: Readonly<Record<string, string>>,
): PixelPathLayer[] {
  const segmentsByKey: Record<string, string[]> = {};
  for (const key of Object.keys(colorTokens)) {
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

  const layers: PixelPathLayer[] = [];
  for (const [key, fill] of Object.entries(colorTokens)) {
    const d = segmentsByKey[key].join('');
    if (d) {
      layers.push({ key, fill, d });
    }
  }
  return layers;
}
