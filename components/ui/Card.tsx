import { Box, type BoxProps } from '@chakra-ui/react';
import type { ReactNode } from 'react';

export type CardVariant =
  | 'default'
  | 'lavender'
  | 'mint'
  | 'peach'
  | 'sky'
  | 'butter';

interface CardProps extends Omit<BoxProps, 'children'> {
  /** Pastel surface. Blue/mint/lime stay accents, not large backgrounds. */
  variant?: CardVariant;
  /** Adds the minimal hover lift and a visible focus ring. */
  interactive?: boolean;
  children?: ReactNode;
}

const surfaceByVariant: Record<CardVariant, string> = {
  default: 'osSurface',
  lavender: 'osSurfaceLavender',
  mint: 'osSurfaceMint',
  peach: 'osSurfacePeach',
  sky: 'osSurfaceSky',
  butter: 'osSurfaceButter',
};

/**
 * Base surface card for HAESSLER WORLD.
 *
 * Quiet border, consistent radius, soft shadow and generous padding. The light
 * border keeps the edge visible without spending accent colour. `interactive`
 * adds the shared hover lift and the focus ring for link cards (pair it with
 * `as`, `href`/`role` or a wrapping control).
 */
export const Card = ({
  variant = 'default',
  interactive = false,
  children,
  ...boxProps
}: CardProps) => (
  <Box
    bg={surfaceByVariant[variant]}
    borderWidth="1px"
    borderColor="osBorder"
    borderRadius="osMedium"
    p={{ base: 5, md: 6 }}
    boxShadow="0 1px 2px rgba(16, 45, 72, 0.04)"
    {...(interactive
      ? {
          className: 'os-hover-lift',
          cursor: 'pointer',
          _focusVisible: {
            outline: '3px solid',
            outlineColor: 'osAccent',
            outlineOffset: '4px',
          },
        }
      : {})}
    {...boxProps}
  >
    {children}
  </Box>
);
