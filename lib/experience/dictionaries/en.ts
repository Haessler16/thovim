import type {
  AiQuestionId,
  ArchitectureLayerId,
  ExperienceSectionId,
  HumanInterestId,
  LookingForId,
  NowFocusId,
  NowPriorityId,
  ProblemId,
  ToolId,
  WhatIBuildId,
  WorldAreaId,
} from '../content';
import type {
  NexxoConceptId,
  NexxoFlowId,
  NexxoPrincipleKey,
  NexxoTimelineKey,
  NexxoUseCaseId,
} from '../nexxo';
import type { CaseId } from '../cases';
import type { MetricId } from '../metrics';

/**
 * HAESSLER WORLD dictionary (English).
 *
 * Declared WITHOUT `as const` on purpose: `as const` narrows every string to a
 * literal type and makes the ES-style `const pt: ExperienceDictionary = {...}`
 * assignment fail. The legacy dictionaries follow the same rule.
 *
 * Typed maps are used for id-keyed copy (`Record<MetricId, ...>`), so adding a
 * metric/case id in the data layer immediately surfaces a type error here and
 * in `es.ts` / `pt.ts` until every locale is written. That is the parity
 * guarantee.
 */
export const en = {
  meta: {
    title: 'Haessler León — Full Stack & Mobile Engineer',
    description:
      'HAESSLER WORLD — a small interactive 3D engineering world by Haessler León, Full Stack & Mobile Engineer with 9+ years building production web, mobile and backend systems in Curitiba, Brazil.',
    recruiterDescription:
      'Haessler León — Full Stack & Mobile Engineer with 9+ years building production web, mobile and backend systems. Curitiba, Brazil.',
  },
  system: {
    name: 'HΛESSLER_WORLD',
    status: 'SYSTEM ONLINE',
    enter: 'ENTER WORLD',
    /** Four domains rendered on the 3D monitor screen. */
    domains: ['FULL STACK', 'MOBILE', 'ARCHITECTURE', 'AI'],
    tagline: [
      'FULL STACK ENGINEER',
      'MOBILE ENGINEER',
      'TECH LEAD',
      '9+ YEARS EXPERIENCE',
    ],
  },
  shell: {
    skipToContent: 'Skip to content',
    quickView: 'Quick View',
    classicPortfolio: 'Classic Portfolio',
    language: 'Language',
    toggleTheme: 'Toggle theme',
  },
  nav: {
    system: 'SYSTEM',
    proof: 'PROOF',
    problems: 'PROBLEMS',
    cases: 'CASES',
    architecture: 'ARCHITECTURE',
    aiLab: 'AI LAB',
    human: 'HUMAN',
    now: 'NOW',
    contact: 'CONTACT',
  } satisfies Record<ExperienceSectionId, string>,
  role: {
    fullstackMobile: 'Full Stack & Mobile Engineer',
  },
  common: {
    linkedin: 'LinkedIn',
    github: 'GitHub',
    email: 'Email',
    cv: 'CV',
    whatsapp: 'WhatsApp',
    location: 'Location',
    years: 'Years',
    backHome: 'Back to start',
  },
  metrics: {
    years: {
      label: 'YEARS ENGINEERING',
      context: 'Web, mobile and backend, in production.',
    },
    activeUsers: {
      label: 'ACTIVE USERS',
      context: 'Busi Boletos — passenger and operator apps.',
    },
    monthlyUsers: {
      label: 'MONTHLY USERS',
      context: 'Zumetrics — social analytics PWA.',
    },
    codeDuplication: {
      label: 'LESS CODE DUPLICATION',
      context: 'Busi — shared architecture, web + mobile.',
    },
    featureDelivery: {
      label: 'FASTER FEATURE DELIVERY',
      context: 'Busi — one codebase for web and mobile.',
    },
    queryLatency: {
      label: 'LOWER QUERY LATENCY',
      context: 'Zumetrics — Node.js / GraphQL data layer.',
    },
    testCoverage: {
      label: 'CRITICAL TEST COVERAGE',
      context: 'DecentralFi — wallet and transaction flows.',
    },
    transactionSuccess: {
      label: 'TRANSACTION SUCCESS',
      context: 'DecentralFi — on-chain transactions.',
    },
    productionBugs: {
      label: 'FEWER PRODUCTION BUGS',
      context: 'Zumetrics — production dashboards.',
    },
  } satisfies Record<MetricId, { label: string; context: string }>,
  cases: {
    busi: {
      title: 'Busi Boletos',
      category: 'PUBLIC TRANSPORT',
      role: 'Mobile / Frontend Engineer',
      summary:
        'A digital platform transforming public transportation in Latin America: apps for passengers and operators, digital ticket management and payment integrations.',
    },
    decentralfi: {
      title: 'DecentralFi',
      category: 'WEB3 / CRYPTO',
      role: 'Web3 / Frontend Developer',
      summary:
        'A decentralized web application for cryptocurrency transactions, wallet creation and management, market data and liquidity management on Thorchain.',
    },
    zumetrics: {
      title: 'Zumetrics',
      category: 'DATA / DASHBOARDS',
      role: 'Tech Lead / Full-Stack',
      summary:
        'A PWA to view and manage social media metrics, with a Node.js backend and custom data visualisation built for scale.',
    },
  } satisfies Record<
    CaseId,
    { title: string; category: string; role: string; summary: string }
  >,
  recruiter: {
    eyebrow: 'WE PROBABLY JUST MET.',
    metaSeparator: '·',
    sceneTitle: 'RECRUTATECH 2026',
    proofTitle: 'PROOF',
    whatIBuildTitle: 'WHAT I BUILD',
    casesTitle: 'SELECTED WORK',
    lookingForTitle: "WHAT I'M LOOKING FOR",
    contactTitle: 'GET IN TOUCH',
    statement: "LET'S BUILD SOMETHING",
    exploreFull: 'EXPLORE FULL EXPERIENCE',
    viewCase: 'OPEN CASE FILE',
    viewLive: 'LIVE SITE',
    sourceNfc: 'Opened from the NFC card.',
    sourceQr: 'Opened from the QR code.',
    whatIBuild: {
      fullStack: 'Full-stack applications',
      mobile: 'Mobile applications',
      backend: 'Backend systems',
      architecture: 'Architecture',
      aiAutomation: 'AI / automation',
    } satisfies Record<WhatIBuildId, string>,
    lookingFor: {
      softwareEngineering: 'Software engineering opportunities',
      fullStack: 'Full stack',
      mobile: 'Mobile',
      architectureLeadership: 'Architecture / technical leadership',
      aiAutomation: 'AI / automation',
    } satisfies Record<LookingForId, string>,
  },
  world: {
    /** Display names for the interactive world areas. */
    areaNames: {
      mobile: 'MOBILE',
      web3: 'WEB3',
      backend: 'BACKEND',
      architecture: 'ARCHITECTURE',
      ai: 'AI',
      human: 'HUMAN',
      nexxo: 'NEXXO',
    } satisfies Record<WorldAreaId, string>,
    /** 20-second recruiter drawer for the NEXXO area (§17). */
    nexxo: {
      tagline: 'PRODUCT LAB',
      subtitle: 'Personal Fintech Product',
      oneLiner:
        'Shared expenses. Currency reference. Indexed value. Automated netting.',
      explore: 'EXPLORE PRODUCT',
      caseStudy: 'OPEN PRODUCT LAB',
    },
    /** Panel copy for areas without a case file (one sentence each). */
    areas: {
      architecture:
        'How a request travels through the system — and what each layer costs.',
      ai: 'Agents that reach internal systems through MCP, orchestrated with n8n.',
      human: 'The same curiosity, applied without a ticket.',
    } satisfies Record<'architecture' | 'ai' | 'human', string>,
    labels: {
      proof: 'PROOF',
      viewCase: 'VIEW CASE STUDY',
      openSection: 'OPEN IN THE PAGE',
      layers: 'LAYERS',
      pipeline: 'PIPELINE',
      interests: 'INTERESTS',
      close: 'CLOSE',
    },
  },
  /**
   * NEXXO PRODUCT LAB copy. Every claim is sourced from the official site
   * (nexxoapp.com, /about) or the legacy `/works/nexxo` page; see the data
   * layer header in `lib/experience/nexxo.ts`.
   */
  nexxo: {
    eyebrow: 'NEXXO',
    title: 'PRODUCT LAB',
    category: 'PERSONAL PRODUCT / FINTECH',
    problemTitle: 'THE PROBLEM',
    problem:
      'Shared expenses become difficult to settle fairly when the local currency changes in value between the moment an expense is paid and the moment the group settles the balance.',
    productTitle: 'THE PRODUCT',
    product:
      'Nexxo is a platform for shared expenses that introduces monetary indexing: an expense is recorded in local currency while keeping an equivalent reference value, so balances stay fair while they are open.',
    conceptsTitle: 'CORE CONCEPTS',
    concepts: {
      sharedExpenses: 'Shared expenses',
      currencyReference: 'Currency reference',
      indexing: 'Monetary indexing',
      netting: 'Netting',
      settlement: 'Settlement',
    } satisfies Record<NexxoConceptId, string>,
    useCasesTitle: 'USE CASES',
    useCases: {
      friendsTravelling: 'Friends travelling together',
      couples: 'Couples',
      roommates: 'Roommates',
      families: 'Families',
      smallTeams: 'Small teams',
      volatileEnvironments: 'Volatile-currency environments',
    } satisfies Record<NexxoUseCaseId, string>,
    flowTitle: 'DATA FLOW',
    flowHint: 'HOVER A NODE',
    flow: {
      expense: 'EXPENSE',
      localCurrency: 'LOCAL CURRENCY',
      referenceValue: 'REFERENCE VALUE',
      groupBalances: 'GROUP BALANCES',
      netting: 'NETTING',
      settlement: 'SETTLEMENT',
    } satisfies Record<NexxoFlowId, string>,
    flowDetail: {
      expense: 'Someone pays for the group and records it.',
      localCurrency: 'The amount is captured in the currency it was paid in.',
      referenceValue: 'The expense is anchored to the group’s chosen stable reference.',
      groupBalances: 'Every member’s position updates from the indexed value.',
      netting: 'Opposite balances cancel out automatically.',
      settlement: 'What remains is a single, fair amount to settle.',
    } satisfies Record<NexxoFlowId, string>,
    whyTitle: 'WHY I BUILT IT',
    whyBody:
      'Nexxo started from a real problem: sharing expenses in Venezuela, where inflation and devaluation can erode the real value of money between the moment someone pays and the moment they are reimbursed. Indexed netting keeps the value fair while the balance is open.',
    principles: {
      fairness: 'Automated equity — paying what is fair should not require complex math.',
      speed: 'Money loses value over time; settlement should be instant.',
      protection: 'Indexed values protect the purchasing power of who pays and who receives.',
      community: 'A tool to keep harmony between friends.',
    } satisfies Record<NexxoPrincipleKey, string>,
    previewTitle: 'CONCEPT PREVIEW',
    previewTripLabel: 'TRIP',
    previewIllustrative: 'ILLUSTRATIVE — FROM THE OFFICIAL SITE',
    receives: 'receives',
    pays: 'pays',
    engineeringTitle: 'ENGINEERING',
    engineeringLead:
      'Verified from the product and the legacy portfolio. Nothing speculative.',
    stackLabel: 'STACK',
    platformsLabel: 'PLATFORMS',
    capabilitiesLabel: 'CAPABILITIES',
    timelineTitle: 'ORIGIN',
    timeline: {
      y2024:
        'Formalized the problem: groups advance value and recover less of it when reimbursement comes late.',
      y2025:
        'Turned that learning into product flows, language and educational content on indexed netting and the BCV rate.',
      y2026:
        'Expanded public validation with the waitlist, educational pages and documentation.',
    } satisfies Record<NexxoTimelineKey, string>,
    dataSources:
      'Public references: Banco Central de Venezuela (official exchange rate) and IMF (inflation context).',
    explore: 'EXPLORE NEXXO',
    caseStudy: 'READ THE CASE STUDY',
    backToWorld: 'BACK TO HAESSLER WORLD',
  },
  quickView: {
    title: 'RECRUITER BRIEF',
    close: 'CLOSE',
    yearsLabel: 'YEARS',
    locationLabel: 'LOCATION',
    stackLabel: 'CORE STACK',
    casesLabel: 'FLAGSHIP PROJECTS',
    lookingForLabel: 'LOOKING FOR',
    contactLabel: 'CONTACT',
    fullExperience: 'EXPLORE THE FULL WORLD',
    recruiterPage: 'RECRUITER PAGE',
  },
  boot: {
    /**
     * Boot log. Four short lines and no fake progress bar: the whole sequence
     * runs for about a second and can be skipped.
     */
    lines: [
      'HΛESSLER_WORLD 9.0 — BOOT',
      'MOUNTING WORKSPACE ....... OK',
      'INDEXING CASE FILES ..... 03',
      'SYSTEM ONLINE',
    ],
    skip: 'SKIP',
  },
  hero: {
    eyebrow: 'INTERACTIVE ENGINEERING WORLD',
    /** Display headline: lead + the word that carries the gradient. */
    headlineLead: 'I turn big ideas into',
    headlineAccent: 'digital worlds.',
    intro:
      'I build production systems across web, mobile and backend — and I care about the architecture behind them.',
    proofStrong: 'Product-minded engineering',
    proofNote: 'Building with curiosity and purpose.',
    /** Four small floating notes around the workstation stage. */
    floatCards: [
      { icon: '⌘', title: 'Clean code', note: 'Built to scale' },
      { icon: '✳', title: 'AI + ideas', note: 'Curiosity in motion' },
      { icon: '◈', title: 'Product thinking', note: 'Useful by design' },
      { icon: '↗', title: 'Ship it', note: 'Make it real' },
    ],
    readoutTitle: 'WORKSTATION.READOUT',
    readoutMeta: 'LIVE',
    scrollHint: 'SCROLL TO EXPLORE',
    exploreProjects: 'Explore projects',
    contactCta: 'Get in touch',
    stageHint: 'Select an object to open its case file',
    stageLoading: 'Preparing the workstation…',
    stageUnavailable: '3D scene unavailable — showing the technical readout.',
  },
  sections: {
    system: {
      lead: 'Full Stack & Mobile Engineer working across web, mobile and backend, with architecture as the through-line.',
      domainsLabel: 'DOMAINS',
      domains: ['FULL STACK', 'MOBILE', 'ARCHITECTURE', 'AI', 'PRODUCT'],
      stackLabel: 'CORE STACK',
      focusLabel: 'CURRENT FOCUS',
      focus: 'Production systems, architecture and product-focused engineering.',
    },
    proof: {
      lead: 'Numbers from production work, each one linked to the case file it came from.',
      evidence: 'EVIDENCE',
      verified: 'PORTFOLIO',
      /**
       * Only rendered while `process.env.NODE_ENV !== 'production'`, so a
       * figure that still needs confirming against the CV stays visible in
       * development and can never reach the published site as a hidden claim.
       */
      pending: 'TO CONFIRM',
    },
    tools: {
      /**
       * Technology Lab sits in the page flow but deliberately NOT in the
       * navigation: nine items is already the limit for a recruiter scanning
       * the bar, and this section is a support act for PROOF.
       */
      title: 'TECHNOLOGIES',
      lead: 'Technologies as tools: where they run, why they are there, and what came out of them.',
      labels: { where: 'WHERE', why: 'WHY', result: 'RESULT' },
      items: {
        react: {
          where: 'Frontend production applications',
          why: 'Component architecture and scalable UI',
          result: 'Busi — shared UI across web and mobile',
        },
        reactNative: {
          where: 'Mobile applications',
          why: 'One codebase for iOS and Android',
          result: 'Busi — 30K+ active users',
        },
        node: {
          where: 'Backend services',
          why: 'API architecture and data access',
          result: 'Zumetrics — aggregation moved into the data layer',
        },
        nestjs: {
          where: 'Backend architecture',
          why: 'Structured services and maintainability',
          result: '',
        },
        typescript: {
          where: 'Web, mobile and backend codebases',
          why: 'One type contract across layers',
          result: '',
        },
        graphql: {
          where: 'Data access layer',
          why: 'A single typed contract per client',
          result: 'Zumetrics — aggregation moved into the data layer',
        },
      } satisfies Record<
        ToolId,
        { where: string; why: string; result: string }
      >,
    },
    problems: {
      lead: 'Three real problems. Constraints first, then the decisions, the tradeoffs and what actually changed.',
      labels: {
        constraints: 'CONSTRAINTS',
        decisions: 'DECISIONS',
        tradeoffs: 'TRADEOFFS',
        stack: 'TOOLS',
        result: 'RESULT',
      },
      items: {
        scale: {
          title: 'A mobile app used daily by 30K+ people.',
          summary:
            'Passenger and operator apps for public transport, with digital tickets and payment integrations.',
          constraints: [
            'Payments and ticket validation sit in the same critical path.',
            'iOS and Android have to ship from the same feature work.',
            'The product keeps growing every release cycle.',
          ],
          decisions: [
            'Kept a single React Native / Expo codebase for both platforms.',
            'Shared UI and domain logic with the web application instead of writing it twice.',
            'Limited the native Swift / Kotlin surface to what the platform genuinely required.',
          ],
          tradeoffs: [
            'A shared codebase ships faster, but constrains deeply platform-specific work.',
            'Every native module adds surface area that has to be maintained.',
          ],
          result:
            '30K+ active users; web and mobile share one UI and domain layer.',
        },
        latency: {
          title: 'Query latency climbing on a live dashboard.',
          summary:
            'A metrics PWA where every dashboard view pushed more work onto the data layer.',
          constraints: [
            'The dashboard cannot go offline while it is being fixed.',
            'Different clients consume different slices of the same data.',
          ],
          decisions: [
            'Moved aggregation closer to the data layer instead of repeating it per client.',
            'Replaced chatty request patterns with a single typed contract per view.',
            'Measured the data layer before and after every change.',
          ],
          tradeoffs: [
            'One aggregated contract is cheaper per request but less flexible for one-off views.',
            'Caching hides slow queries unless it is measured, so latency stayed the metric of record.',
          ],
          result:
            'Aggregation moved closer to the data layer; queries measured before and after.',
        },
        duplication: {
          title: 'Two frontends duplicating the same product.',
          summary:
            'Web and mobile implemented overlapping features, so every change had to land twice.',
          constraints: [
            'The platform was already serving 30K+ active users.',
            'A rewrite was not an option.',
          ],
          decisions: [
            'Extracted the shared domain and UI logic into one layer consumed by both clients.',
            'Deleted duplicated implementations instead of keeping them in sync by hand.',
          ],
          tradeoffs: [
            'Shared code demands stricter boundaries and review discipline.',
            'Extraction costs time up front to pay back in later release cycles.',
          ],
          result:
            'Duplicated implementations removed; web and mobile consume one shared layer.',
        },
      } satisfies Record<
        ProblemId,
        {
          title: string;
          summary: string;
          constraints: string[];
          decisions: string[];
          tradeoffs: string[];
          result: string;
        }
      >,
    },
    cases: {
      lead: 'Three systems in production, in the order they shaped how I work.',
      labels: {
        stack: 'STACK',
        outcome: 'OUTCOME',
        role: 'ROLE',
        deepDive: 'FULL CASE STUDY',
        live: 'LIVE SITE',
        archive: 'MORE WORK',
      },
    },
    architecture: {
      lead: 'How a request travels through systems I build, and what each layer costs.',
      hint: 'SELECT A LAYER',
      labels: { why: 'WHY', tradeoff: 'TRADEOFF', channel: 'CHANNEL' },
      layers: {
        mobileApp: {
          label: 'MOBILE APP',
          why: 'The client is the product surface: device APIs, offline tolerance and release cycles live here.',
          tradeoff: 'More logic on the client means more places to version and test.',
        },
        api: {
          label: 'API',
          why: 'A single entry point keeps clients honest: validation, versioning and shaped responses.',
          tradeoff:
            'An entry point that does too much becomes the bottleneck for every client change.',
        },
        auth: {
          label: 'AUTH',
          why: 'Identity handled once and centrally, instead of once per client.',
          tradeoff:
            'Centralized auth is a shared dependency: an outage there stops everything upstream.',
        },
        services: {
          label: 'SERVICES',
          why: 'Domain boundaries keep business rules out of controllers and out of the UI.',
          tradeoff:
            'Splitting early costs more than it saves while the domain is still being understood.',
        },
        database: {
          label: 'DATABASE',
          why: 'The data model outlives the application, so schema decisions are the expensive ones.',
          tradeoff: 'Optimizing for one access pattern always penalizes another.',
        },
      } satisfies Record<
        ArchitectureLayerId,
        { label: string; why: string; tradeoff: string }
      >,
    },
    aiLab: {
      lead: 'AI and automation as plumbing: agents that reach internal systems through MCP, orchestrated with n8n.',
      askLabel: 'ASK HΛESSLER',
      askHint:
        'Answers come from this portfolio\u2019s structured data. Nothing is generated at runtime.',
      labels: { pipeline: 'PIPELINE', answer: 'ANSWER' },
      questions: {
        builds: {
          question: 'What do you build?',
          answer:
            'Full-stack and mobile products: React and React Native frontends, Node.js and NestJS services, and the architecture that connects them.',
        },
        stack: {
          question: "What's your strongest stack?",
          answer:
            'React, React Native, Node.js, Next.js and NestJS, in production. Busi Boletos (React Native, 30K+ active users) and Zumetrics (Next.js, GraphQL, Node.js) are the clearest examples.',
        },
        busi: {
          question: 'Tell me about Busi.',
          answer:
            'A public transport platform for Latin America: passenger and operator apps, digital tickets and payment integrations. 30K+ active users, with web and mobile sharing one UI and domain layer.',
        },
        architecture: {
          question: 'How do you approach architecture?',
          answer:
            'Boundaries first: keep business rules out of the UI and out of controllers, share only what is genuinely the same, and optimize the access pattern you can measure. The ARCHITECTURE section walks through the tradeoffs.',
        },
        ai: {
          question: 'What is your experience with AI?',
          answer:
            'Integrations rather than research: AI agents connected to internal systems through MCP, with n8n handling the automation in between.',
        },
        lookingFor: {
          question: 'What are you looking for?',
          answer:
            'Software engineering opportunities where full-stack, mobile and architecture work meet, including AI and automation.',
        },
      } satisfies Record<AiQuestionId, { question: string; answer: string }>,
    },
    human: {
      lead: 'Outside the editor.',
      interests: {
        comics: 'Comics',
        drawing: 'Drawing',
        music: 'Music',
        photography: 'Photography',
        machineLearning: 'Machine learning',
      } satisfies Record<HumanInterestId, string>,
      note: 'The same curiosity, applied without a ticket.',
    },
    now: {
      lead: 'Where I am and what I am working on.',
      labels: {
        location: 'LOCATION',
        focus: 'FOCUS',
        lookingFor: 'LOOKING FOR',
        priorities: 'CURRENT PRIORITIES',
      },
      focus: {
        fullStack: 'Full stack',
        mobile: 'Mobile',
        architecture: 'Architecture',
        ai: 'AI',
      } satisfies Record<NowFocusId, string>,
      priorities: {
        productionSystems: 'Production systems',
        architecture: 'Architecture',
        productEngineering: 'Product-focused engineering',
        aiAutomation: 'AI / automation',
      } satisfies Record<NowPriorityId, string>,
    },
    contact: {
      statement: "LET'S BUILD SOMETHING",
      lead: 'Open to software engineering opportunities across full-stack, mobile, architecture and AI automation.',
      classicHint: 'The original portfolio, still online.',
      recruiterHint: 'Short version for a screen or a badge scan.',
    },
  },
};

export type ExperienceDictionary = typeof en;
