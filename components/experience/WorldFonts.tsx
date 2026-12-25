import { useEffect } from 'react';

import { jetbrainsMono, manrope } from '../../lib/fonts';

/**
 * World typography wiring (`next/font`, world-only).
 *
 * Only the `/` and `/recrutatech` layouts import this module, so legacy
 * routes never download the Manrope / JetBrains Mono font files or their CSS.
 * The class names expose `--font-manrope` and `--font-jetbrains-mono` on the
 * layout root for server rendering, and on <html> after mount so Chakra
 * `--chakra-fonts-*` tokens and portals (Quick View, area proof Drawer) inherit
 * them too. Cleanup removes the root classes when leaving world routes.
 */
export const worldFontVariables = [
  manrope.variable,
  jetbrainsMono.variable,
] as const;

export const worldFontClassName = worldFontVariables.join(' ');

export const useWorldFontVariables = () => {
  useEffect(() => {
    document.documentElement.classList.add(...worldFontVariables);
    return () => {
      document.documentElement.classList.remove(...worldFontVariables);
    };
  }, []);
};
