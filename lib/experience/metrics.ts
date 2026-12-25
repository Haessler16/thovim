import type { CaseId } from './cases';

/**
 * Production metrics.
 *
 * `source` records where each number comes from so nothing is published
 * without traceability:
 *
 *  - 'owner-confirmed': the portfolio owner explicitly confirmed the figure
 *    (Dec 25, 2026). This is first-party evidence, not an external source.
 *  - 'repository': the figure is already documented in this repo
 *    (legacy dictionaries / project pages / CV content).
 *  - 'brief': the figure was supplied in the project brief and is not yet
 *    verified. It stays hidden from production surfaces.
 *
 * Public surfaces (home, /recrutatech, case cards) read the helpers below,
 * which only return confirmed metrics (`owner-confirmed` or `repository`).
 * A `brief` metric stays in this file for traceability but is never published
 * as a confirmed result.
 *
 * Never add a metric here without a source.
 */
export const metricIds = [
  'years',
  'activeUsers',
  'monthlyUsers',
  'codeDuplication',
  'featureDelivery',
  'queryLatency',
  'testCoverage',
  'transactionSuccess',
  'productionBugs',
] as const;

export type MetricId = (typeof metricIds)[number];

export type MetricSource = 'owner-confirmed' | 'repository' | 'brief';

export interface MetricDefinition {
  id: MetricId;
  /** Displayed figure, e.g. "30K+". Kept as a string to preserve formatting. */
  value: string;
  source: MetricSource;
  /** Origin note for confirmed figures. Never an invented external source. */
  evidence?: string;
  /** Evidence: which case file this number belongs to. */
  caseId?: CaseId;
  /** Shown in the recruiter proof strip (max four, by design). */
  featured?: boolean;
}

const ownerConfirmation = 'Confirmed by the portfolio owner (2026-12-25)';

export const metrics: Record<MetricId, MetricDefinition> = {
  years: {
    id: 'years',
    value: '9+',
    source: 'owner-confirmed',
    evidence: ownerConfirmation,
  },
  activeUsers: {
    id: 'activeUsers',
    value: '30K+',
    source: 'owner-confirmed',
    evidence: ownerConfirmation,
    caseId: 'busi',
    featured: true,
  },
  monthlyUsers: {
    id: 'monthlyUsers',
    value: '5K+',
    source: 'brief',
    caseId: 'zumetrics',
  },
  codeDuplication: {
    id: 'codeDuplication',
    value: '40%',
    source: 'brief',
    caseId: 'busi',
  },
  featureDelivery: {
    id: 'featureDelivery',
    value: '25%',
    source: 'brief',
    caseId: 'busi',
  },
  queryLatency: {
    id: 'queryLatency',
    value: '40%',
    source: 'brief',
    caseId: 'zumetrics',
  },
  testCoverage: {
    id: 'testCoverage',
    value: '90%',
    source: 'brief',
    caseId: 'decentralfi',
  },
  transactionSuccess: {
    id: 'transactionSuccess',
    value: '99.8%',
    source: 'brief',
    caseId: 'decentralfi',
  },
  productionBugs: {
    id: 'productionBugs',
    value: '35%',
    source: 'brief',
    caseId: 'zumetrics',
  },
};

export const metricList: MetricDefinition[] = metricIds.map((id) => metrics[id]);

/** A number is publishable only when the owner confirmed it or the repo documents it. */
export const isVerifiedMetric = (metric: MetricDefinition): boolean =>
  metric.source === 'owner-confirmed' || metric.source === 'repository';

/** The only list public components should render. */
export const verifiedMetricList: MetricDefinition[] =
  metricList.filter(isVerifiedMetric);

/**
 * Single metric by id, or null when its source is not publishable.
 * Public components should read metrics through this helper so a `brief`
 * figure can never leak into production surfaces.
 */
export const getVerifiedMetric = (id: MetricId): MetricDefinition | null => {
  const metric = metrics[id];
  return isVerifiedMetric(metric) ? metric : null;
};

/**
 * Headline numbers for /recrutatech and the quick view.
 *
 * Only verified, case-backed outcomes qualify. `years` is verified too, but it
 * already leads the recruiter hero (`9+ years`), so it is not repeated in the
 * proof strip. Any `brief` figure is excluded even if someone flags it later.
 */
export const featuredMetricIds: MetricId[] = verifiedMetricList
  .filter((metric) => metric.featured && metric.caseId)
  .map((metric) => metric.id);

/** Verified metrics attached to one case; empty when nothing is confirmed. */
export const metricsForCase = (caseId: CaseId): MetricDefinition[] =>
  verifiedMetricList.filter((metric) => metric.caseId === caseId);
