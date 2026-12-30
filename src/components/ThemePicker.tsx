import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ThemeThumb } from './art/ThemeArt';
import { FAMOUS_THEMES, getFamous, useFamous } from '../themes/famous';
import { THEMES, type ThemeId } from '../themes/themes';
import { useTheme } from '../themes/ThemeContext';

type ThemePickerProps = {
  onChange: (id: ThemeId, famous: boolean) => void;
  disabled?: boolean;
};

/** The gallery opens scrolled to the theme in use. */
const showCurrent = (tile: HTMLLIElement | null) => {
  const menu = tile?.parentElement;
  if (tile && menu) menu.scrollTop = tile.offsetTop - (menu.clientHeight - tile.offsetHeight) / 2;
};

/**
 * "Тема" button in the header with a drop-down gallery of all themes.
 * Where the local folder with well-known pictures exists, the gallery has two folders.
 */
export function ThemePicker({ onChange, disabled = false }: ThemePickerProps) {
  const theme = useTheme();
  const isFamous = useFamous() !== null;
  const [open, setOpen] = useState(false);
  const [showFamous, setShowFamous] = useState(isFamous);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const choose = (id: ThemeId) => {
    onChange(id, showFamous);
    setOpen(false);
  };

  return (
    <div className="theme-picker" ref={root}>
      <button
        type="button"
        className="btn-secondary"
        onClick={() => {
          setShowFamous(isFamous);
          setOpen((v) => !v);
        }}
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {theme.icon} Тема
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            className="theme-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            {FAMOUS_THEMES.length > 0 && (
              <>
                <div className="theme-folders">
                  <button type="button" aria-pressed={!showFamous} onClick={() => setShowFamous(false)}>
                    📁 Намальовані · {THEMES.length}
                  </button>
                  <button type="button" aria-pressed={showFamous} onClick={() => setShowFamous(true)}>
                    📁 Відомі · {FAMOUS_THEMES.length}
                  </button>
                </div>
                {showFamous && (
                  <p className="theme-folders-note muted">Лише на цьому комп&apos;ютері: на сайт ця папка не потрапляє.</p>
                )}
              </>
            )}
            <ul className="theme-menu-list" role="menu" aria-label="Тема" key={String(showFamous)}>
              {(showFamous ? FAMOUS_THEMES : THEMES).map((t) => {
                const current = t.id === theme.id && showFamous === isFamous;
                return (
                  <li key={t.id} role="none" ref={current ? showCurrent : undefined}>
                    <button
                      type="button"
                      role="menuitemradio"
                      aria-checked={current}
                      className={current ? 'is-current' : ''}
                      onClick={() => choose(t.id)}
                    >
                      <ThemeThumb id={t.id} famous={showFamous} />
                      <span className="theme-menu-label">
                        <span className="theme-menu-icon">{t.icon}</span>
                        {showFamous ? getFamous(t.id)?.name : t.label}
                      </span>
                      {current && <span className="theme-menu-check">✓</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
