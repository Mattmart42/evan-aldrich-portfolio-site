import type { KeyboardEvent, MouseEvent } from 'react';
import type { DesktopShortcut } from '@/content/site';
import { DesktopIconArt } from './DesktopIconArt';
import styles from './DesktopIcons.module.css';

export type DesktopIconsProps = {
  items: DesktopShortcut[];
  ariaLabel: string;
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
  onOpen?: (id: string) => void;
};

export function DesktopIcons({
  items,
  ariaLabel,
  selectedId = null,
  onSelect,
  onOpen,
}: DesktopIconsProps) {
  const handleItemClick = (event: MouseEvent<HTMLButtonElement>, id: string) => {
    event.stopPropagation();
    onSelect?.(id);
  };

  const handleItemDoubleClick = (event: MouseEvent<HTMLButtonElement>, id: string) => {
    event.stopPropagation();
    onOpen?.(id);
  };

  const handleItemKeyDown = (event: KeyboardEvent<HTMLButtonElement>, id: string) => {
    if (event.key === 'Escape') {
      event.stopPropagation();
      onSelect?.(null);
    } else if (event.key === 'Enter' && onOpen) {
      event.preventDefault();
      onOpen(id);
    }
  };

  return (
    <ul className={styles.grid} aria-label={ariaLabel}>
      {items.map((item) => {
        const isSelected = item.id === selectedId;
        const buttonClassName = isSelected ? `${styles.item} ${styles.selected}` : styles.item;

        return (
          <li key={item.id} className={styles.cell}>
            <button
              type="button"
              className={buttonClassName}
              aria-pressed={isSelected}
              onClick={(event) => handleItemClick(event, item.id)}
              onDoubleClick={(event) => handleItemDoubleClick(event, item.id)}
              onKeyDown={(event) => handleItemKeyDown(event, item.id)}
            >
              <DesktopIconArt name={item.icon} className={styles.icon} />
              <span className={styles.label}>{item.label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
