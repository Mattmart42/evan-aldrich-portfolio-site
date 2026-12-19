export type TaskbarIconName =
  | 'start'
  | 'computer'
  | 'folder'
  | 'media'
  | 'document'
  | 'trophy'
  | 'mail';

export type TaskbarIconProps = {
  name: TaskbarIconName;
  className?: string;
};

export function TaskbarIcon({ name, className }: TaskbarIconProps) {
  switch (name) {
    case 'start':
      return (
        <svg
          className={className}
          viewBox="0 0 16 16"
          width="16"
          height="16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Classic 4-pane waving pixel flag */}
          <rect x="2" y="4" width="1" height="1" fill="var(--win-dark-shadow)" />
          <rect x="3" y="3" width="1" height="1" fill="var(--win-dark-shadow)" />
          <rect x="1" y="6" width="1" height="1" fill="var(--win-dark-shadow)" />
          <rect x="2" y="8" width="1" height="1" fill="var(--win-dark-shadow)" />
          <rect x="1" y="10" width="1" height="1" fill="var(--win-dark-shadow)" />
          <rect x="2" y="12" width="1" height="1" fill="var(--win-dark-shadow)" />
          <rect x="4" y="2" width="4" height="5" fill="var(--win-flag-red)" />
          <rect x="9" y="3" width="5" height="5" fill="var(--win-flag-green)" />
          <rect x="4" y="8" width="4" height="5" fill="var(--win-flag-blue)" />
          <rect x="9" y="9" width="5" height="5" fill="var(--win-flag-yellow)" />
          <rect x="8" y="2" width="1" height="12" fill="var(--win-dark-shadow)" />
          <rect x="4" y="7" width="10" height="1" fill="var(--win-dark-shadow)" />
        </svg>
      );

    case 'computer':
      return (
        <svg
          className={className}
          viewBox="0 0 16 16"
          width="16"
          height="16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="12" height="9" fill="var(--win-dark-shadow)" />
          <rect x="3" y="3" width="10" height="7" fill="var(--win-highlight)" />
          <rect x="4" y="4" width="8" height="5" fill="var(--win-accent)" />
          <rect x="6" y="11" width="4" height="2" fill="var(--win-shadow)" />
          <rect x="2" y="13" width="12" height="2" fill="var(--win-dark-shadow)" />
          <rect x="3" y="13" width="10" height="1" fill="var(--win-light)" />
          <rect x="11" y="13" width="1" height="1" fill="var(--win-flag-green)" />
        </svg>
      );

    case 'folder':
      return (
        <svg
          className={className}
          viewBox="0 0 16 16"
          width="16"
          height="16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="1" y="3" width="6" height="2" fill="var(--win-dark-shadow)" />
          <rect x="2" y="4" width="4" height="1" fill="var(--win-flag-yellow)" />
          <rect x="1" y="5" width="14" height="9" fill="var(--win-dark-shadow)" />
          <rect x="2" y="6" width="12" height="7" fill="var(--win-flag-yellow)" />
          <rect x="2" y="6" width="12" height="1" fill="var(--win-highlight)" />
          <rect x="2" y="12" width="12" height="1" fill="var(--win-shadow)" />
        </svg>
      );

    case 'media':
      return (
        <svg
          className={className}
          viewBox="0 0 16 16"
          width="16"
          height="16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="1" y="2" width="14" height="12" fill="var(--win-dark-shadow)" />
          <rect x="2" y="3" width="12" height="10" fill="var(--win-accent)" />
          <rect x="3" y="4" width="1" height="8" fill="var(--win-highlight)" />
          <rect x="12" y="4" width="1" height="8" fill="var(--win-highlight)" />
          <polygon points="6,5 11,8 6,11" fill="var(--win-flag-yellow)" />
        </svg>
      );

    case 'document':
      return (
        <svg
          className={className}
          viewBox="0 0 16 16"
          width="16"
          height="16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="3" y="1" width="10" height="14" fill="var(--win-dark-shadow)" />
          <rect x="4" y="2" width="8" height="12" fill="var(--win-highlight)" />
          <rect x="5" y="4" width="6" height="1" fill="var(--win-shadow)" />
          <rect x="5" y="6" width="6" height="1" fill="var(--win-shadow)" />
          <rect x="5" y="8" width="6" height="1" fill="var(--win-shadow)" />
          <rect x="5" y="10" width="4" height="1" fill="var(--win-accent)" />
        </svg>
      );

    case 'trophy':
      return (
        <svg
          className={className}
          viewBox="0 0 16 16"
          width="16"
          height="16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="4" y="2" width="8" height="7" fill="var(--win-dark-shadow)" />
          <rect x="5" y="3" width="6" height="5" fill="var(--win-flag-yellow)" />
          <rect x="2" y="3" width="2" height="3" fill="var(--win-flag-yellow)" />
          <rect x="12" y="3" width="2" height="3" fill="var(--win-flag-yellow)" />
          <rect x="7" y="9" width="2" height="3" fill="var(--win-dark-shadow)" />
          <rect x="4" y="12" width="8" height="2" fill="var(--win-dark-shadow)" />
          <rect x="5" y="12" width="6" height="1" fill="var(--win-flag-yellow)" />
        </svg>
      );

    case 'mail':
      return (
        <svg
          className={className}
          viewBox="0 0 16 16"
          width="16"
          height="16"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          <rect x="1" y="3" width="14" height="10" fill="var(--win-dark-shadow)" />
          <rect x="2" y="4" width="12" height="8" fill="var(--win-highlight)" />
          <polyline
            points="2,4 8,9 14,4"
            fill="none"
            stroke="var(--win-dark-shadow)"
            strokeWidth="1"
          />
          <rect x="2" y="11" width="12" height="1" fill="var(--win-light)" />
        </svg>
      );
  }
}
