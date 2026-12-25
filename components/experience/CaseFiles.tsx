import {
  Box,
  Flex,
  Heading,
  Link,
  SimpleGrid,
  Text,
  Wrap,
  useColorModeValue,
} from '@chakra-ui/react';
import NextLink from 'next/link';

import { Chip, ExperienceSection } from './ExperienceSection';
import { Glow } from '../ui/Glow';
import { Metric } from '../ui/Metric';
import { Reveal } from '../ui/Reveal';
import { caseList, type CaseId } from '../../lib/experience/cases';
import { metricsForCase } from '../../lib/experience/metrics';
import { sectionAnchor, sectionIndex } from '../../lib/experience/content';
import { useExperienceTranslation } from '../../lib/experience/dictionaries';

/**
 * CASE FILES.
 *
 * Three projects, each linking out to the legacy deep-dive that already exists
 * (`/works/*`) instead of duplicating those write-ups here. Metrics shown on a
 * card are the verified (`repository`) ones `lib/experience/metrics.ts`
 * attributes to that case; `brief` figures stay hidden until confirmed.
 *
 * Each card carries its area's semantic accent (§14): Busi = MOBILE electric
 * blue, DecentralFi = WEB3 mint, Zumetrics = system cyan. The cover art is a
 * decorative gradient built from the same approved palette — it is a mark, not
 * a screenshot, and it is labelled as art rather than product imagery.
 */
const caseAccent: Record<CaseId, string> = {
  busi: 'osElectricBlue',
  decentralfi: 'osMint',
  zumetrics: 'osAccent',
};

/**
 * Cover band + blob per case: palette-only, no colour outside Sky & Mint.
 * The band flips with the colour mode so a dark page never carries a light
 * rectangle; the blobs stay saturated because they are the brand colours.
 */
const caseArt: Record<
  CaseId,
  { light: string; dark: string; blob: string }
> = {
  busi: {
    light: 'linear-gradient(135deg, #E5F7FF 0%, #EDFFF5 100%)',
    dark: 'linear-gradient(135deg, #0C2233 0%, #0B2622 100%)',
    blob: 'linear-gradient(140deg, #2378FF 0%, #52E6BD 100%)',
  },
  decentralfi: {
    light: 'linear-gradient(135deg, #EDFFF5 0%, #E8F2FF 100%)',
    dark: 'linear-gradient(135deg, #0B2622 0%, #0C2233 100%)',
    blob: 'linear-gradient(140deg, #52E6BD 0%, #1763D6 100%)',
  },
  zumetrics: {
    light: 'linear-gradient(135deg, #E8F2FF 0%, #F2FBFF 100%)',
    dark: 'linear-gradient(135deg, #0C2233 0%, #0E2132 100%)',
    blob: 'linear-gradient(140deg, #1763D6 0%, #12B9C8 100%)',
  },
};

