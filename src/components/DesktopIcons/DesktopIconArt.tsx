import type { DesktopIconKind } from '@/content/site';

export type DesktopIconArtProps = {
  name: DesktopIconKind;
  className?: string;
};

export function DesktopIconArt({ name, className }: DesktopIconArtProps) {
  switch (name) {
    case 'computer':
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          width="32"
          height="32"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Monitor bezel */}
          <rect x="4" y="3" width="24" height="18" fill="var(--win-dark-shadow)" />
          <rect x="5" y="4" width="22" height="16" fill="var(--win-face)" />
          <rect x="5" y="4" width="22" height="1" fill="var(--win-highlight)" />
          <rect x="5" y="4" width="1" height="16" fill="var(--win-highlight)" />
          <rect x="26" y="5" width="1" height="15" fill="var(--win-shadow)" />
          <rect x="5" y="19" width="22" height="1" fill="var(--win-shadow)" />
          {/* Screen */}
          <rect x="7" y="6" width="18" height="11" fill="var(--win-dark-shadow)" />
          <rect x="8" y="7" width="16" height="9" fill="var(--win-accent)" />
          <rect x="10" y="9" width="6" height="3" fill="var(--win-highlight)" />
          <rect x="14" y="11" width="6" height="3" fill="var(--win-light)" />
          {/* Neck */}
          <rect x="12" y="21" width="8" height="2" fill="var(--win-dark-shadow)" />
          <rect x="13" y="21" width="6" height="2" fill="var(--win-shadow)" />
          {/* Base desktop unit */}
          <rect x="3" y="23" width="26" height="6" fill="var(--win-dark-shadow)" />
          <rect x="4" y="24" width="24" height="4" fill="var(--win-face)" />
          <rect x="4" y="24" width="24" height="1" fill="var(--win-highlight)" />
          <rect x="4" y="27" width="24" height="1" fill="var(--win-shadow)" />
          {/* Floppy slot & LED */}
          <rect x="17" y="25" width="8" height="1" fill="var(--win-dark-shadow)" />
          <rect x="6" y="25" width="2" height="2" fill="var(--win-flag-green)" />
        </svg>
      );

    case 'disc':
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          width="32"
          height="32"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* CD-ROM outer disc */}
          <rect x="11" y="3" width="10" height="2" fill="var(--win-dark-shadow)" />
          <rect x="8" y="5" width="3" height="2" fill="var(--win-dark-shadow)" />
          <rect x="21" y="5" width="3" height="2" fill="var(--win-dark-shadow)" />
          <rect x="6" y="7" width="2" height="3" fill="var(--win-dark-shadow)" />
          <rect x="24" y="7" width="2" height="3" fill="var(--win-dark-shadow)" />
          <rect x="4" y="10" width="2" height="10" fill="var(--win-dark-shadow)" />
          <rect x="26" y="10" width="2" height="10" fill="var(--win-dark-shadow)" />
          <rect x="6" y="20" width="2" height="3" fill="var(--win-dark-shadow)" />
          <rect x="24" y="20" width="2" height="3" fill="var(--win-dark-shadow)" />
          <rect x="8" y="23" width="3" height="2" fill="var(--win-dark-shadow)" />
          <rect x="21" y="23" width="3" height="2" fill="var(--win-dark-shadow)" />
          <rect x="11" y="25" width="10" height="2" fill="var(--win-dark-shadow)" />
          {/* Disc body */}
          <rect x="11" y="5" width="10" height="20" fill="var(--win-light)" />
          <rect x="8" y="7" width="16" height="16" fill="var(--win-light)" />
          <rect x="6" y="10" width="20" height="10" fill="var(--win-light)" />
          {/* Rainbow glint wedges */}
          <rect x="10" y="6" width="5" height="4" fill="var(--win-icon-cyan)" />
          <rect x="8" y="8" width="4" height="4" fill="var(--win-flag-green)" />
          <rect x="7" y="10" width="3" height="3" fill="var(--win-icon-folder)" />
          <rect x="18" y="18" width="5" height="4" fill="var(--win-icon-cyan)" />
          <rect x="20" y="16" width="4" height="4" fill="var(--win-icon-magenta)" />
          <rect x="16" y="20" width="4" height="4" fill="var(--win-flag-blue)" />
          <rect x="19" y="8" width="4" height="3" fill="var(--win-highlight)" />
          <rect x="9" y="19" width="4" height="3" fill="var(--win-highlight)" />
          {/* Center ring & spindle hole */}
          <rect x="13" y="12" width="6" height="6" fill="var(--win-shadow)" />
          <rect x="14" y="13" width="4" height="4" fill="var(--win-dark-shadow)" />
          <rect x="15" y="14" width="2" height="2" fill="var(--win-desktop-bg)" />
          {/* Bottom drive accent */}
          <rect x="2" y="24" width="16" height="5" fill="var(--win-dark-shadow)" />
          <rect x="3" y="25" width="14" height="3" fill="var(--win-face)" />
          <rect x="3" y="25" width="14" height="1" fill="var(--win-highlight)" />
          <rect x="5" y="26" width="2" height="1" fill="var(--win-flag-green)" />
        </svg>
      );

    case 'folder':
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          width="32"
          height="32"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Folder tab */}
          <rect x="3" y="6" width="11" height="4" fill="var(--win-dark-shadow)" />
          <rect x="4" y="7" width="9" height="3" fill="var(--win-icon-folder)" />
          <rect x="4" y="7" width="9" height="1" fill="var(--win-highlight)" />
          {/* Back sheet */}
          <rect x="3" y="9" width="25" height="17" fill="var(--win-dark-shadow)" />
          <rect x="4" y="10" width="23" height="15" fill="var(--win-icon-folder-shade)" />
          <rect x="4" y="10" width="23" height="1" fill="var(--win-icon-folder)" />
          {/* Paper peeking out */}
          <rect x="6" y="11" width="19" height="4" fill="var(--win-icon-paper)" />
          {/* Front flap */}
          <rect x="4" y="13" width="25" height="13" fill="var(--win-dark-shadow)" />
          <rect x="5" y="14" width="23" height="11" fill="var(--win-icon-folder)" />
          <rect x="5" y="14" width="23" height="1" fill="var(--win-highlight)" />
          <rect x="5" y="14" width="1" height="11" fill="var(--win-highlight)" />
          <rect x="5" y="24" width="23" height="1" fill="var(--win-icon-folder-shade)" />
          <rect x="27" y="15" width="1" height="10" fill="var(--win-icon-folder-shade)" />
        </svg>
      );

    case 'notepad':
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          width="32"
          height="32"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Spiral top */}
          <rect x="6" y="3" width="20" height="26" fill="var(--win-dark-shadow)" />
          <rect x="7" y="4" width="18" height="24" fill="var(--win-icon-paper)" />
          {/* Blue notepad header band */}
          <rect x="7" y="4" width="18" height="4" fill="var(--win-icon-cyan)" />
          <rect x="9" y="2" width="2" height="4" fill="var(--win-dark-shadow)" />
          <rect x="13" y="2" width="2" height="4" fill="var(--win-dark-shadow)" />
          <rect x="17" y="2" width="2" height="4" fill="var(--win-dark-shadow)" />
          <rect x="21" y="2" width="2" height="4" fill="var(--win-dark-shadow)" />
          {/* Ruled lines */}
          <rect x="10" y="11" width="12" height="1" fill="var(--win-shadow)" />
          <rect x="10" y="14" width="12" height="1" fill="var(--win-shadow)" />
          <rect x="10" y="17" width="12" height="1" fill="var(--win-shadow)" />
          <rect x="10" y="20" width="9" height="1" fill="var(--win-shadow)" />
          <rect x="10" y="23" width="7" height="1" fill="var(--win-accent)" />
          {/* Page edge shadow */}
          <rect x="24" y="8" width="1" height="20" fill="var(--win-light)" />
          <rect x="7" y="27" width="18" height="1" fill="var(--win-light)" />
        </svg>
      );

    case 'trophy':
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          width="32"
          height="32"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Handles */}
          <rect x="4" y="6" width="5" height="9" fill="var(--win-dark-shadow)" />
          <rect x="5" y="7" width="3" height="7" fill="var(--win-icon-folder)" />
          <rect x="6" y="8" width="2" height="5" fill="var(--win-desktop-bg)" />
          <rect x="23" y="6" width="5" height="9" fill="var(--win-dark-shadow)" />
          <rect x="24" y="7" width="3" height="7" fill="var(--win-icon-folder)" />
          <rect x="24" y="8" width="2" height="5" fill="var(--win-desktop-bg)" />
          {/* Cup body */}
          <rect x="8" y="4" width="16" height="13" fill="var(--win-dark-shadow)" />
          <rect x="9" y="5" width="14" height="11" fill="var(--win-icon-folder)" />
          <rect x="9" y="5" width="14" height="2" fill="var(--win-highlight)" />
          <rect x="10" y="7" width="3" height="8" fill="var(--win-highlight)" />
          <rect x="20" y="7" width="3" height="9" fill="var(--win-icon-folder-shade)" />
          {/* Taper bottom */}
          <rect x="10" y="17" width="12" height="3" fill="var(--win-dark-shadow)" />
          <rect x="11" y="17" width="10" height="2" fill="var(--win-icon-folder-shade)" />
          {/* Stem */}
          <rect x="13" y="20" width="6" height="4" fill="var(--win-dark-shadow)" />
          <rect x="14" y="20" width="4" height="4" fill="var(--win-icon-folder)" />
          {/* Pedestal */}
          <rect x="9" y="24" width="14" height="5" fill="var(--win-dark-shadow)" />
          <rect x="10" y="25" width="12" height="3" fill="var(--win-shadow)" />
          <rect x="11" y="26" width="10" height="1" fill="var(--win-icon-folder)" />
        </svg>
      );

    case 'paint':
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          width="32"
          height="32"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Palette outline & body */}
          <rect x="6" y="7" width="18" height="18" fill="var(--win-dark-shadow)" />
          <rect x="4" y="11" width="22" height="10" fill="var(--win-dark-shadow)" />
          <rect x="7" y="8" width="16" height="16" fill="var(--win-icon-folder)" />
          <rect x="5" y="12" width="20" height="8" fill="var(--win-icon-folder)" />
          <rect x="7" y="8" width="14" height="1" fill="var(--win-highlight)" />
          <rect x="7" y="23" width="15" height="1" fill="var(--win-icon-folder-shade)" />
          {/* Thumb hole */}
          <rect x="18" y="18" width="4" height="4" fill="var(--win-dark-shadow)" />
          <rect x="19" y="19" width="2" height="2" fill="var(--win-desktop-bg)" />
          {/* Paint dabs */}
          <rect x="8" y="11" width="4" height="3" fill="var(--win-flag-red)" />
          <rect x="13" y="9" width="4" height="3" fill="var(--win-flag-green)" />
          <rect x="7" y="16" width="4" height="3" fill="var(--win-flag-blue)" />
          <rect x="11" y="20" width="4" height="3" fill="var(--win-icon-magenta)" />
          {/* Paintbrush */}
          <rect x="26" y="4" width="2" height="3" fill="var(--win-dark-shadow)" />
          <rect x="24" y="7" width="2" height="3" fill="var(--win-dark-shadow)" />
          <rect x="22" y="10" width="2" height="3" fill="var(--win-dark-shadow)" />
          <rect x="20" y="13" width="2" height="3" fill="var(--win-shadow)" />
          <rect x="17" y="15" width="3" height="3" fill="var(--win-dark-shadow)" />
          <rect x="18" y="16" width="2" height="2" fill="var(--win-icon-cyan)" />
        </svg>
      );

    case 'mail':
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          width="32"
          height="32"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Envelope */}
          <rect x="2" y="7" width="28" height="18" fill="var(--win-dark-shadow)" />
          <rect x="3" y="8" width="26" height="16" fill="var(--win-icon-paper)" />
          <rect x="3" y="22" width="26" height="2" fill="var(--win-light)" />
          {/* Flap crease */}
          <polyline
            points="3,9 16,18 29,9"
            fill="none"
            stroke="var(--win-dark-shadow)"
            strokeWidth="2"
          />
          <polyline
            points="3,23 12,16"
            fill="none"
            stroke="var(--win-shadow)"
            strokeWidth="1"
          />
          <polyline
            points="29,23 20,16"
            fill="none"
            stroke="var(--win-shadow)"
            strokeWidth="1"
          />
          {/* Stamp */}
          <rect x="22" y="9" width="5" height="4" fill="var(--win-accent)" />
        </svg>
      );

    case 'recycle':
      return (
        <svg
          className={className}
          viewBox="0 0 32 32"
          width="32"
          height="32"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Rim */}
          <rect x="6" y="4" width="20" height="4" fill="var(--win-dark-shadow)" />
          <rect x="7" y="5" width="18" height="2" fill="var(--win-shadow)" />
          <rect x="8" y="5" width="16" height="1" fill="var(--win-light)" />
          {/* Crumpled paper poking out */}
          <rect x="10" y="2" width="5" height="3" fill="var(--win-icon-paper)" />
          <rect x="16" y="3" width="6" height="2" fill="var(--win-light)" />
          {/* Basket body */}
          <rect x="7" y="8" width="18" height="20" fill="var(--win-dark-shadow)" />
          <rect x="8" y="8" width="16" height="19" fill="var(--win-face)" />
          <rect x="8" y="8" width="3" height="19" fill="var(--win-highlight)" />
          <rect x="21" y="8" width="3" height="19" fill="var(--win-shadow)" />
          {/* Bottom rim */}
          <rect x="9" y="27" width="14" height="2" fill="var(--win-dark-shadow)" />
          <rect x="10" y="27" width="12" height="1" fill="var(--win-shadow)" />
          {/* Green recycling arrows */}
          <rect x="14" y="12" width="4" height="2" fill="var(--win-flag-green)" />
          <rect x="12" y="14" width="2" height="4" fill="var(--win-flag-green)" />
          <rect x="18" y="14" width="2" height="4" fill="var(--win-flag-green)" />
          <rect x="13" y="19" width="6" height="2" fill="var(--win-flag-green)" />
        </svg>
      );
  }
}
