import { Box, type BoxProps } from '@chakra-ui/react';
import type { ReactNode } from 'react';

interface GlowProps extends Omit<BoxProps, 'children'> {
  children?: ReactNode;
  /** Selected/active state. Reserved for a handful of moments, not every card. */
  active?: boolean;
  /**
   * Chakra color token for the ring (e.g. `osMint`). Defaults to the blue
   * primary; semantic accents are passed by the few callers that earn them.
   */
  accentColor?: string;
}

/**
 * Soft halos instead of neon: a 1px ring plus a wide, low-opacity shadow.
 * Values are the Sky & Mint accents at low alpha so light mode stays airy.
 */
const haloByAccent: Record<string, string> = {
  osAccent:
    '0 10px 30px rgba(35, 120, 255, 0.12), 0 0 0 1px rgba(35, 120, 255, 0.28)',
  osElectricBlue:
    '0 10px 30px rgba(35, 120, 255, 0.12), 0 0 0 1px rgba(35, 120, 255, 0.28)',
  osMint:
    '0 10px 30px rgba(82, 230, 189, 0.18), 0 0 0 1px rgba(8, 122, 99, 0.26)',
  osCoral:
    '0 10px 30px rgba(174, 72, 38, 0.12), 0 0 0 1px rgba(174, 72, 38, 0.24)',
  osLime:
    '0 10px 30px rgba(199, 255, 74, 0.22), 0 0 0 1px rgba(85, 112, 0, 0.3)',
};

/**
 * Restrained accent ring.
 *
 * The accent budget for the whole experience is roughly 3%, so this is a thin
 * ring plus a very soft halo instead of the usual heavy drop shadow.
 */
export const Glow = ({
  children,
  active = false,
  accentColor = 'osAccent',
  ...boxProps
}: GlowProps) => (
  <Box
    borderWidth="1px"
    borderColor={active ? accentColor : 'osBorder'}
    boxShadow={
      active ? (haloByAccent[accentColor] ?? haloByAccent.osAccent) : undefined
    }
    transition="border-color 160ms ease, box-shadow 160ms ease"
    {...boxProps}
  >
    {children}
  </Box>
);

/** Tiny status LED. Used for "ONLINE" indicators and connection nodes. */
export const Led = ({ active = true }: { active?: boolean }) => (
  <Box
    as="span"
    display="inline-block"
    boxSize="6px"
    borderRadius="full"
    bg={active ? 'osMint' : 'osTextMuted'}
    className={active ? 'os-led' : undefined}
  />
);
