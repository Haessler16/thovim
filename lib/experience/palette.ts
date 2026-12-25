/**
 * HAESSLER WORLD palette — Sky & Mint with restrained Electric Lime.
 *
 * The Chakra theme consumes these values to build semantic tokens, and the
 * raw Three.js scene imports the same constants (WebGL cannot read CSS custom
 * properties), so the 3D world and the HTML share one source of truth.
 *
 * Lime is an accent budget only: dots, active states, tiny borders. Never a
 * paragraph colour or a large surface.
 */
export const palette = {
  /* Brand */
  blue: '#2378FF',
  /** Darker blue for solid surfaces that carry white text (AA contrast). */
  blueStrong: '#1763D6',
  blueBright: '#6FA8FF',
  mint: '#52E6BD',
  /** Mint readable as text on light surfaces. */
  mintDeep: '#087A63',
  mintBright: '#7BF0CE',
  lime: '#C7FF4A',
  limeDeep: '#557000',
  /** Warm human accent, dark enough for small text on white. */
  coral: '#AE4826',
  coralBright: '#FFB08A',

  /* Light surfaces */
  canvas: '#F2FBFF',
  surface: '#FFFFFF',
  surfaceBlue: '#E5F7FF',
  surfaceMint: '#EDFFF5',
  surfaceCoral: '#FFF2EC',
  border: '#CFE7F4',
  ink: '#102D48',
  inkSecondary: '#55728A',

  /* Dark mode surfaces — deep navy, not black */
  nightBg: '#081725',
  nightSurface: '#0E2132',
  nightElevated: '#143149',
  nightBorder: '#23445D',
  nightText: '#EAF6FF',
  nightTextSecondary: '#A9C5D8',
  nightTextMuted: '#7C9BB2',

  /* Three.js scene colours (light workstation) */
  sceneGround: '#E4F7F0',
  sceneDesk: '#E5F7FF',
  sceneDeskEdge: '#C7E2F1',
  sceneFrame: '#F8FDFF',
  sceneScreen: '#F2FBFF',
  sceneScreenHeader: '#E5F7FF',
} as const;
