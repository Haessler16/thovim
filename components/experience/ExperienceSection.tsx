import { Box, Container, Flex, Heading, Text } from '@chakra-ui/react';
import type { ReactNode } from 'react';

import { Reveal } from '../ui/Reveal';
import { spacing } from '../../lib/experience/tokens';
import { useExperienceTranslation } from '../../lib/experience/dictionaries';

interface ExperienceSectionProps {
  /** DOM anchor. Must match `experienceSections[].anchor`. */
  id: string;
  /** Two-digit system index. Omitted for sections that are not in the nav. */
  index?: string;
  /** Localised label, usually `t.nav.*`. */
  title: string;
  /** One sentence of context, not a wall of text. */
  lead?: string;
  /**
   * Alternating pale surface. Keeps the long page rhythmic without turning
   * every section into its own coloured block.
   */
  tone?: 'canvas' | 'blue' | 'mint';
  children: ReactNode;
}

const toneBg: Record<NonNullable<ExperienceSectionProps['tone']>, string> = {
  canvas: 'transparent',
  blue: 'osSurfaceBlue',
  mint: 'osSurfaceMint',
};

/**
 * One section of the HAESSLER WORLD page.
 *
 * Every section shares the same header grammar (kicker rule + index, display
 * title, one-line intro on the right) so the page reads as one system instead
 * of ten unrelated blocks. The container lives here rather than at page level
 * so a section can be reordered or removed without touching the layout maths.
 */
export const ExperienceSection = ({
  id,
  index,
  title,
  lead,
  tone = 'canvas',
  children,
}: ExperienceSectionProps) => {
  const t = useExperienceTranslation();

  return (
  <Box
    as="section"
    id={id}
    /** Clears the sticky navigation when an anchor is followed. */
    scrollMarginTop={{ base: '124px', md: '116px' }}
    bg={toneBg[tone]}
    borderTopWidth="1px"
    borderColor="osBorder"
    py={{ base: spacing.section.mobile, md: spacing.section.desktop }}
  >
    <Container
      maxW="1240px"
      px={{ base: spacing.container.mobile, md: spacing.container.desktop }}
    >
      {/**
       * Header rhythm from the approved reference: small tracked kicker with
       * a gradient rule, a large display title beside it, and the one-line
       * intro parked on the right (below the title on small screens).
       */}
      <Reveal>
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justifyContent="space-between"
          alignItems={{ md: 'flex-end' }}
          gap={{ base: 4, md: 8 }}
        >
          <Box minW={0}>
            <Flex alignItems="center" gap={2.5}>
              <Box
                aria-hidden="true"
                width="20px"
                height="2px"
                borderRadius="full"
                bgGradient="linear(to right, osAccent, osMint, osLime)"
                flexShrink={0}
              />
              <Text
                fontFamily="mono"
                fontSize="10px"
                fontWeight="bold"
                letterSpacing="0.18em"
                textTransform="uppercase"
                color="osAccent"
                noOfLines={1}
              >
                {index ?? t.system.name}
              </Text>
            </Flex>

            <Heading
              as="h2"
              mt={3}
              fontFamily="heading"
              fontSize={{ base: '2xl', md: '4xl' }}
              fontWeight="bold"
              lineHeight="1.05"
              letterSpacing="-0.03em"
              color="osText"
            >
              {title}
            </Heading>
          </Box>

          {lead && (
            <Text
              maxW={{ base: '68ch', md: '360px' }}
              fontSize={{ base: 'md', md: '13px' }}
              lineHeight="1.8"
              color="osTextSecondary"
              flexShrink={0}
            >
              {lead}
            </Text>
          )}
        </Flex>
      </Reveal>

      <Box mt={{ base: 8, md: 12 }}>{children}</Box>
    </Container>
  </Box>
  );
};

/** Label/value row, monospace label on the left. Stacks on small screens. */
export const ReadoutRow = ({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) => (
  <Flex
    direction={{ base: 'column', sm: 'row' }}
    gap={{ base: 1, sm: 4 }}
    py={3}
    alignItems={{ sm: 'baseline' }}
    borderBottomWidth="1px"
    borderColor="osBorder"
    _last={{ borderBottomWidth: 0, pb: 0 }}
  >
    <Text
      fontFamily="mono"
      fontSize="xs"
      letterSpacing="0.16em"
      textTransform="uppercase"
      color="osTextMuted"
      minW={{ sm: '150px' }}
      flexShrink={0}
    >
      {label}
    </Text>

    <Box flexGrow={1} fontSize="sm" color="osTextSecondary" lineHeight="1.6">
      {children}
    </Box>
  </Flex>
);

/** Tinted background that matches an area's semantic accent. */
const tintByAccent: Record<string, string> = {
  osAccent: 'osAccentTint',
  osElectricBlue: 'osAccentTint',
  osMint: 'osMintTint',
  osCoral: 'osCoralTint',
};

/**
 * Stack/metadata chip. `active` spends a little of the accent budget;
 * `accentColor` swaps the blue primary for a semantic area accent.
 */
export const Chip = ({
  children,
  active = false,
  accentColor = 'osAccent',
}: {
  children: ReactNode;
  active?: boolean;
  accentColor?: string;
}) => (
  <Box
    as="span"
    display="inline-block"
    px={3}
    py={1}
    borderWidth="1px"
    borderColor={active ? accentColor : 'osBorder'}
    borderRadius="full"
    bg={active ? (tintByAccent[accentColor] ?? 'osSurface') : 'osSurface'}
    fontFamily="mono"
    fontSize="xs"
    letterSpacing="0.06em"
    color={active ? accentColor : 'osTextSecondary'}
  >
    {children}
  </Box>
);
