import {
  Box,
  Container,
  Flex,
  Heading,
  Link,
  Text,
  Wrap,
  useColorModeValue,
} from '@chakra-ui/react';
import { useReducedMotion } from 'framer-motion';
import dynamic from 'next/dynamic';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { SceneStatus } from '../3d/SceneContainer';
import type { WorldSceneApi } from '../3d/WorkstationScene';
import { AreaProofPanel } from './AreaProofPanel';
import { QuickViewPanel } from './QuickViewPanel';
import { Chip, ReadoutRow } from './ExperienceSection';
import { Card } from '../ui/Card';
import { Led } from '../ui/Glow';
import { MagneticButton } from '../ui/MagneticButton';
import { Reveal } from '../ui/Reveal';
import { Terminal } from '../ui/Terminal';
import {
  coreStack,
  profile,
  resolveCvLink,
  worldAreas,
  type WorldArea,
  type WorldAreaId,
} from '../../lib/experience/content';
import { getVerifiedMetric } from '../../lib/experience/metrics';
import { useExperienceTranslation } from '../../lib/experience/dictionaries';

/**
 * The 3D workstation. Client-only and code-split: three.js is fetched after
 * first paint and never blocks the readable HTML that is already on screen.
 */
const WorkstationScene = dynamic(
  () => import('../3d/WorkstationScene').then((mod) => mod.WorkstationScene),
  { ssr: false }
);

const worldAreaMap = Object.fromEntries(
  worldAreas.map((area) => [area.id, area])
) as Record<WorldAreaId, WorldArea>;

type PanelTarget = WorldAreaId | 'quick';

const focusRing = {
  outline: '3px solid',
  outlineColor: 'osAccent',
  outlineOffset: '4px',
  borderRadius: '4px',
} as const;

/** Decorative paper note pinned to the workstation frame on wide screens. */
const StageNote = ({
  card,
  variant,
  top,
  left,
  right,
  transform,
}: {
  card: { icon: string; title: string; note: string } | undefined;
  variant: 'butter' | 'peach';
  top: string;
  left?: string;
  right?: string;
  transform: string;
}) => {
  if (!card) return null;

  return (
    <Card
      variant={variant}
      aria-hidden="true"
      display={{ base: 'none', xl: 'flex' }}
      position="absolute"
      top={top}
      left={left}
      right={right}
      alignItems="center"
      gap={2.5}
      px={3}
      py={2.5}
      maxW="190px"
      borderRadius="16px"
      boxShadow="0 14px 30px rgba(16, 45, 72, 0.12)"
      transform={transform}
      pointerEvents="none"
      zIndex={3}
    >
      <Box
        display="grid"
        placeItems="center"
        flexShrink={0}
        boxSize="32px"
        borderRadius="10px"
        bg="osSurface"
        color={variant === 'butter' ? 'osAccent' : 'osMint'}
        fontSize="14px"
      >
        {card.icon}
      </Box>
      <Box minW={0}>
        <Text fontSize="11px" fontWeight="bold" color="osText" noOfLines={1}>
          {card.title}
        </Text>
        <Text fontSize="9px" color="osTextSecondary" noOfLines={1}>
          {card.note}
        </Text>
      </Box>
    </Card>
  );
};

/**
 * Editorial cover for HAESSLER WORLD.
 *
 * Pastel + Light + Technical: an asymmetric magazine-style layout with the
 * written introduction on the left and a framed interactive workstation on
 * the right. The 3D scene is complementary, never a requirement: the
 * technical readout below stays readable without WebGL, and the scene is
 * loaded lazily on the client.
 */
