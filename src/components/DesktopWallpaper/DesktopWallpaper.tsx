import { useId } from 'react';
import styles from './DesktopWallpaper.module.css';

export type WallpaperVariant = 'bliss-dither' | 'teal-classic' | 'dither-clouds';

export type DesktopWallpaperProps = {
  variant?: WallpaperVariant;
  showScanlines?: boolean;
  className?: string;
};

function BlissDitherSvg() {
  const uid = useId().replaceAll(':', '');
  const skyGradId = `sky-${uid}`;
  const hillSunId = `hill-sun-${uid}`;
  const hillMidId = `hill-mid-${uid}`;
  const hillDeepId = `hill-deep-${uid}`;
  const ditherId = `dither-${uid}`;
  const cloudGlowId = `cloud-glow-${uid}`;

  return (
    <svg
      className={styles.svg}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={skyGradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--wallpaper-sky-top)" />
          <stop offset="48%" stopColor="var(--wallpaper-sky-mid)" />
          <stop offset="76%" stopColor="var(--wallpaper-sky-horizon)" />
        </linearGradient>

        <linearGradient id={hillSunId} x1="0.2" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="var(--wallpaper-hill-sun)" />
          <stop offset="55%" stopColor="var(--wallpaper-hill-mid)" />
          <stop offset="100%" stopColor="var(--wallpaper-hill-deep)" />
        </linearGradient>

        <linearGradient id={hillMidId} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="var(--wallpaper-hill-mid)" />
          <stop offset="100%" stopColor="var(--wallpaper-hill-deep)" />
        </linearGradient>

        <linearGradient id={hillDeepId} x1="0.3" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="var(--wallpaper-hill-deep)" />
          <stop offset="100%" stopColor="var(--wallpaper-hill-foreground)" />
        </linearGradient>

        <linearGradient id={cloudGlowId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--wallpaper-cloud-bright)" stopOpacity="0.98" />
          <stop offset="75%" stopColor="var(--wallpaper-cloud-bright)" stopOpacity="0.92" />
          <stop offset="100%" stopColor="var(--wallpaper-cloud-shadow)" stopOpacity="0.88" />
        </linearGradient>

        {/* Subtle 4x4 Bayer-style pixel dither overlay for retro CRT/webcore feel */}
        <pattern id={ditherId} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect x="0" y="0" width="2" height="2" fill="var(--wallpaper-cloud-bright)" fillOpacity="0.14" />
          <rect x="4" y="4" width="2" height="2" fill="var(--wallpaper-cloud-bright)" fillOpacity="0.14" />
          <rect x="4" y="0" width="2" height="2" fill="var(--wallpaper-sky-top)" fillOpacity="0.10" />
          <rect x="0" y="4" width="2" height="2" fill="var(--wallpaper-sky-top)" fillOpacity="0.10" />
        </pattern>
      </defs>

      {/* Sky */}
      <rect width="1440" height="900" fill={`url(#${skyGradId})`} />
      <rect width="1440" height="620" fill={`url(#${ditherId})`} />

      {/* Wispy upper cloud streaks */}
      <g fill="var(--wallpaper-cloud-bright)" fillOpacity="0.32">
        <ellipse cx="420" cy="120" rx="220" ry="18" />
        <ellipse cx="520" cy="138" rx="160" ry="12" />
        <ellipse cx="960" cy="95" rx="190" ry="16" />
        <ellipse cx="1180" cy="175" rx="260" ry="22" />
      </g>

      {/* Sunlit cumulus cloud cluster — left */}
      <g fill={`url(#${cloudGlowId})`}>
        <ellipse cx="220" cy="275" rx="95" ry="42" />
        <ellipse cx="285" cy="240" rx="78" ry="52" />
        <ellipse cx="355" cy="270" rx="108" ry="46" />
        <ellipse cx="165" cy="292" rx="70" ry="30" />
      </g>
      <g fill="var(--wallpaper-cloud-shadow)" fillOpacity="0.55">
        <ellipse cx="255" cy="295" rx="150" ry="20" />
      </g>

      {/* Sunlit cumulus cloud cluster — center */}
      <g fill={`url(#${cloudGlowId})`}>
        <ellipse cx="690" cy="315" rx="88" ry="40" />
        <ellipse cx="760" cy="285" rx="72" ry="48" />
        <ellipse cx="835" cy="318" rx="94" ry="36" />
      </g>
      <g fill="var(--wallpaper-cloud-shadow)" fillOpacity="0.45">
        <ellipse cx="760" cy="336" rx="126" ry="16" />
      </g>

      {/* Sunlit cumulus cloud cluster — right */}
      <g fill={`url(#${cloudGlowId})`}>
        <ellipse cx="1095" cy="235" rx="115" ry="48" />
        <ellipse cx="1185" cy="198" rx="95" ry="62" />
        <ellipse cx="1290" cy="240" rx="120" ry="52" />
        <ellipse cx="1030" cy="260" rx="78" ry="32" />
      </g>
      <g fill="var(--wallpaper-cloud-shadow)" fillOpacity="0.5">
        <ellipse cx="1175" cy="268" rx="185" ry="22" />
      </g>

      {/* Low horizon haze clouds */}
      <g fill="var(--wallpaper-cloud-bright)" fillOpacity="0.62">
        <ellipse cx="120" cy="480" rx="170" ry="28" />
        <ellipse cx="520" cy="470" rx="220" ry="32" />
        <ellipse cx="990" cy="462" rx="210" ry="30" />
        <ellipse cx="1360" cy="478" rx="160" ry="26" />
      </g>

      {/* Distant blue-green horizon ridge */}
      <path
        d="M0 535 Q190 500 390 520 T820 508 Q1060 486 1250 510 T1440 500 L1440 900 L0 900 Z"
        fill="var(--wallpaper-ridge)"
        fillOpacity="0.55"
      />

      {/* Mid background rolling hill (right side) */}
      <path
        d="M520 620 Q840 505 1160 545 T1440 570 L1440 900 L520 900 Z"
        fill={`url(#${hillMidId})`}
      />

      {/* Main iconic sunlit Bliss hill */}
      <path
        d="M-80 610 C220 465 560 475 940 580 C1190 650 1350 675 1520 690 L1520 920 L-80 920 Z"
        fill={`url(#${hillSunId})`}
      />

      {/* Subtle sunlit contour highlight band along ridge */}
      <path
        d="M-40 606 C240 476 565 486 910 576 C710 522 390 502 -40 638 Z"
        fill="var(--wallpaper-hill-sun)"
        fillOpacity="0.45"
      />

      {/* Deep foreground rolling grass band */}
      <path
        d="M-40 770 C360 725 820 710 1480 760 L1480 920 L-40 920 Z"
        fill={`url(#${hillDeepId})`}
      />

      {/* Darkened lower edge grounding the taskbar */}
      <path
        d="M-40 838 C420 818 980 812 1480 842 L1480 920 L-40 920 Z"
        fill="var(--wallpaper-hill-foreground)"
        fillOpacity="0.65"
      />
    </svg>
  );
}