export const CaseFiles = () => {
  const t = useExperienceTranslation();
  const labels = t.sections.cases.labels;
  const isDark = useColorModeValue(false, true);

  return (
    <ExperienceSection
      id={sectionAnchor('cases')}
      index={sectionIndex('cases')}
      title={t.nav.cases}
      lead={t.sections.cases.lead}
      tone="mint"
    >
      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={{ base: 6, md: 8 }}>
        {caseList.map((caseFile, position) => {
          const copy = t.cases[caseFile.id];
          const caseMetrics = metricsForCase(caseFile.id);
          const accent = caseAccent[caseFile.id];
          const art = caseArt[caseFile.id];

          return (
            <Reveal key={caseFile.id} delay={position * 0.05}>
              <Glow
                accentColor={accent}
                active
                className="os-hover-lift"
                bg="osSurface"
                /** Reference geometry: generous, consistent, never boxy. */
                borderRadius="27px"
                overflow="hidden"
                height="100%"
                display="flex"
                flexDirection="column"
                position="relative"
                transition="border-color 200ms ease, box-shadow 200ms ease, transform 200ms ease"
                _hover={{
                  borderColor: 'osLime',
                  boxShadow: '0 25px 60px rgba(35, 120, 255, 0.16)',
                }}
              >
                {/**
                 * Cover band: pale gradient, a soft blob and the case initial.
                 * Decorative — the arrow is the only interactive element here.
                 */}
                <Box
                  aria-hidden="true"
                  position="relative"
                  height="132px"
                  overflow="hidden"
                  bg={isDark ? art.dark : art.light}
                >
                  <Box
                    position="absolute"
                    top="-54px"
                    right="-40px"
                    boxSize="190px"
                    borderRadius="48%"
                    bg={art.blob}
                    opacity={0.9}
                    transform="rotate(-18deg)"
                  />
                  <Box
                    position="absolute"
                    bottom="-70px"
                    left="-30px"
                    boxSize="150px"
                    borderRadius="48%"
                    bg={art.blob}
                    opacity={0.35}
                    transform="rotate(24deg)"
                  />
                  <Box
                    position="absolute"
                    left={{ base: 5, md: 7 }}
                    top="50%"
                    transform="translateY(-50%) rotate(-9deg)"
                    display="grid"
                    placeItems="center"
                    boxSize="64px"
                    borderRadius="20px"
                    bg="osSurface"
                    border="1px solid"
                    borderColor="osBorder"
                    boxShadow="0 14px 30px rgba(35, 120, 255, 0.18)"
                    color={accent}
                    fontFamily="heading"
                    fontWeight="bold"
                    fontSize="30px"
                    lineHeight={1}
                  >
                    {copy.title.charAt(0)}
                  </Box>

                  <Text
                    position="absolute"
                    left={{ base: 5, md: 7 }}
                    top={3}
                    fontFamily="mono"
                    fontSize="10px"
                    fontWeight="bold"
                    letterSpacing="0.18em"
                    color="osTextMuted"
                  >
                    {caseFile.code}
                  </Text>

                  <Link
                    as={NextLink}
                    href={caseFile.legacyHref}
                    aria-label={`${labels.deepDive}: ${copy.title}`}
                    position="absolute"
                    top={3}
                    right={3}
                    display="grid"
                    placeItems="center"
                    boxSize="36px"
                    borderRadius="full"
                    bg="osSurface"
                    color="osText"
                    fontSize="16px"
                    transition="transform 250ms ease"
                    _hover={{ transform: 'rotate(45deg)' }}
                    _focusVisible={{
                      outline: '3px solid',
                      outlineColor: 'osAccent',
                      outlineOffset: '3px',
                    }}
                  >
                    ↗
                  </Link>
                </Box>

                <Box
                  display="flex"
                  flexDirection="column"
                  flex={1}
                  p={{ base: 5, md: 7 }}
                >
                  <Text
                    fontFamily="mono"
                    fontSize="10px"
                    letterSpacing="0.16em"
                    textTransform="uppercase"
                    color={accent}
                  >
                    {copy.category}
                  </Text>

                  <Heading
                    as="h3"
                    mt={2}
                    fontFamily="heading"
                    fontSize={{ base: '2xl', md: '3xl' }}
                    letterSpacing="-0.03em"
                    color="osText"
                  >
                    {copy.title}
                  </Heading>

                  <Text
                    mt={2}
                    fontFamily="mono"
                    fontSize="xs"
                    letterSpacing="0.12em"
                    textTransform="uppercase"
                    color="osTextMuted"
                  >
                    {labels.role}: {copy.role}
                  </Text>

                  <Text mt={4} fontSize="sm" lineHeight="1.7" color="osTextSecondary">
                    {copy.summary}
                  </Text>

                  {caseMetrics.length > 0 && (
                    <SimpleGrid columns={2} spacing={5} mt={6}>
                      {caseMetrics.map((metric) => (
                        <Metric
                          key={metric.id}
                          value={metric.value}
                          label={t.metrics[metric.id].label}
                          size="sm"
                        />
                      ))}
                    </SimpleGrid>
                  )}

                  <Wrap spacing={2} mt={6}>
                    {caseFile.stack.map((technology) => (
                      <Chip key={technology}>{technology}</Chip>
                    ))}
                  </Wrap>

                  <Flex
                    mt="auto"
                    pt={6}
                    gap={5}
                    flexWrap="wrap"
                    alignItems="center"
                    borderTopWidth="1px"
                    borderColor="osBorder"
                  >
                    <Link
                      as={NextLink}
                      href={caseFile.legacyHref}
                      fontFamily="mono"
                      fontSize="xs"
                      letterSpacing="0.12em"
                      textTransform="uppercase"
                      color={accent}
                      _hover={{ color: 'osText' }}
                    >
                      {labels.deepDive} →
                    </Link>

                    {caseFile.externalHref && (
                      <Link
                        as="a"
                        href={caseFile.externalHref}
                        target="_blank"
                        rel="noreferrer"
                        fontFamily="mono"
                        fontSize="xs"
                        letterSpacing="0.12em"
                        textTransform="uppercase"
                        color="osTextSecondary"
                        _hover={{ color: 'osAccent' }}
                      >
                        {labels.live} ↗
                      </Link>
                    )}
                  </Flex>
                </Box>
              </Glow>
            </Reveal>
          );
        })}
      </SimpleGrid>

      <Box mt={8}>
        <Link
          as={NextLink}
          href="/works"
          fontFamily="mono"
          fontSize="xs"
          letterSpacing="0.12em"
          textTransform="uppercase"
          color="osTextSecondary"
          _hover={{ color: 'osAccent' }}
        >
          {labels.archive} →
        </Link>
      </Box>
    </ExperienceSection>
  );
};
