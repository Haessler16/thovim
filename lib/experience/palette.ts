/**
 * HAESSLER WORLD palette — Pastel + Light + Technical.
 *
 * Pastel surfaces dominate; electric blue, deep mint and lime are accents
 * only. The Chakra theme consumes these values to build semantic tokens, and
 * the raw Three.js scene imports the same constants (WebGL cannot read CSS
 * custom properties), so the 3D world and the HTML share one source of truth.
 *
 * The legacy site does not read these tokens; it keeps its own theme values.
 */
export const palette = {
  /* Brand and technical accents */
  blue: '#2378FF',
  /** Blue for small text, solid surfaces and focus rings (AA on light). */
  blueStrong: '#1763D6',
  blueBright: '#8FB8FF',
  mint: '#52E6BD',
  /** Mint readable as small text on light surfaces. */
  mintDeep: '#087A63',
  mintBright: '#7BEBCD',
  lime: '#C7FF4A',
  limeDeep: '#557000',
  coral: '#A9472A',
  coralBright: '#FFB08A',

  /* Light surfaces */
  canvas: '#FBF8F6',
  surface: '#FFFFFF',
  surfaceLavender: '#EFE8FF',
  surfacePeach: '#FFE6D9',
  surfaceMint: '#E2F7EF',
  surfaceSky: '#E4F0FF',
  surfaceButter: '#FFF3D6',
  /** Aliases kept for existing callers. */
  surfaceBlue: '#E4F0FF',
  surfaceCoral: '#FFE6D9',
  border: '#E4DDF0',
  ink: '#102D48',
  inkSecondary: '#52616F',

  /* Dark mode surfaces — deep slate, not pure black */
  nightBg: '#121620',
  nightSurface: '#1B212D',
  nightElevated: '#252E3D',
  nightBorder: '#3A4658',
  nightText: '#F7F5FF',
  nightTextSecondary: '#B9C2D0',
  nightTextMuted: '#A9B4C4',
  nightAccent: '#8FB8FF',
  nightMint: '#7BEBCD',
  nightInverted: '#0C111A',
  nightAccentTint: '#1C2B45',
  nightMintTint: '#14302C',
  nightCoralTint: '#3A2620',
  nightSkySurface: '#162235',
  nightMintSurface: '#142A27',
  nightLavenderSurface: '#241F3A',
  nightPeachSurface: '#33231C',
  nightButterSurface: '#332C1C',

  /* Three.js scene colours (light workstation) */
  sceneGround: '#F1ECFA',
  sceneDesk: '#E4F0FF',
  sceneDeskEdge: '#CBD9EE',
  sceneFrame: '#FFFFFF',
  sceneScreen: '#FBF8F6',
  sceneScreenHeader: '#EFE8FF',
} as const;