export const Hero = () => {
  const t = useExperienceTranslation();
  const router = useRouter();
  const shouldReduceMotion = useReducedMotion();
  const [sceneStatus, setSceneStatus] = useState<SceneStatus | 'pending'>(
    'pending'
  );
  const [hoveredArea, setHoveredArea] = useState<WorldAreaId | null>(null);
  const [panelTarget, setPanelTarget] = useState<PanelTarget | null>(null);
  const sceneApiRef = useRef<WorldSceneApi | null>(null);
  const sceneFailed =
    sceneStatus === 'failed' || sceneStatus === 'unsupported';

  const handleSceneReady = useCallback((api: WorldSceneApi) => {
    sceneApiRef.current = api;
  }, []);

  const handlePanelClose = useCallback(() => {
    setPanelTarget(null);
    sceneApiRef.current?.focusArea(null);
  }, []);

  /**
   * The system navigation opens this same panel (no route change needed):
   * it dispatches a namespaced event instead of sharing state upward.
   */
  useEffect(() => {
    const open = () => setPanelTarget('quick');
    window.addEventListener('haessler:quick-view', open);
    return () => window.removeEventListener('haessler:quick-view', open);
  }, []);

  const scrollToSection = useCallback(
    (anchor: string) => {
      const target = document.getElementById(anchor);
      if (!target) return;

      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
      window.history.replaceState(null, '', `#${anchor}`);
    },
    [shouldReduceMotion]
  );

  const hovered = hoveredArea ? worldAreaMap[hoveredArea] : null;
  /** Hover chip and readout only show verified numbers. */
  const hoveredMetric =
    hovered?.headlineMetricId != null
      ? getVerifiedMetric(hovered.headlineMetricId)
      : null;
  const yearsMetric = getVerifiedMetric('years');
  const activeUsersMetric = getVerifiedMetric('activeUsers');
  const cvLink = resolveCvLink(router.locale);

  const facts = [
    ...(yearsMetric
      ? [
          {
            key: 'years',
            value: yearsMetric.value,
            label: t.metrics.years.label,
            accent: 'osAccent',
          },
        ]
      : []),
    ...(activeUsersMetric
      ? [
          {
            key: 'activeUsers',
            value: activeUsersMetric.value,
            label: t.metrics.activeUsers.label,
            accent: 'osMint',
          },
        ]
      : []),
  ];

  const specialties = t.system.tagline.slice(0, 3);
  const stageShadow = useColorModeValue(
    '0 24px 60px rgba(16, 45, 72, 0.12)',
    '0 24px 60px rgba(0, 0, 0, 0.4)'
  );

  return (
    <Box
      as="section"
      position="relative"
      overflow="hidden"
      bg="osBg"
      borderBottomWidth="1px"
      borderColor="osBorder"
    >
      {/* Pastel editorial backdrop: soft paper blocks, no OS chrome. */}
      <Box aria-hidden="true" position="absolute" inset={0} pointerEvents="none">
        <Box
          position="absolute"
          top={{ base: '-180px', md: '-220px' }}
          right={{ base: '-170px', md: '-120px' }}
          boxSize={{ base: '380px', md: '640px' }}
          borderRadius="full"
          bg="osSurfaceLavender"
          opacity={0.8}
        />
        <Box
          position="absolute"
          bottom={{ base: '-220px', md: '-260px' }}
          left={{ base: '-180px', md: '-140px' }}
          boxSize={{ base: '320px', md: '520px' }}
          borderRadius="full"
          bg="osSurfacePeach"
          opacity={0.55}
        />
        <Box
          position="absolute"
          top="16%"
          right="5%"
          display={{ base: 'none', md: 'block' }}
          boxSize="170px"
          borderRadius="36px"
          bg="osSurfaceButter"
          opacity={0.7}
          transform="rotate(12deg)"
        />
      </Box>

      {/* Fine engineering grid, faded toward the copy column. */}
      <Box
        aria-hidden="true"
        position="absolute"
        inset={0}
        className="os-grid-bg"
        opacity={0.4}
        pointerEvents="none"
        sx={{
          WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 55%)',
          maskImage: 'linear-gradient(90deg, transparent 0%, #000 55%)',
        }}
      />

      <Container
        position="relative"
        maxW="1240px"
        px={{ base: 5, md: 8 }}
        pt={{ base: 10, md: 16, xl: 20 }}
        pb={{ base: 12, md: 16, xl: 20 }}
      >
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          gap={{ base: 12, lg: 10, xl: 16 }}
          alignItems={{ lg: 'center' }}
        >
          <Box flex={{ lg: '1.1 1 0' }} minW={0} position="relative" zIndex={2}>
            <Reveal>
              <Flex
                alignItems="center"
                gap={{ base: 2.5, md: 3 }}
                flexWrap="wrap"
                fontFamily="mono"
                fontSize={{ base: '10px', md: 'xs' }}
                letterSpacing="0.16em"
                textTransform="uppercase"
                color="osTextMuted"
              >
                <Flex alignItems="center" gap={2}>
                  <Led />
                  <Text color="osAccent" fontWeight="bold">
                    {t.hero.eyebrow}
                  </Text>
                </Flex>
                <Box
                  aria-hidden="true"
                  display={{ base: 'none', sm: 'block' }}
                  w="28px"
                  h="1px"
                  bg="osBorder"
                />
                <Text>{profile.name}</Text>
              </Flex>
            </Reveal>

            <Reveal delay={0.05}>
              <Heading
                as="h1"
                mt={{ base: 5, md: 6 }}
                fontFamily="heading"
                fontSize={{
                  base: '2.65rem',
                  sm: '3.4rem',
                  md: '4.4rem',
                  xl: '5.15rem',
                }}
                lineHeight="0.95"
                letterSpacing="-0.05em"
                fontWeight="bold"
                color="osText"
                maxW="760px"
              >
                {t.hero.headlineLead}{' '}
                <Box
                  as="span"
                  position="relative"
                  display="inline-block"
                  color="osAccent"
                  maxW="100%"
                >
                  <Box as="span" position="relative" zIndex={1}>
                    {t.hero.headlineAccent}
                  </Box>
                  <Box
                    as="span"
                    aria-hidden="true"
                    position="absolute"
                    left="0"
                    right="0"
                    bottom="0.06em"
                    height="0.22em"
                    bg="osLime"
                    borderRadius="full"
                    transform="rotate(-1deg)"
                    zIndex={0}
                  />
                </Box>
              </Heading>
            </Reveal>

            <Reveal delay={0.1}>
              <Flex
                mt={{ base: 4, md: 5 }}
                alignItems="center"
                gap={3}
                flexWrap="wrap"
              >
                <Text
                  fontFamily="mono"
                  fontSize={{ base: '11px', md: 'xs' }}
                  letterSpacing="0.18em"
                  textTransform="uppercase"
                  color="osAccent"
                  fontWeight="bold"
                >
                  {t.role.fullstackMobile}
                </Text>
                <Box
                  aria-hidden="true"
                  boxSize="5px"
                  borderRadius="full"
                  bg="osLime"
                />
                <Text
                  fontFamily="mono"
                  fontSize={{ base: '10px', md: 'xs' }}
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  color="osTextMuted"
                >
                  {profile.location}
                </Text>
              </Flex>
            </Reveal>

            <Reveal delay={0.15}>
              <Text
                mt={{ base: 5, md: 6 }}
                maxW="520px"
                fontSize={{ base: '1rem', md: '1.1rem' }}
                lineHeight="1.75"
                color="osTextSecondary"
              >
                {t.hero.intro}
              </Text>
            </Reveal>

            <Reveal delay={0.2}>
              <Flex
                as="ul"
                mt={5}
                m={0}
                p={0}
                listStyleType="none"
                flexWrap="wrap"
                alignItems="center"
                gap={{ base: 2, md: 2.5 }}
                fontFamily="mono"
                fontSize={{ base: '10px', md: '11px' }}
                letterSpacing="0.14em"
                textTransform="uppercase"
                color="osTextMuted"
              >
                {specialties.map((line, position) => (
                  <Flex
                    as="li"
                    key={line}
                    alignItems="center"
                    gap={{ base: 2, md: 2.5 }}
                  >
                    {position > 0 && (
                      <Box
                        aria-hidden="true"
                        as="span"
                        boxSize="4px"
                        borderRadius="full"
                        bg="osMint"
                      />
                    )}
                    {line}
                  </Flex>
                ))}
              </Flex>
            </Reveal>

            {facts.length > 0 && (
              <Reveal delay={0.25}>
                <Flex
                  as="dl"
                  mt={{ base: 7, md: 8 }}
                  m={0}
                  mb={0}
                  gap={{ base: 6, md: 9 }}
                  flexWrap="wrap"
                  alignItems="flex-end"
                >
                  {facts.map((fact) => (
                    <Box
                      key={fact.key}
                      borderLeftWidth="2px"
                      borderColor={fact.accent}
                      pl={3}
                    >
                      <Text
                        as="dt"
                        fontFamily="heading"
                        fontWeight="bold"
                        fontSize={{ base: '2xl', md: '3xl' }}
                        lineHeight="1"
                        letterSpacing="-0.04em"
                        color="osText"
                      >
                        {fact.value}
                      </Text>
                      <Text
                        as="dd"
                        mt={1.5}
                        m={0}
                        fontFamily="mono"
                        fontSize={{ base: '9px', md: '10px' }}
                        letterSpacing="0.16em"
                        textTransform="uppercase"
                        color="osTextMuted"
                      >
                        {fact.label}
                      </Text>
                    </Box>
                  ))}
                </Flex>
              </Reveal>
            )}

            <Reveal delay={0.3}>
              <Flex
                mt={{ base: 7, md: 8 }}
                gap={3}
                flexWrap="wrap"
                alignItems="center"
              >
                <MagneticButton
                  onClick={() => scrollToSection('cases')}
                  size="lg"
                >
                  {t.hero.exploreProjects}
                </MagneticButton>

                <MagneticButton
                  onClick={() => scrollToSection('contact')}
                  variant="outline"
                  size="lg"
                >
                  {t.hero.contactCta}
                </MagneticButton>
              </Flex>

              <Flex
                mt={4}
                gap={{ base: 4, md: 5 }}
                flexWrap="wrap"
                alignItems="center"
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.12em"
                textTransform="uppercase"
              >
                <Link
                  as="button"
                  type="button"
                  onClick={() => setPanelTarget('quick')}
                  color="osAccent"
                  fontWeight="bold"
                  _hover={{ textDecoration: 'underline' }}
                  _focusVisible={focusRing}
                >
                  {t.shell.quickView} →
                </Link>

                {cvLink && (
                  <Link
                    as="a"
                    href={cvLink}
                    target="_blank"
                    rel="noreferrer"
                    color="osTextSecondary"
                    _hover={{ color: 'osAccent' }}
                    _focusVisible={focusRing}
                  >
                    {t.common.cv} ↗
                  </Link>
                )}

                <Link
                  as={NextLink}
                  href="/works"
                  color="osTextSecondary"
                  _hover={{ color: 'osAccent' }}
                  _focusVisible={focusRing}
                >
                  {t.sections.cases.labels.archive} →
                </Link>
              </Flex>
            </Reveal>

            <Reveal delay={0.35}>
              <Flex mt={{ base: 6, md: 7 }} alignItems="flex-start" gap={3}>
                <Box
                  aria-hidden="true"
                  as="span"
                  display="grid"
                  placeItems="center"
                  boxSize="26px"
                  flexShrink={0}
                  borderRadius="8px"
                  bg="osSurfaceButter"
                  borderWidth="1px"
                  borderColor="osBorder"
                  color="osText"
                  fontFamily="mono"
                  fontSize="sm"
                >
                  ✳
                </Box>
                <Text
                  fontSize={{ base: 'xs', md: 'sm' }}
                  lineHeight="1.7"
                  color="osTextSecondary"
                >
                  <Text as="span" display="block" fontWeight="bold" color="osText">
                    {t.hero.proofStrong}
                  </Text>
                  <Text as="span" display="block">
                    {t.hero.proofNote}
                  </Text>
                </Text>
              </Flex>
            </Reveal>
          </Box>

          <Box
            flex={{ lg: '0.9 1 0' }}
            minW={0}
            w="100%"
            position="relative"
            zIndex={1}
          >
            <Reveal delay={0.15}>
              <Box
                position="relative"
                maxW={{ base: '560px', lg: 'none' }}
                mx={{ base: 'auto', lg: 0 }}
              >
                {/* Small paper notes, desktop only, decorative. */}
                <StageNote
                  card={t.hero.floatCards[0]}
                  variant="butter"
                  top="-66px"
                  left="-14px"
                  transform="rotate(-3deg)"
                />
                <StageNote
                  card={t.hero.floatCards[2]}
                  variant="peach"
                  top="46%"
                  right="-22px"
                  transform="rotate(2.5deg)"
                />

                <Card
                  variant="sky"
                  position="relative"
                  overflow="visible"
                  p={{ base: 3, md: 4 }}
                  borderRadius={{ base: '26px', md: '32px' }}
                  boxShadow={stageShadow}
                  zIndex={1}
                >
                  {/* Paper tape holding the featured workstation. */}
                  <Box
                    aria-hidden="true"
                    position="absolute"
                    top="-12px"
                    right="22px"
                    width="82px"
                    height="22px"
                    borderRadius="3px"
                    bg="osSurfaceButter"
                    opacity={0.9}
                    transform="rotate(2deg)"
                  />

                  <Flex
                    alignItems="center"
                    justifyContent="space-between"
                    gap={3}
                    px={1}
                    pb={3}
                  >
                    <Flex alignItems="center" gap={2} minW={0}>
                      <Led />
                      <Text
                        fontFamily="mono"
                        fontSize="10px"
                        letterSpacing="0.16em"
                        textTransform="uppercase"
                        color="osText"
                        noOfLines={1}
                      >
                        {t.hero.readoutTitle}
                      </Text>
                    </Flex>
                    <Text
                      fontFamily="mono"
                      fontSize="10px"
                      letterSpacing="0.14em"
                      textTransform="uppercase"
                      color="osTextSecondary"
                      flexShrink={0}
                    >
                      {t.hero.readoutMeta}
                    </Text>
                  </Flex>

                  <Box
                    data-scene-slot="workstation"
                    position="relative"
                    height={{ base: '280px', sm: '340px', md: '390px', xl: '410px' }}
                    borderRadius={{ base: '18px', md: '22px' }}
                    borderWidth="1px"
                    borderColor="osBorder"
                    bg="osSurface"
                    overflow="hidden"
                    role="group"
                    aria-label={t.hero.readoutTitle}
                  >
                    {sceneStatus === 'pending' && (
                      <Flex
                        position="absolute"
                        inset={0}
                        zIndex={1}
                        direction="column"
                        alignItems="center"
                        justifyContent="center"
                        gap={3}
                        px={6}
                        textAlign="center"
                        bg="osSurfaceSky"
                        pointerEvents="none"
                      >
                        <Box
                          aria-hidden="true"
                          display={{ base: 'none', sm: 'grid' }}
                          placeItems="center"
                          boxSize="54px"
                          borderRadius="18px"
                          bg="osSurface"
                          borderWidth="1px"
                          borderColor="osBorder"
                          color="osAccent"
                          fontFamily="heading"
                          fontWeight="bold"
                          fontSize="2xl"
                          transform="rotate(-5deg)"
                        >
                          H
                        </Box>
                        <Text
                          fontFamily="mono"
                          fontSize="xs"
                          letterSpacing="0.14em"
                          textTransform="uppercase"
                          color="osTextSecondary"
                        >
                          {t.hero.stageLoading}
                        </Text>
                      </Flex>
                    )}

                    {sceneFailed && (
                      <Flex
                        position="absolute"
                        inset={0}
                        direction="column"
                        alignItems="center"
                        justifyContent="center"
                        gap={3}
                        px={6}
                        textAlign="center"
                        bgGradient="linear(135deg, var(--chakra-colors-osSurfaceLavender), var(--chakra-colors-osSurfaceSky))"
                      >
                        <Box
                          aria-hidden="true"
                          display="grid"
                          placeItems="center"
                          boxSize="54px"
                          borderRadius="18px"
                          bg="osSurface"
                          borderWidth="1px"
                          borderColor="osBorder"
                          color="osAccent"
                          fontFamily="heading"
                          fontWeight="bold"
                          fontSize="2xl"
                        >
                          H
                        </Box>
                        <Text
                          fontFamily="mono"
                          fontSize="xs"
                          letterSpacing="0.1em"
                          color="osTextSecondary"
                        >
                          {t.hero.stageUnavailable}
                        </Text>
                      </Flex>
                    )}

                    {!sceneFailed && (
                      <Box
                        position="absolute"
                        inset={0}
                        opacity={sceneStatus === 'ready' ? 1 : 0}
                        transition="opacity 500ms ease"
                        pointerEvents={sceneStatus === 'ready' ? 'auto' : 'none'}
                      >
                        <WorkstationScene
                          onStatus={setSceneStatus}
                          systemName={t.system.name}
                          systemStatus={t.system.status}
                          domains={t.system.domains}
                          onHoverArea={setHoveredArea}
                          onActivateArea={setPanelTarget}
                          onReady={handleSceneReady}
                        />
                      </Box>
                    )}

                    {hovered && sceneStatus === 'ready' && (
                      <Box
                        position="absolute"
                        bottom={{ base: 3, md: 5 }}
                        left="50%"
                        transform="translateX(-50%)"
                        px={4}
                        py={2}
                        bg="osSurface"
                        borderWidth="1px"
                        borderColor={hovered.accent}
                        borderRadius="full"
                        boxShadow="0 10px 24px rgba(23, 99, 214, 0.12)"
                        pointerEvents="none"
                        zIndex={2}
                        whiteSpace="nowrap"
                      >
                        <Text
                          fontFamily="mono"
                          fontSize="xs"
                          letterSpacing="0.18em"
                          textTransform="uppercase"
                          color={hovered.accent}
                        >
                          {t.world.areaNames[hovered.id]}
                        </Text>
                        {hoveredMetric && (
                          <Text
                            fontFamily="mono"
                            fontSize="xs"
                            letterSpacing="0.1em"
                            color="osTextSecondary"
                          >
                            {hoveredMetric.value}{' '}
                            {t.metrics[hoveredMetric.id].label}
                          </Text>
                        )}
                      </Box>
                    )}
                  </Box>

                  <Text
                    mt={3}
                    px={1}
                    fontFamily="mono"
                    fontSize="10px"
                    letterSpacing="0.12em"
                    textTransform="uppercase"
                    color="osTextSecondary"
                  >
                    {t.hero.stageHint}
                  </Text>
                </Card>

                {/*
                 * The technical readout is the permanent fallback: visible
                 * without WebGL, before the model loads, under reduced motion
                 * and for crawlers.
                 */}
                <Box mt={{ base: 4, md: 5 }} position="relative" zIndex={1}>
                  <Terminal
                    title={t.hero.readoutTitle}
                    meta={t.hero.readoutMeta}
                  >
                    <ReadoutRow label={t.system.name}>
                      {t.system.status}
                    </ReadoutRow>

                    <ReadoutRow label={t.common.location}>
                      {profile.location}
                    </ReadoutRow>

                    {yearsMetric && (
                      <ReadoutRow label={t.common.years}>
                        {yearsMetric.value}
                      </ReadoutRow>
                    )}

                    <Box py={3} borderBottomWidth="1px" borderColor="osBorder">
                      <Text
                        fontFamily="mono"
                        fontSize="xs"
                        letterSpacing="0.16em"
                        textTransform="uppercase"
                        color="osTextMuted"
                        mb={3}
                      >
                        {t.sections.system.stackLabel}
                      </Text>
                      <Wrap spacing={2}>
                        {coreStack.map((technology) => (
                          <Chip key={technology}>{technology}</Chip>
                        ))}
                      </Wrap>
                    </Box>

                    <ReadoutRow label={t.sections.system.focusLabel}>
                      {t.sections.system.focus}
                    </ReadoutRow>
                  </Terminal>
                </Box>
              </Box>
            </Reveal>
          </Box>
        </Flex>

        <Flex
          mt={{ base: 8, md: 10 }}
          justifyContent="center"
          alignItems="center"
          gap={3}
        >
          <Box
            aria-hidden="true"
            w="1px"
            h="24px"
            bgGradient="linear(to bottom, osAccent, transparent)"
          />
          <Text
            fontFamily="mono"
            fontSize="9px"
            letterSpacing="0.18em"
            textTransform="uppercase"
            color="osTextMuted"
          >
            {t.hero.scrollHint}
          </Text>
        </Flex>
      </Container>

      {panelTarget === 'quick' && <QuickViewPanel onClose={handlePanelClose} />}

      {panelTarget && panelTarget !== 'quick' && (
        <AreaProofPanel
          area={worldAreaMap[panelTarget]}
          onClose={handlePanelClose}
        />
      )}
    </Box>
  );
};
