import { Box, Flex, SimpleGrid, Text } from '@chakra-ui/react';

import { ExperienceSection } from './ExperienceSection';
import { Led } from '../ui/Glow';
import { Metric } from '../ui/Metric';
import { Reveal } from '../ui/Reveal';
import { experienceCases } from '../../lib/experience/cases';
import {
  isVerifiedMetric,
  metricList,
  verifiedMetricList,
} from '../../lib/experience/metrics';
import { sectionAnchor, sectionIndex } from '../../lib/experience/content';
import { useExperienceTranslation } from '../../lib/experience/dictionaries';

/**
 * PROOF.
 *
 * Outcomes, not skill bars. Every card links back to the case file it came
 * from, and each one declares where its number comes from:
 *
 *  - `owner-confirmed`: confirmed by the portfolio owner (first-party evidence)
 *  - `repository`: already documented in the portfolio/CV
 *  - `brief`: supplied in the brief and not yet verifiable in the repo
 *
 * The second group is flagged while running `next dev` and is hidden from
 * production builds, so a `brief` figure is never published as a confirmed
 * result until it is confirmed in `lib/experience/metrics.ts`.
 */
export const Proof = () => {
  const t = useExperienceTranslation();
  const showPendingState = process.env.NODE_ENV !== 'production';
  /** Dev preview shows unverified figures with their label; prod hides them. */
  const visibleMetrics = showPendingState ? metricList : verifiedMetricList;

  return (
    <ExperienceSection
      id={sectionAnchor('proof')}
      index={sectionIndex('proof')}
      title={t.nav.proof}
      lead={t.sections.proof.lead}
      tone="blue"
    >
      <SimpleGrid columns={{ base: 2, md: 3, lg: 4 }} spacing={{ base: 4, md: 6 }}>
        {visibleMetrics.map((metric, position) => {
          const copy = t.metrics[metric.id];
          const isVerified = isVerifiedMetric(metric);
          const evidenceHref = metric.caseId
            ? experienceCases[metric.caseId].legacyHref
            : undefined;

          const statusLabel = isVerified
            ? t.sections.proof.verified
            : showPendingState
              ? t.sections.proof.pending
              : '';

          return (
            <Reveal key={metric.id} delay={position * 0.05}>
              <Box
                className="os-hover-lift"
                bg="osSurface"
                borderWidth="1px"
                borderColor="osBorder"
                borderRadius="lg"
                p={5}
                height="100%"
              >
                <Flex alignItems="center" justifyContent="space-between" gap={2} mb={4}>
                  <Text
                    fontFamily="mono"
                    fontSize="10px"
                    letterSpacing="0.16em"
                    color={isVerified ? 'osMint' : 'osTextMuted'}
                  >
                    {statusLabel}
                  </Text>
                  <Led active={isVerified} />
                </Flex>

                <Metric
                  value={metric.value}
                  label={copy.label}
                  context={copy.context}
                  href={evidenceHref}
                  hrefLabel={t.sections.proof.evidence}
                />
              </Box>
            </Reveal>
          );
        })}
      </SimpleGrid>
    </ExperienceSection>
  );
};
