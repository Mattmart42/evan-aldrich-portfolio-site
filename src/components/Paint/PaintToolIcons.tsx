export type PaintToolIconProps = {
  index: number;
  className?: string;
};

export function PaintToolIcon({ index, className }: PaintToolIconProps) {
  switch (index) {
    case 0: // Free-Form Select (dashed star)
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <polygon
            points="8,1 10,6 15,6 11,9 12,14 8,11 4,14 5,9 1,6 6,6"
            fill="none"
            stroke="var(--win-dark-shadow)"
            strokeWidth="1"
            strokeDasharray="2 1"
          />
        </svg>
      );
    case 1: // Select (dashed rectangle)
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect
            x="2"
            y="3"
            width="12"
            height="10"
            fill="none"
            stroke="var(--win-dark-shadow)"
            strokeWidth="1"
            strokeDasharray="2 1"
          />
        </svg>
      );
    case 2: // Eraser
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="6" width="8" height="6" fill="var(--win-dark-shadow)" />
          <rect x="5" y="7" width="6" height="4" fill="var(--win-flag-yellow)" />
          <rect x="5" y="9" width="6" height="2" fill="var(--win-highlight)" />
        </svg>
      );
    case 3: // Fill With Color (paint bucket)
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <polygon points="7,3 12,8 7,13 2,8" fill="var(--win-icon-cyan)" stroke="var(--win-dark-shadow)" strokeWidth="1" />
          <rect x="12" y="9" width="2" height="4" fill="var(--win-icon-cyan)" />
          <rect x="6" y="2" width="1" height="5" fill="var(--win-dark-shadow)" />
        </svg>
      );
    case 4: // Pick Color (eyedropper)
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <line x1="3" y1="13" x2="11" y2="5" stroke="var(--win-dark-shadow)" strokeWidth="2" />
          <line x1="4" y1="12" x2="9" y2="7" stroke="var(--win-icon-cyan)" strokeWidth="1" />
          <rect x="10" y="2" width="4" height="4" fill="var(--win-dark-shadow)" />
        </svg>
      );
    case 5: // Magnifier
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="4" fill="var(--win-highlight)" stroke="var(--win-dark-shadow)" strokeWidth="1.2" />
          <line x1="9.5" y1="9.5" x2="14" y2="14" stroke="var(--win-flag-blue)" strokeWidth="2" />
        </svg>
      );
    case 6: // Pencil
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <polygon points="2,14 3,10 11,2 14,5 6,13" fill="var(--win-icon-folder)" stroke="var(--win-dark-shadow)" strokeWidth="1" />
          <polygon points="2,14 3,11 5,13" fill="var(--win-highlight)" stroke="var(--win-dark-shadow)" strokeWidth="0.7" />
          <rect x="2" y="13" width="1" height="1" fill="var(--win-dark-shadow)" />
        </svg>
      );
    case 7: // Brush
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="6" y="2" width="4" height="6" fill="var(--win-icon-folder-shade)" stroke="var(--win-dark-shadow)" strokeWidth="1" />
          <rect x="4" y="8" width="8" height="2" fill="var(--win-shadow)" stroke="var(--win-dark-shadow)" strokeWidth="1" />
          <rect x="4" y="10" width="8" height="4" fill="var(--win-icon-folder)" stroke="var(--win-dark-shadow)" strokeWidth="1" />
          <rect x="6" y="11" width="1" height="3" fill="var(--win-dark-shadow)" />
          <rect x="9" y="11" width="1" height="3" fill="var(--win-dark-shadow)" />
        </svg>
      );
    case 8: // Airbrush
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="5" width="6" height="8" fill="var(--win-flag-blue)" stroke="var(--win-dark-shadow)" strokeWidth="1" />
          <rect x="6" y="4" width="3" height="2" fill="var(--win-dark-shadow)" />
          <rect x="2" y="2" width="1" height="1" fill="var(--win-dark-shadow)" />
          <rect x="4" y="3" width="1" height="1" fill="var(--win-dark-shadow)" />
          <rect x="2" y="5" width="1" height="1" fill="var(--win-dark-shadow)" />
          <rect x="3" y="7" width="1" height="1" fill="var(--win-dark-shadow)" />
        </svg>
      );
    case 9: // Text
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <text
            x="8"
            y="13"
            textAnchor="middle"
            fill="var(--win-dark-shadow)"
            fontFamily="Georgia, serif"
            fontSize="13"
            fontWeight="700"
          >
            A
          </text>
        </svg>
      );
    case 10: // Line
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <line x1="2" y1="2" x2="14" y2="14" stroke="var(--win-dark-shadow)" strokeWidth="1.5" />
        </svg>
      );
    case 11: // Curve
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <path d="M4,2 C11,4 5,11 12,14" fill="none" stroke="var(--win-dark-shadow)" strokeWidth="1.5" />
        </svg>
      );
    case 12: // Rectangle
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" fill="none" stroke="var(--win-dark-shadow)" strokeWidth="1.5" />
        </svg>
      );
    case 13: // Polygon
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <polygon
            points="3,13 5,3 12,3 9,9 14,9 12,13"
            fill="none"
            stroke="var(--win-dark-shadow)"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 14: // Ellipse
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <ellipse cx="8" cy="8" rx="6" ry="4" fill="none" stroke="var(--win-dark-shadow)" strokeWidth="1.5" />
        </svg>
      );
    default: // Rounded Rectangle
      return (
        <svg className={className} viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="3" ry="3" fill="none" stroke="var(--win-dark-shadow)" strokeWidth="1.5" />
        </svg>
      );
  }
}
