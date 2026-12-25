import { JetBrains_Mono, Manrope } from 'next/font/google';

/**
 * World typography: Manrope for display and body, JetBrains Mono for labels,
 * data and technical details. Loaded by `next/font` (self-hosted at build,
 * no render-blocking @import). The legacy site keeps its own font pipeline.
 */
export const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-manrope',
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jetbrains-mono',
});
