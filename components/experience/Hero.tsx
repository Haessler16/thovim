import {
  Box,
  Container,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerHeader,
  DrawerOverlay,
  Flex,
  Heading,
  Link,
  Text,
  Wrap,
} from '@chakra-ui/react';
import { useReducedMotion } from 'framer-motion';
import dynamic from 'next/dynamic';
import NextLink from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';

import type { SceneStatus } from '../3d/SceneContainer';
import type { WorldSceneApi } from '../3d/WorkstationScene';
import { QuickViewPanel } from './QuickViewPanel';
import { Chip, ReadoutRow } from './ExperienceSection';
import { Glow } from '../ui/Glow';
import { Led } from '../ui/Glow';
import { MagneticButton } from '../ui/MagneticButton';
import { Metric } from '../ui/Metric';
import { Reveal } from '../ui/Reveal';
import { Terminal } from '../ui/Terminal';
import { coreStack, profile } from '../../lib/experience/content';
import {
  worldAreas,
  type WorldArea,
  type WorldAreaId,
} from '../../lib/experience/content';
import { experienceCases } from '../../lib/experience/cases';
import {
  isVerifiedMetric,
  metrics,
  metricsForCase,
} from '../../lib/experience/metrics';
import { nexxoProductUrl } from '../../lib/experience/nexxo';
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

/**
 * Corner anchors for the four floating notes around the stage. Decorative,
 * pointer-transparent and large-screen only, so they never sit on top of the
 * interactive world or of the readout underneath it.
 */
const floatPositions = [
  { top: '-18px', left: '-52px', right: undefined },
  { top: '-18px', left: undefined, right: '-52px' },
  { top: '56%', left: '-52px', right: undefined },
  { top: '56%', left: undefined, right: '-52px' },
];

/** One tint per note, so the four read as different objects, not a list. */
const floatTints = [
  { bg: '#E3EFFF', color: 'osAccent' },
  { bg: 'osMintTint', color: 'osMint' },
  { bg: 'osAccentTint', color: 'osAccent' },
  { bg: 'rgba(199, 255, 74, 0.35)', color: 'osLimeDeep' },
];

/**
 * Proof panel for one world area (§8): object → camera dolly → information →
 * proof. Case-backed areas show the case file, its metrics and the deep dive;
 * section-backed areas (ARCHITECTURE / AI / HUMAN) show their pipeline and
 * jump into the page instead. Everything is HTML — the 3D object is only the
 * door to it.
 */
