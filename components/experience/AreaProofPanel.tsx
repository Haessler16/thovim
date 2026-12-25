import {
  Box,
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
import NextLink from 'next/link';

import { Chip } from './ExperienceSection';
import { Glow } from '../ui/Glow';
import { Metric } from '../ui/Metric';
import { experienceCases } from '../../lib/experience/cases';
import { metricsForCase } from '../../lib/experience/metrics';
import { nexxoProductUrl } from '../../lib/experience/nexxo';
import { useExperienceTranslation } from '../../lib/experience/dictionaries';
import type { WorldArea } from '../../lib/experience/content';

/**
 * Proof panel for one world area (§8): object → camera dolly → information →
 * proof. Case-backed areas show the case file, its metrics and the deep dive;
 * section-backed areas (ARCHITECTURE / AI / HUMAN) show their pipeline and
 * jump into the page instead. Everything is HTML — the 3D object is only the
 * door to it.
 */
export const AreaProofPanel = ({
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
  const sectionDetails: Partial<
    Record<
      WorldArea['id'],
      { description: string; label: string; items: string[] }
    >
  > = {
    architecture: {
      description: t.world.areas.architecture,
      label: t.world.labels.layers,
      items: ['MOBILE APP', 'API', 'AUTH', 'SERVICES', 'DATABASE'],
    },
    ai: {
      description: t.world.areas.ai,
      label: t.world.labels.pipeline,
      items: ['AI AGENT', 'MCP', 'N8N', 'INTERNAL SYSTEM', 'AUTOMATION'],
    },
    human: {
      description: t.world.areas.human,
      label: t.world.labels.interests,
      items: Object.values(t.sections.human.interests),
    },
  };
  const details = !caseCopy ? sectionDetails[area.id] : undefined;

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
          {details && (
            <>
              <Text fontSize="sm" lineHeight="1.7" color="osTextSecondary">
                {details.description}
              </Text>
              <Text
                mt={5}
                fontFamily="mono"
                fontSize="xs"
                letterSpacing="0.18em"
                textTransform="uppercase"
                color="osTextMuted"
              >
                {details.label}
              </Text>
              <Wrap spacing={2} mt={2}>
                {details.items.map((item) => (
                  <Chip key={item} active accentColor={accent}>
                    {item}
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
                <Flex flexWrap="wrap" gap={6}>
                  {caseMetrics.map((metric) => (
                    <Metric
                      key={metric.id}
                      value={metric.value}
                      label={t.metrics[metric.id].label}
                      size="sm"
                    />
                  ))}
                </Flex>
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