function DitherCloudsSvg() {
  const uid = useId().replaceAll(':', '');
  const ditherDenseId = `dither-dense-${uid}`;
  const ditherSparseId = `dither-sparse-${uid}`;
  const ditherEdgeId = `dither-edge-${uid}`;

  return (
    <svg
      className={styles.svg}
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id={ditherDenseId} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="var(--wallpaper-dither-blue)" />
          <rect x="0" y="0" width="2" height="2" fill="var(--wallpaper-dither-white)" />
          <rect x="4" y="4" width="2" height="2" fill="var(--wallpaper-dither-white)" />
        </pattern>

        <pattern id={ditherSparseId} width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="var(--wallpaper-dither-white)" />
          <rect x="0" y="0" width="2" height="2" fill="var(--wallpaper-dither-blue)" />
          <rect x="4" y="4" width="2" height="2" fill="var(--wallpaper-dither-blue)" />
        </pattern>

        <pattern id={ditherEdgeId} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="var(--wallpaper-dither-white)" />
          <rect x="0" y="0" width="2" height="2" fill="var(--wallpaper-dither-blue)" />
          <rect x="2" y="2" width="2" height="2" fill="var(--wallpaper-dither-blue)" />
        </pattern>
      </defs>

      <rect width="1440" height="900" fill="var(--wallpaper-dither-blue)" />
      <rect width="1440" height="520" fill={`url(#${ditherDenseId})`} />

      {/* Stylized 1-bit dithered cloud banks */}
      <g fill={`url(#${ditherEdgeId})`}>
        <ellipse cx="320" cy="430" rx="280" ry="125" />
        <ellipse cx="780" cy="490" rx="340" ry="135" />
        <ellipse cx="1220" cy="420" rx="290" ry="130" />
      </g>

      <g fill={`url(#${ditherSparseId})`}>
        <ellipse cx="300" cy="465" rx="240" ry="110" />
        <ellipse cx="560" cy="520" rx="210" ry="95" />
        <ellipse cx="820" cy="525" rx="290" ry="120" />
        <ellipse cx="1180" cy="460" rx="260" ry="115" />
      </g>

      <g fill="var(--wallpaper-dither-white)">
        <ellipse cx="290" cy="560" rx="300" ry="125" />
        <ellipse cx="760" cy="610" rx="380" ry="145" />
        <ellipse cx="1210" cy="565" rx="320" ry="130" />
      </g>

      <rect y="640" width="1440" height="260" fill={`url(#${ditherSparseId})`} />
    </svg>
  );
}

export function DesktopWallpaper({
  variant = 'bliss-dither',
  showScanlines = true,
  className,
}: DesktopWallpaperProps) {
  const rootClassName = className ? `${styles.root} ${className}` : styles.root;

  return (
    <div className={rootClassName} data-variant={variant} aria-hidden="true">
      {variant === 'bliss-dither' && <BlissDitherSvg />}
      {variant === 'dither-clouds' && <DitherCloudsSvg />}
      {variant === 'teal-classic' && <div className={styles.tealSurface} />}

      {showScanlines && (
        <>
          <div className={styles.scanlines} />
          <div className={styles.pixelGrid} />
        </>
      )}
      <div className={styles.vignette} />
    </div>
  );
}
