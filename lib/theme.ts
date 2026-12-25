import { extendTheme } from '@chakra-ui/react';

import { palette } from './experience/palette';
import { fontStacks, radii } from './experience/tokens';

/**
 * Route contract for theme selection.
 *
 * World routes (`/` and `/recrutatech`) use the Pastel + Light + Technical
 * theme. Every other route — `/classic`, `/about`, `/contact`, `/works`,
 * `/works/*`, `/posts`, `/404` — keeps the original theme untouched.
 */
export const worldRoutes = ['/', '/recrutatech'] as const;

export const isWorldRoute = (pathname: string): boolean =>
  (worldRoutes as readonly string[]).includes(pathname);

/* ------------------------------------------------------------------
   LEGACY THEME — original site values, kept byte-for-byte equivalent
   to the pre-redesign theme so `/classic` and legacy pages do not change.
   ------------------------------------------------------------------ */

const legacyStyles = {
  global: {
    body: {
      bg: { light: '#f0e7db', dark: '#202023' },
    },
  },
};

const legacyComponents = {
  Heading: {
    variants: {
      'section-title': {
        textDecoration: 'underline',
        fontSize: 20,
        textUnderlineOffset: 6,
        textDecorationColor: '#525252',
        textDecorationThickness: 4,
        marginTop: 3,
        marginBottom: 4,
      },
    },
  },

  Link: {
    baseStyle: {
      color: { light: '#3d7aed', dark: '#ff63c3' },
    },
  },
};

const legacyFonts = {
  heading: "'M PLUS Rounded 1c'",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
};

const legacyColors = {
  glassTeal: '#88ccca',
  osBg: '#05070A',
  osSurface: '#0B1117',
  osElevated: '#111A22',
  osBorder: '#1A2730',
  osText: '#E8F1F5',
  osTextSecondary: '#8A9AA5',
  osTextMuted: '#52616B',
  osAccent: '#00E5FF',
  osAccentSoft: '#4CC9FF',
  osElectricBlue: '#3D8BFF',
  osViolet: '#8B5CF6',
  osMagenta: '#E14FD1',
  osAmber: '#F5A97F',
};

export const legacyTheme = extendTheme({
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: true,
  },
  styles: legacyStyles,
  components: legacyComponents,
  colors: legacyColors,
  fonts: legacyFonts,
});

/* ------------------------------------------------------------------
   WORLD THEME — Pastel + Light + Technical.
   Global rules are scoped to `body[data-surface="world"]` so they can never
   reach a legacy route after client-side navigation.
   ------------------------------------------------------------------ */

const worldStyles = {
  global: {
    'body[data-surface="world"]': {
      backgroundColor: 'osBg',
      color: 'osText',
      fontFamily: fontStacks.body,
    },
    'body[data-surface="world"] ::selection': {
      backgroundColor: palette.lime,
      color: palette.ink,
    },
    'body[data-surface="world"] a:focus-visible, body[data-surface="world"] button:focus-visible, body[data-surface="world"] [role="button"]:focus-visible':
      {
        outline: '3px solid',
        outlineColor: 'var(--chakra-colors-osAccent)',
        outlineOffset: '4px',
        borderRadius: '6px',
      },
  },
};

const buttonVariants = {
  primary: {
    bg: 'osAccent',
    color: 'osOnAccent',
    borderWidth: '1px',
    borderColor: 'transparent',
    _hover: { bg: 'osAccentHover' },
    _active: { bg: 'osAccentHover' },
  },
  secondary: {
    bg: 'osSurface',
    color: 'osText',
    borderWidth: '1px',
    borderColor: 'osBorder',
    _hover: { borderColor: 'osAccent', color: 'osAccent', bg: 'osAccentTint' },
    _active: { bg: 'osAccentTint' },
  },
  ghost: {
    bg: 'transparent',
    color: 'osTextSecondary',
    borderWidth: '1px',
    borderColor: 'transparent',
    _hover: { color: 'osAccent', bg: 'osAccentTint' },
    _active: { bg: 'osAccentTint' },
  },
  accent: {
    bg: 'osLime',
    color: palette.ink,
    borderWidth: '1px',
    borderColor: 'transparent',
    _hover: { bg: palette.mintBright, color: palette.ink },
    _active: { bg: palette.mintBright },
  },
};

