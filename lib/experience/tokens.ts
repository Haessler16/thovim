/**
 * Layout and typography tokens for HAESSLER WORLD.
 *
 * Centralised so spacing, radii, font stacks and motion stay consistent
 * across the base UI and the next phases. Components read these instead of
 * repeating literals.
 */
export const spacing = {
  section: {
    mobile: '4rem',
    desktop: '7rem',
  },
  container: {
    mobile: '1.25rem',
    desktop: '2rem',
  },
  card: '1.5rem',
  compact: '0.5rem',
} as const;

export const radii = {
  small: '0.625rem',
  medium: '1rem',
  large: '1.5rem',
  extraLarge: '2rem',
} as const;

/**
 * Font stacks. The CSS variables are supplied by `next/font` (`lib/fonts.ts`)
 * on the document root for world routes, so the legacy site (which reads its
 * own theme fonts) never renders with them.
 */
export const fontStacks = {
  body: "var(--font-manrope), 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  heading:
    "var(--font-manrope), 'Manrope', system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  mono: "var(--font-jetbrains-mono), 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
} as const;

/** Short, quiet motion. Content never depends on it. */
export const motion = {
  fast: '160ms ease',
  base: '200ms ease',
  enter: '280ms ease',
} as const;