const AreaProofPanel = ({
  area,
  onClose,
}: {
  area: WorldArea;
  onClose: () => void;
}) => {
  const t = useExperienceTranslation();
  const accent = area.accent;
  const caseFile = area.caseId ? experienceCases[area.caseId] : null;
  const caseCopy = area.caseId ? t.cases[area.caseId] : null;
  const caseMetrics = caseFile ? metricsForCase(caseFile.id) : [];
  const areaName = t.world.areaNames[area.id];

  return (
    <Drawer
      isOpen
      placement="right"
      onClose={onClose}
      size={{ base: 'full', md: 'md' }}
    >
      <DrawerOverlay bg="rgba(16, 45, 72, 0.45)" backdropFilter="blur(6px)" />
      <DrawerContent
        bg="osSurface"
        borderColor="osBorder"
        borderLeftWidth="1px"
        role="dialog"
        aria-label={areaName}
      >
        <DrawerCloseButton
          color="osTextSecondary"
          _hover={{ color: 'osText' }}
          aria-label={t.world.labels.close}
        />

        <DrawerHeader px={6} pt={8} pb={0}>
          <Text
            fontFamily="mono"
            fontSize="xs"
            letterSpacing="0.22em"
            textTransform="uppercase"
            color={accent}
          >
            {areaName}
          </Text>

          <Heading
            as="h2"
            mt={2}
            fontFamily="heading"
            fontSize={{ base: '2xl', md: '3xl' }}
            color="osText"
          >
            {caseCopy ? caseCopy.title : areaName}
          </Heading>

          {caseCopy && (
            <Text
              mt={2}
              fontFamily="mono"
              fontSize="xs"
              letterSpacing="0.14em"
              textTransform="uppercase"
              color="osTextMuted"
            >
              {caseCopy.category} · {caseCopy.role}
            </Text>
          )}
        </DrawerHeader>

        <DrawerBody px={6} py={5}>
          {caseCopy && (
            <Text fontSize="sm" lineHeight="1.7" color="osTextSecondary">
              {caseCopy.summary}
            </Text>
          )}
          {!caseCopy && area.id === 'architecture' && (
            <>
              <Text fontSize="sm" lineHeight="1.7" color="osTextSecondary">
                {t.world.areas.architecture}
              </Text>
              <Text
                mt={5}
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.18em"
                textTransform="uppercase"
                color="osTextMuted"
              >
                {t.world.labels.layers}
              </Text>
              <Wrap spacing={2} mt={2}>
                {[
                  'MOBILE APP',
                  'API',
                  'AUTH',
                  'SERVICES',
                  'DATABASE',
                ].map((layer) => (
                  <Chip key={layer} active accentColor={accent}>
                    {layer}
                  </Chip>
                ))}
              </Wrap>
            </>
          )}
          {!caseCopy && area.id === 'ai' && (
            <>
              <Text fontSize="sm" lineHeight="1.7" color="osTextSecondary">
                {t.world.areas.ai}
              </Text>
              <Text
                mt={5}
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.18em"
                textTransform="uppercase"
                color="osTextMuted"
              >
                {t.world.labels.pipeline}
              </Text>
              <Wrap spacing={2} mt={2}>
                {['AI AGENT', 'MCP', 'N8N', 'INTERNAL SYSTEM', 'AUTOMATION'].map(
                  (stage) => (
                    <Chip key={stage} active accentColor={accent}>
                      {stage}
                    </Chip>
                  )
                )}
              </Wrap>
            </>
          )}
          {!caseCopy && area.id === 'human' && (
            <>
              <Text fontSize="sm" lineHeight="1.7" color="osTextSecondary">
                {t.world.areas.human}
              </Text>
              <Text
                mt={5}
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.18em"
                textTransform="uppercase"
                color="osTextMuted"
              >
                {t.world.labels.interests}
              </Text>
              <Wrap spacing={2} mt={2}>
                {Object.values(t.sections.human.interests).map((interest) => (
                  <Chip key={interest} active accentColor={accent}>
                    {interest}
                  </Chip>
                ))}
              </Wrap>
            </>
          )}
          {!caseCopy && area.id === 'nexxo' && (
            <>
              {/** §17: recruiter understands Nexxo in ~20 seconds. */}
              <Text fontSize="sm" color="osTextSecondary">
                {t.world.nexxo.subtitle}
              </Text>
              <Text
                mt={5}
                fontFamily="mono"
                fontSize="sm"
                lineHeight="1.8"
                color="osText"
              >
                {t.world.nexxo.oneLiner}
              </Text>
              <Wrap spacing={2} mt={5}>
                <Chip active accentColor={accent}>
                  {t.nexxo.concepts.sharedExpenses}
                </Chip>
                <Chip active accentColor={accent}>
                  {t.nexxo.concepts.currencyReference}
                </Chip>
                <Chip active accentColor={accent}>
                  {t.nexxo.concepts.indexing}
                </Chip>
                <Chip active accentColor={accent}>
                  {t.nexxo.concepts.netting}
                </Chip>
              </Wrap>
            </>
          )}

          {caseMetrics.length > 0 && (
            <>
              <Text
                mt={6}
                mb={3}
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.18em"
                textTransform="uppercase"
                color="osTextMuted"
              >
                {t.world.labels.proof}
              </Text>
              <Glow
                accentColor={accent}
                active
                borderRadius="md"
                p={4}
                bg="osElevated"
              >
                <SimpleMetricGrid>
                  {caseMetrics.map((metric) => (
                    <Metric
                      key={metric.id}
                      value={metric.value}
                      label={t.metrics[metric.id].label}
                      size="sm"
                    />
                  ))}
                </SimpleMetricGrid>
              </Glow>
            </>
          )}
        </DrawerBody>

        <Box px={6} pb={7} mt="auto">
          <Flex gap={6} flexWrap="wrap" alignItems="center">
            {caseFile && (
              <Link
                as={NextLink}
                href={caseFile.legacyHref}
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.14em"
                textTransform="uppercase"
                color={accent}
                _hover={{ color: 'osText' }}
              >
                {t.world.labels.viewCase} →
              </Link>
            )}
            {caseFile?.externalHref && (
              <Link
                as="a"
                href={caseFile.externalHref}
                target="_blank"
                rel="noreferrer"
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.14em"
                textTransform="uppercase"
                color="osTextSecondary"
                _hover={{ color: 'osText' }}
              >
                {t.sections.cases.labels.live} ↗
              </Link>
            )}
            {area.id === 'nexxo' ? (
              <>
                <Link
                  as="a"
                  href={nexxoProductUrl}
                  target="_blank"
                  rel="noreferrer"
                  fontFamily="mono"
                  fontSize="xs"
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  color={accent}
                  _hover={{ color: 'osText' }}
                >
                  {t.world.nexxo.explore} ↗
                </Link>
                <Link
                  as={NextLink}
                  href="/#nexxo-lab"
                  fontFamily="mono"
                  fontSize="xs"
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  color={accent}
                  _hover={{ color: 'osText' }}
                >
                  {t.world.nexxo.caseStudy} →
                </Link>
              </>
            ) : (
              !caseFile && (
                <Link
                  as={NextLink}
                  href={
                    area.id === 'architecture'
                      ? '/#architecture'
                      : area.id === 'ai'
                        ? '/#ai-lab'
                        : '/#human'
                  }
                  fontFamily="mono"
                  fontSize="xs"
                  letterSpacing="0.14em"
                  textTransform="uppercase"
                  color={accent}
                  _hover={{ color: 'osText' }}
                >
                  {t.world.labels.openSection} →
                </Link>
              )
            )}
          </Flex>
        </Box>
      </DrawerContent>
    </Drawer>
  );
};

