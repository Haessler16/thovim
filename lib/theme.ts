import { extendTheme } from '@chakra-ui/react';

import { palette } from './experience/palette';

const styles = {
  global: {
    body: {
      /** Semantic tokens flip with the Chakra colour-mode class. */
      backgroundColor: 'osBg',
      color: 'osText',
    },
    '::selection': {
      backgroundColor: palette.lime,
      color: palette.ink,
    },
    /**
     * One focus ring for the whole site: the brand blue reads against every
     * light surface (mint does not), with an offset so it never sits on top
     * of the control it belongs to.
     */
    'a:focus-visible, button:focus-visible, [role="button"]:focus-visible': {
      outline: '3px solid',
      outlineColor: 'osAccent',
      outlineOffset: '4px',
      borderRadius: '6px',
    },
  },
};

const components = {
  Heading: {
    variants: {
      'section-title': {
        textDecoration: 'underline',
        fontSize: 20,
        textUnderlineOffset: 6,
        textDecorationColor: palette.mint,
        textDecorationThickness: 4,
        marginTop: 3,
        marginBottom: 4,
      },

      // HAESSLER WORLD variants (additive; legacy headings unaffected).
      'os-eyebrow': {
        fontFamily: 'mono',
        fontSize: 'xs',
        fontWeight: 'normal',
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: 'osTextMuted',
      },
      'os-title': {
        fontFamily: 'heading',
        fontSize: { base: '3xl', md: '4xl' },
        lineHeight: '1.1',
        color: 'osText',
      },
      'os-label': {
        fontFamily: 'mono',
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
};

const fonts = {
  heading: "'M PLUS Rounded 1c'",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
};

const colors = {
  glassTeal: '#88ccca',
};

/**
 * Semantic tokens: every HAESSLER WORLD component already reads these names,
 * so light and dark mode both follow Sky & Mint without touching markup.
 */
const semanticTokens = {
  colors: {
    osBg: { default: palette.canvas, _dark: palette.nightBg },
    osSurface: { default: palette.surface, _dark: palette.nightSurface },
    osElevated: { default: palette.surfaceBlue, _dark: palette.nightElevated },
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
     * Primary action / brand blue. The slightly deeper sibling of #2378FF is
     * used wherever the token carries small text, so labels clear AA
     * contrast; the bright brand blue stays in glows and the 3D scene.
     */
    osAccent: { default: palette.blueStrong, _dark: palette.blueBright },
    osAccentSoft: { default: palette.blueStrong, _dark: palette.blueBright },

    /**
     * Flat-name alias kept for every component that reads the MOBILE / NEXXO
     * accent. It used to be a constant, which left blue-on-blue text in dark
     * mode; as a semantic token it follows the surface like `osAccent`.
     */
    osElectricBlue: { default: palette.blueStrong, _dark: palette.blueBright },
    osAccentTint: { default: '#E8F2FF', _dark: '#12304D' },
    /** Text/icon colour that sits on a solid accent surface. */
    osOnAccent: { default: '#FFFFFF', _dark: palette.nightBg },

    /* Mint: depth, secondary states, WEB3 / AI identity. */
    osMint: { default: palette.mintDeep, _dark: palette.mintBright },
    osMintTint: { default: palette.surfaceMint, _dark: '#0B2A25' },

    /* Warm human accent, used once on the page. */
    osCoral: { default: palette.coral, _dark: palette.coralBright },
    osCoralTint: { default: palette.surfaceCoral, _dark: '#3A2117' },

    /* Electric Lime: micro accents only. */
    osLime: { default: palette.lime, _dark: palette.lime },
    osLimeDeep: { default: palette.limeDeep, _dark: palette.lime },

    /* Alternating section surfaces. */
    osSurfaceBlue: { default: palette.surfaceBlue, _dark: '#0C2233' },
    osSurfaceMint: { default: palette.surfaceMint, _dark: '#0B2622' },

    /*
     * Inverted band: the footer. Stays dark in both modes so the page always
     * closes on the same anchor, and the text on it keeps AA contrast.
     */
    osInverted: { default: '#0B1E30', _dark: '#050F1A' },
    osOnInverted: { default: palette.nightText, _dark: palette.nightText },
    osInvertedMuted: {
      default: palette.nightTextSecondary,
      _dark: palette.nightTextMuted,
    },
    /** Mint bright enough to read on the inverted band in both modes. */
    osInvertedAccent: { default: palette.mintBright, _dark: palette.mintBright },
  },
};

const config = {
  initialColorMode: 'light',
  useSystemColorMode: false,
};

export const theme = extendTheme({
  config,
  styles,
  components,
  colors,
  semanticTokens,
  fonts,
});