const worldComponents = {
  Heading: {
    variants: {
      'os-eyebrow': {
        fontFamily: fontStacks.mono,
        fontSize: 'xs',
        fontWeight: 'normal',
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: 'osTextMuted',
      },
      'os-title': {
        fontFamily: fontStacks.heading,
        fontSize: { base: '3xl', md: '4xl' },
        lineHeight: '1.1',
        color: 'osText',
      },
      'os-label': {
        fontFamily: fontStacks.mono,
        fontSize: 'xs',
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: 'osAccent',
        fontWeight: 'normal',
      },
    },
  },

  Link: {
    baseStyle: {
      color: 'osAccent',
    },
  },

  Button: {
    baseStyle: {
      fontWeight: 600,
      borderRadius: radii.small,
      fontFamily: fontStacks.mono,
      fontSize: 'xs',
      letterSpacing: '0.12em',
      textTransform: 'uppercase',
      transition:
        'background-color 160ms ease, color 160ms ease, border-color 160ms ease, box-shadow 160ms ease, transform 160ms ease',
      _focusVisible: {
        outline: '3px solid',
        outlineColor: 'osAccent',
        outlineOffset: '4px',
        boxShadow: 'none',
      },
      _active: { transform: 'translateY(0)' },
      _disabled: { opacity: 0.5, cursor: 'not-allowed' },
    },
    defaultProps: { variant: 'primary' },
    variants: {
      ...buttonVariants,
      /* Aliases so existing world callers keep their current variant names. */
      solid: buttonVariants.primary,
      outline: buttonVariants.secondary,
    },
  },

  Badge: {
    baseStyle: {
      fontFamily: fontStacks.mono,
      fontSize: '10px',
      lineHeight: 1,
      letterSpacing: '0.14em',
      textTransform: 'uppercase',
      fontWeight: 500,
      px: 2,
      py: 1,
      borderRadius: '6px',
      borderWidth: '1px',
      borderColor: 'osBorder',
      bg: 'osSurface',
      color: 'osTextSecondary',
    },
    defaultProps: { variant: 'outline' },
    variants: {
      outline: {
        bg: 'transparent',
        color: 'osTextSecondary',
        borderColor: 'osBorder',
      },
      solid: {
        bg: 'osAccent',
        color: 'osOnAccent',
        borderColor: 'transparent',
      },
      mint: {
        bg: 'osMintTint',
        color: 'osMint',
        borderColor: 'osMintTint',
      },
      lime: {
        bg: 'osLime',
        color: palette.ink,
        borderColor: 'transparent',
      },
    },
  },

  Divider: {
    baseStyle: {
      borderColor: 'osBorder',
    },
  },
};

const worldFonts = {
  heading: fontStacks.heading,
  body: fontStacks.body,
  mono: fontStacks.mono,
};

/**
 * Semantic tokens: world components read these names, so light and dark mode
 * both follow the Pastel + Light + Technical palette without touching markup.
 */
const worldSemanticTokens = {
  colors: {
    osBg: { default: palette.canvas, _dark: palette.nightBg },
    osSurface: { default: palette.surface, _dark: palette.nightSurface },
    osElevated: { default: palette.surfaceSky, _dark: palette.nightElevated },
    osBorder: { default: palette.border, _dark: palette.nightBorder },
    osText: { default: palette.ink, _dark: palette.nightText },
    osTextSecondary: {
      default: palette.inkSecondary,
      _dark: palette.nightTextSecondary,
    },
    osTextMuted: {
      default: palette.inkSecondary,
      _dark: palette.nightTextMuted,
    },

    /*
     * Primary action / brand blue. The deeper sibling of #2378FF carries small
     * text so labels clear AA contrast; the bright blue stays in graphics and
     * the 3D scene.
     */
    osAccent: { default: palette.blueStrong, _dark: palette.nightAccent },
    osAccentSoft: { default: palette.blueStrong, _dark: palette.nightAccent },
    osAccentHover: { default: '#1452B8', _dark: '#A9C8FF' },

    /** Flat alias kept for components that read the MOBILE / NEXXO accent. */
    osElectricBlue: {
      default: palette.blueStrong,
      _dark: palette.nightAccent,
    },
    osAccentTint: {
      default: palette.surfaceSky,
      _dark: palette.nightAccentTint,
    },
    /** Text/icon colour that sits on a solid accent surface. */
    osOnAccent: { default: '#FFFFFF', _dark: '#0E1626' },

    /* Mint: depth, secondary states, WEB3 / AI identity. */
    osMint: { default: palette.mintDeep, _dark: palette.nightMint },
    osMintTint: { default: palette.surfaceMint, _dark: palette.nightMintTint },

    /* Warm human accent, used once on the page. */
    osCoral: { default: palette.coral, _dark: palette.coralBright },
    osCoralTint: {
      default: palette.surfacePeach,
      _dark: palette.nightCoralTint,
    },

    /* Lime: micro accents only. */
    osLime: { default: palette.lime, _dark: palette.lime },
    osLimeDeep: { default: palette.limeDeep, _dark: palette.lime },

    /* Pastel card surfaces and alternating section backgrounds. */
    osSurfaceBlue: {
      default: palette.surfaceSky,
      _dark: palette.nightSkySurface,
    },
    osSurfaceMint: {
      default: palette.surfaceMint,
      _dark: palette.nightMintSurface,
    },
    osSurfaceLavender: {
      default: palette.surfaceLavender,
      _dark: palette.nightLavenderSurface,
    },
    osSurfacePeach: {
      default: palette.surfacePeach,
      _dark: palette.nightPeachSurface,
    },
    osSurfaceSky: {
      default: palette.surfaceSky,
      _dark: palette.nightSkySurface,
    },
    osSurfaceButter: {
      default: palette.surfaceButter,
      _dark: palette.nightButterSurface,
    },

    /* Inverted band: the footer, dark in both modes with AA text. */
    osInverted: { default: palette.ink, _dark: palette.nightInverted },
    osOnInverted: { default: palette.nightText, _dark: palette.nightText },
    osInvertedMuted: {
      default: palette.nightTextSecondary,
      _dark: palette.nightTextSecondary,
    },
    osInvertedAccent: {
      default: palette.mintBright,
      _dark: palette.mintBright,
    },
  },
};

export const worldTheme = extendTheme({
  config: {
    initialColorMode: 'light',
    useSystemColorMode: false,
  },
  styles: worldStyles,
  components: worldComponents,
  colors: {
    glassTeal: '#88ccca',
  },
  semanticTokens: worldSemanticTokens,
  fonts: worldFonts,
  radii: {
    osSmall: radii.small,
    osMedium: radii.medium,
    osLarge: radii.large,
    osExtraLarge: radii.extraLarge,
  },
});