/** Two-column metric grid that stays readable down to 320px. */
const SimpleMetricGrid = ({ children }: { children: React.ReactNode }) => (
  <Flex flexWrap="wrap" gap={6}>
    {children}
  </Flex>
);

export const Hero = () => {
  const t = useExperienceTranslation();
  const shouldReduceMotion = useReducedMotion();
  const [sceneStatus, setSceneStatus] = useState<
    'pending' | 'ready' | 'unavailable'
  >('pending');
  const [hoveredArea, setHoveredArea] = useState<WorldAreaId | null>(null);
  const [panelArea, setPanelArea] = useState<WorldAreaId | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const sceneApiRef = useRef<WorldSceneApi | null>(null);

  const handleSceneStatus = useCallback((status: SceneStatus) => {
    setSceneStatus(status === 'ready' ? 'ready' : 'unavailable');
  }, []);

  const handleSceneReady = useCallback((api: WorldSceneApi) => {
    sceneApiRef.current = api;
  }, []);

  const handleActivateArea = useCallback((areaId: WorldAreaId) => {
    setPanelArea(areaId);
    setPanelOpen(true);
  }, []);

  const handlePanelClose = useCallback(() => {
    setPanelOpen(false);
    setPanelArea(null);
    sceneApiRef.current?.focusArea(null);
  }, []);

  const openQuickView = useCallback(() => {
    setPanelArea(null);
    setPanelOpen(true);
  }, []);

  /**
   * The system navigation opens this same panel (no route change needed):
   * it dispatches a namespaced event instead of sharing state upward.
   */
  useEffect(() => {
    const open = () => openQuickView();
    window.addEventListener('haessler:quick-view', open);
    return () => window.removeEventListener('haessler:quick-view', open);
  }, [openQuickView]);

  const handleEnter = () => {
    document.getElementById('system')?.scrollIntoView({
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const hovered = hoveredArea ? worldAreaMap[hoveredArea] : null;
  const hoveredMetricRaw =
    hovered?.headlineMetricId != null ? metrics[hovered.headlineMetricId] : null;
  /** Hover chip only carries a number the repo already documents. */
  const hoveredMetric =
    hoveredMetricRaw && isVerifiedMetric(hoveredMetricRaw)
      ? hoveredMetricRaw
      : null;

  return (
    <Box
      as="section"
      position="relative"
      overflow="hidden"
      bg="osBg"
      borderBottomWidth="1px"
      borderColor="osBorder"
      className="os-scanlines"
    >
      {/* Sky & Mint light: two soft radial glows behind the composition. */}
      <Box
        aria-hidden="true"
        position="absolute"
        top="-180px"
        left="-12%"
        boxSize={{ base: '360px', md: '560px' }}
        borderRadius="full"
        bg="radial-gradient(circle, rgba(82, 230, 189, 0.38), rgba(82, 230, 189, 0) 68%)"
        pointerEvents="none"
      />
      <Box
        aria-hidden="true"
        position="absolute"
        top="-120px"
        right="-10%"
        boxSize={{ base: '320px', md: '520px' }}
        borderRadius="full"
        bg="radial-gradient(circle, rgba(35, 120, 255, 0.26), rgba(35, 120, 255, 0) 70%)"
        pointerEvents="none"
      />

      <Box
        aria-hidden="true"
        position="absolute"
        inset={0}
        className="os-hero-dots"
        opacity={0.7}
      />

      {/* Fades the grid into the page background so it never competes. */}
      <Box
        aria-hidden="true"
        position="absolute"
        inset={0}
        bgGradient="linear(to bottom, transparent 35%, osBg)"
      />

      <Container
        position="relative"
        maxW="1080px"
        px={{ base: 5, md: 8 }}
        pt={{ base: 14, md: 20 }}
        pb={{ base: 14, md: 20 }}
      >
        <Flex
          direction={{ base: 'column', lg: 'row' }}
          gap={{ base: 12, lg: 16 }}
          alignItems={{ lg: 'center' }}
          minH={{ lg: 'calc(100vh - 220px)' }}
        >
          <Box flex="1 1 0" minW={0} position="relative" zIndex={2}>
            <Reveal>
              {/** Eyebrow pill: glass surface, live dot, tracked label. */}
              <Flex
                as="span"
                w="fit-content"
                alignItems="center"
                gap={2.5}
                px={3}
                py={2}
                borderWidth="1px"
                borderColor="rgba(35, 120, 255, 0.18)"
                borderRadius="full"
                bg="osSurface"
                boxShadow="0 8px 24px rgba(35, 120, 255, 0.08)"
              >
                <Led />
                <Text
                  fontFamily="mono"
                  fontSize={{ base: '9px', md: '10px' }}
                  fontWeight="bold"
                  letterSpacing="0.16em"
                  textTransform="uppercase"
                  color="osAccent"
                >
                  {t.hero.eyebrow}
                </Text>
              </Flex>
            </Reveal>

            <Reveal delay={0.05}>
              <Heading
                as="h1"
                mt={6}
                fontFamily="heading"
                fontSize={{ base: '2.75rem', md: '3.5rem', lg: '4.5rem' }}
                lineHeight="0.98"
                letterSpacing="-0.045em"
                fontWeight="bold"
                color="osText"
                maxW="680px"
              >
                {t.hero.headlineLead}{' '}
                <Box
                  as="span"
                  display="inline-block"
                  bgGradient="linear(to right, osAccent, #12B9C8, osMint)"
                  bgClip="text"
                  color="transparent"
                >
                  {t.hero.headlineAccent}
                </Box>
              </Heading>
            </Reveal>

            <Reveal delay={0.1}>
              <Text
                mt={4}
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.18em"
                textTransform="uppercase"
                color="osAccent"
              >
                {t.role.fullstackMobile}
              </Text>
            </Reveal>

            <Reveal delay={0.15}>
              <Flex
                mt={3}
                flexWrap="wrap"
                alignItems="center"
                gap={2}
                fontFamily="mono"
                fontSize="11px"
                letterSpacing="0.14em"
                textTransform="uppercase"
                color="osTextMuted"
              >
                {t.system.tagline.map((line, position) => (
                  <Flex key={line} alignItems="center" gap={2}>
                    {position > 0 && (
                      <Box
                        aria-hidden="true"
                        as="span"
                        boxSize="4px"
                        borderRadius="full"
                        bg="osLime"
                      />
                    )}
                    {line}
                  </Flex>
                ))}
              </Flex>
            </Reveal>

            <Reveal delay={0.2}>
              <Text
                mt={6}
                maxW="480px"
                fontSize={{ base: '15px', md: '16px' }}
                lineHeight="1.8"
                color="osTextSecondary"
              >
                {t.hero.intro}
              </Text>
            </Reveal>

            <Reveal delay={0.25}>
              <Flex mt={7} gap={3} flexWrap="wrap" alignItems="center">
                <MagneticButton onClick={handleEnter}>
                  {t.system.enter}
                </MagneticButton>

                <MagneticButton onClick={openQuickView} variant="outline">
                  {t.shell.quickView}
                </MagneticButton>

                <MagneticButton href="/works" variant="ghost">
                  {t.sections.cases.labels.archive} →
                </MagneticButton>
              </Flex>
            </Reveal>

            <Reveal delay={0.3}>
              {/** Avatar stack + one line of positioning. Decorative mark row. */}
              <Flex mt={8} alignItems="center" gap={3.5}>
                <Flex aria-hidden="true" pl={1} flexShrink={0}>
                  {[
                    { glyph: 'H', bg: 'linear-gradient(135deg, #2378FF, #1763D6)', color: '#FFFFFF' },
                    { glyph: '{ }', bg: 'linear-gradient(135deg, #52E6BD, #2378FF)', color: '#FFFFFF' },
                    { glyph: '✳', bg: 'linear-gradient(135deg, #C7FF4A, #52E6BD)', color: '#102D48' },
                  ].map((avatar) => (
                    <Box
                      key={avatar.glyph}
                      as="span"
                      display="grid"
                      placeItems="center"
                      boxSize="27px"
                      borderRadius="full"
                      bg={avatar.bg}
                      color={avatar.color}
                      border="2px solid"
                      borderColor="osBg"
                      ml="-5px"
                      fontSize="11px"
                      fontWeight="bold"
                      whiteSpace="nowrap"
                    >
                      {avatar.glyph}
                    </Box>
                  ))}
                </Flex>

                <Text fontSize="11px" lineHeight="1.7" color="osTextMuted">
                  <Text as="span" fontWeight="bold" color="osText">
                    {t.hero.proofStrong}
                  </Text>
                  <br />
                  {t.hero.proofNote}
                </Text>
              </Flex>
            </Reveal>
          </Box>

          <Box flex="1 1 0" minW={0} w="100%">
            <Reveal delay={0.15}>
              {/**
               * Stage: glow, two orbit rings, sparks and the floating notes
               * from the reference, all decorative and all behind the world
               * (z-index), so they never cover the readout or swallow a click.
               */}
              <Box position="relative">
                <Box
                  aria-hidden="true"
                  position="absolute"
                  left="50%"
                  top={{ base: '130px', sm: '170px', md: '210px' }}
                  transform="translate(-50%, -50%)"
                  w={{ base: '320px', md: '420px' }}
                  h={{ base: '320px', md: '420px' }}
                  borderRadius="full"
                  bg="radial-gradient(circle, rgba(82, 230, 189, 0.32), rgba(35, 120, 255, 0.14) 46%, transparent 70%)"
                  filter="blur(10px)"
                  pointerEvents="none"
                  zIndex={0}
                />

                <Box
                  aria-hidden="true"
                  position="absolute"
                  left={{ base: '50%', md: '54%' }}
                  top={{ base: '130px', sm: '170px', md: '210px' }}
                  transform="translate(-50%, -50%) rotate(-24deg)"
                  w={{ base: '140%', md: '116%' }}
                  h={{ base: '210px', md: '250px' }}
                  border="1px solid"
                  borderColor="rgba(35, 120, 255, 0.28)"
                  borderRadius="full"
                  className="os-orbit-a"
                  pointerEvents="none"
                  zIndex={0}
                />

                <Box
                  aria-hidden="true"
                  position="absolute"
                  left={{ base: '50%', md: '54%' }}
                  top={{ base: '130px', sm: '170px', md: '210px' }}
                  transform="translate(-50%, -50%) rotate(54deg)"
                  w={{ base: '130%', md: '106%' }}
                  h={{ base: '320px', md: '400px' }}
                  border="1px solid"
                  borderColor="rgba(82, 230, 189, 0.45)"
                  borderRadius="full"
                  className="os-orbit-b"
                  pointerEvents="none"
                  zIndex={0}
                />

                {/** Four twinkling sparks. Pure decoration, so they are
                    hidden from assistive tech and never intercept input. */}
                {[
                  { glyph: '✦', top: '4%', right: '9%', size: '24px', color: 'osAccent', delay: '0s' },
                  { glyph: '✳', top: '28%', left: '-4px', size: '20px', color: 'osMint', delay: '-1s' },
                  { glyph: '✧', top: '57%', right: '-4px', size: '22px', color: 'osCoral', delay: '-2s' },
                  { glyph: '✳', top: '13%', left: '7%', size: '16px', color: 'osLimeDeep', delay: '-2.6s' },
                ].map((spark) => (
                  <Box
                    key={`${spark.glyph}-${spark.top}`}
                    aria-hidden="true"
                    position="absolute"
                    top={spark.top}
                    left={spark.left}
                    right={spark.right}
                    fontSize={spark.size}
                    lineHeight={1}
                    color={spark.color}
                    className="os-spark"
                    pointerEvents="none"
                    zIndex={3}
                    style={{ animationDelay: spark.delay }}
                  >
                    {spark.glyph}
                  </Box>
                ))}

                {/**
                 * The scene slot pairs the 3D world with a real fallback: the
                 * terminal stays in normal flow below it, so the hero remains
                 * readable without WebGL, before the model loads, under reduced
                 * motion and for crawlers.
                 */}
              <Box
                data-scene-slot="workstation"
                position="relative"
                overflow="hidden"
                role="group"
                aria-label={t.hero.readoutTitle}
                zIndex={1}
              >
                {sceneStatus !== 'unavailable' && (
                  <Box
                    aria-hidden="true"
                    /**
                     * The world is a first-class element in normal flow on
                     * EVERY breakpoint: it renders above the terminal and
                     * never covers it (the previous desktop overlay sat on
                     * top of the readout). The terminal below stays as the
                     * permanent fallback — visible without WebGL, before the
                     * model loads, under reduced motion and for crawlers.
                     * Pure CSS, no JS breakpoint, single WebGL context.
                     */
                    position="relative"
                    height={{ base: '260px', sm: '340px', md: '420px' }}
                    mb={4}
                    borderRadius="lg"
                    borderStyle="solid"
                    borderWidth="1px"
                    borderColor="osBorder"
                    bg="linear-gradient(180deg, #EAF9FF 0%, #EDFFF5 100%)"
                    boxShadow="0 16px 40px rgba(35, 120, 255, 0.10)"
                    opacity={sceneStatus === 'ready' ? 1 : 0}
                    transition="opacity 700ms ease"
                    pointerEvents={sceneStatus === 'ready' ? 'auto' : 'none'}
                  >
                    <WorkstationScene
                      onStatus={handleSceneStatus}
                      systemName={t.system.name}
                      systemStatus={t.system.status}
                      domains={t.system.domains}
                      onHoverArea={setHoveredArea}
                      onActivateArea={handleActivateArea}
                      onReady={handleSceneReady}
                    />

                    {/**
                     * Hover chip (§8): appears over the scene while an object
                     * is hot. Decorative only — screen readers get the same
                     * facts from the proof panel — so it hides from a11y.
                     */}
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
                        boxShadow="0 10px 26px rgba(35, 120, 255, 0.18)"
                        pointerEvents="none"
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
                )}

                {/*
                 * The terminal is the permanent fallback: visible without
                 * WebGL, before the model loads, under reduced motion and for
                 * crawlers. The 3D world sits above it once it is ready.
                 */}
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

                  <ReadoutRow label={t.common.years}>
                    {metrics.years.value}
                  </ReadoutRow>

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

              {/**
               * The reference's floating notes. lg and up only: below that
               * there is no room around the world without covering it.
               */}
              {t.hero.floatCards.map((card, index) => {
                const placement = floatPositions[index % floatPositions.length];
                const tint = floatTints[index % floatTints.length];

                return (
                  <Box
                    key={card.title}
                    aria-hidden="true"
                    display={{ base: 'none', lg: 'flex' }}
                    position="absolute"
                    top={placement.top}
                    left={placement.left}
                    right={placement.right}
                    alignItems="center"
                    gap={2.5}
                    px={3}
                    py={2.5}
                    maxW="190px"
                    bg="osSurface"
                    backdropFilter="blur(12px)"
                    borderWidth="1px"
                    borderColor="osBorder"
                    borderRadius="18px"
                    boxShadow="0 18px 45px rgba(35, 120, 255, 0.14)"
                    className="os-float"
                    pointerEvents="none"
                    zIndex={3}
                    style={{ animationDelay: `${index * -1.25}s` }}
                  >
                    <Box
                      display="grid"
                      placeItems="center"
                      flexShrink={0}
                      boxSize="34px"
                      borderRadius="12px"
                      bg={tint.bg}
                      color={tint.color}
                      fontSize="15px"
                    >
                      {card.icon}
                    </Box>
                    <Box minW={0}>
                      <Text fontSize="11px" fontWeight="bold" color="osText" noOfLines={1}>
                        {card.title}
                      </Text>
                      <Text fontSize="9px" color="osTextMuted" noOfLines={1}>
                        {card.note}
                      </Text>
                    </Box>
                  </Box>
                );
              })}
              </Box>
            </Reveal>
          </Box>
        </Flex>

        {/** Bottom-centre scroll cue, matching the reference composition. */}
        <Flex
          mt={{ base: 8, md: 4 }}
          justifyContent="center"
          alignItems="center"
          gap={3}
        >
          <Box
            aria-hidden="true"
            w="1px"
            h="26px"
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

      {panelOpen && panelArea && (
        <AreaProofPanel
          area={worldAreaMap[panelArea]}
          onClose={handlePanelClose}
        />
      )}

      {panelOpen && !panelArea && (
        <QuickViewPanel onClose={handlePanelClose} />
      )}
    </Box>
  );
};
