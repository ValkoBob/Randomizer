import type { CSSProperties } from 'react';
import { initials, paletteIndex } from '../participants/names';
import { useTheme } from '../themes/ThemeContext';

/** Initials on a colour picked from the name: the "photo" of a names-only participant. */
export function Monogram({ name, className = '' }: { name: string; className?: string }) {
  const { avatarPalette } = useTheme();
  const [light, dark] = avatarPalette[paletteIndex(name, avatarPalette.length)];
  const style = { '--tone': light, '--tone-dark': dark } as CSSProperties;
  return (
    <div className={`monogram ${className}`} style={style} aria-hidden="true">
      <span>{initials(name)}</span>
    </div>
  );
}
