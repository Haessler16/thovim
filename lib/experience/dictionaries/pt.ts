import type { WorldAreaId } from '../content';
import type {
  NexxoConceptId,
  NexxoFlowId,
  NexxoPrincipleKey,
  NexxoTimelineKey,
  NexxoUseCaseId,
} from '../nexxo';
import type { ExperienceDictionary } from './en';

/**
 * HAESSLER WORLD dictionary (Portuguese / pt-BR).
 *
 * Typed as `ExperienceDictionary`, so a missing or misspelled key here is a
 * compile error rather than an untranslated string in production.
 */
export const pt: ExperienceDictionary = {
  meta: {
    title: 'Haessler León — Engenheiro Full Stack & Mobile',
    description:
      'HAESSLER WORLD — um pequeno mundo de engenharia 3D interativo de Haessler León, Engenheiro Full Stack e Mobile com 9+ anos construindo sistemas web, mobile e backend em produção em Curitiba, Brasil.',
    recruiterDescription:
      'Haessler León — Engenheiro Full Stack e Mobile com 9+ anos construindo sistemas web, mobile e backend em produção. Curitiba, Brasil.',
  },
  system: {
    name: 'HΛESSLER_WORLD',
    status: 'SISTEMA ONLINE',
    enter: 'EXPLORAR O MUNDO',
    /** Quatro domínios renderizados na tela do monitor 3D. */
    domains: ['FULL STACK', 'MOBILE', 'ARQUITETURA', 'IA'],
    tagline: [
      'ENGENHEIRO FULL STACK',
      'ENGENHEIRO MOBILE',
      'TECH LEAD',
      '9+ ANOS DE EXPERIÊNCIA',
    ],
  },
  shell: {
    skipToContent: 'Ir para o conteúdo',
    quickView: 'Visão Rápida',
    classicPortfolio: 'Portfólio Clássico',
    language: 'Idioma',
    toggleTheme: 'Alternar tema',
  },
  nav: {
    system: 'SISTEMA',
    proof: 'EVIDÊNCIA',
    problems: 'PROBLEMAS',
    cases: 'CASOS',
    architecture: 'ARQUITETURA',
    aiLab: 'LAB DE IA',
    human: 'HUMANO',
    now: 'AGORA',
    contact: 'CONTATO',
  },
  role: {
    fullstackMobile: 'Engenheiro Full Stack & Mobile',
  },
  common: {
    linkedin: 'LinkedIn',
    github: 'GitHub',
    email: 'E-mail',
    cv: 'CV',
    whatsapp: 'WhatsApp',
    location: 'Localização',
    years: 'Anos',
    backHome: 'Voltar ao início',
  },
  metrics: {
    years: {
      label: 'ANOS DE ENGENHARIA',
      context: 'Web, mobile e backend, em produção.',
    },
    activeUsers: {
      label: 'USUÁRIOS ATIVOS',
      context: 'Busi Boletos — apps de passageiros e operadores.',
    },
    monthlyUsers: {
      label: 'USUÁRIOS MENSAIS',
      context: 'Zumetrics — PWA de analytics social.',
    },
    codeDuplication: {
      label: 'MENOS DUPLICAÇÃO DE CÓDIGO',
      context: 'Busi — arquitetura compartilhada, web + mobile.',
    },
    featureDelivery: {
      label: 'ENTREGA DE FEATURES MAIS RÁPIDA',
      context: 'Busi — uma base de código para web e mobile.',
    },
    queryLatency: {
      label: 'MENOS LATÊNCIA DE CONSULTA',
      context: 'Zumetrics — camada de dados Node.js / GraphQL.',
    },
    testCoverage: {
      label: 'COBERTURA DE TESTES CRÍTICOS',
      context: 'DecentralFi — fluxos de carteira e transações.',
    },
    transactionSuccess: {
      label: 'SUCESSO EM TRANSAÇÕES',
      context: 'DecentralFi — transações on-chain.',
    },
    productionBugs: {
      label: 'MENOS BUGS EM PRODUÇÃO',
      context: 'Zumetrics — dashboards em produção.',
    },
  },
  cases: {
    busi: {
      title: 'Busi Boletos',
      category: 'TRANSPORTE PÚBLICO',
      role: 'Engenheiro Mobile / Frontend',
      summary:
        'Uma plataforma digital que transforma o transporte público na América Latina: apps para passageiros e operadores, gestão de bilhetes digitais e integrações de pagamento.',
    },
    decentralfi: {
      title: 'DecentralFi',
      category: 'WEB3 / CRIPTO',
      role: 'Desenvolvedor Web3 / Frontend',
      summary:
        'Uma aplicação web descentralizada para transações com criptomoedas, criação e gestão de carteiras, dados de mercado e gestão de liquidez na Thorchain.',
    },
    zumetrics: {
      title: 'Zumetrics',
      category: 'DADOS / DASHBOARDS',
      role: 'Tech Lead / Full-Stack',
      summary:
        'Uma PWA para visualizar e gerenciar métricas de redes sociais, com backend em Node.js e visualização de dados customizada.',
    },
  },
  recruiter: {
    eyebrow: 'PROVAVELMENTE ACABAMOS DE NOS CONHECER.',
    metaSeparator: '·',
    sceneTitle: 'RECRUTATECH 2026',
    proofTitle: 'EVIDÊNCIA',
    whatIBuildTitle: 'O QUE EU CONSTRUO',
    casesTitle: 'TRABALHOS SELECIONADOS',
    lookingForTitle: 'O QUE EU BUSCO',
    contactTitle: 'FALE COMIGO',
    statement: 'VAMOS CONSTRUIR ALGO',
    exploreFull: 'VER EXPERIÊNCIA COMPLETA',
    viewCase: 'ABRIR ESTUDO DE CASO',
    viewLive: 'SITE AO VIVO',
    sourceNfc: 'Aberto pelo cartão NFC.',
    sourceQr: 'Aberto pelo código QR.',
    whatIBuild: {
      fullStack: 'Aplicações full-stack',
      mobile: 'Aplicações mobile',
      backend: 'Sistemas de backend',
      architecture: 'Arquitetura',
      aiAutomation: 'IA / automação',
    },
    lookingFor: {
      softwareEngineering: 'Oportunidades em engenharia de software',
      fullStack: 'Full stack',
      mobile: 'Mobile',
      architectureLeadership: 'Arquitetura / liderança técnica',
      aiAutomation: 'IA / automação',
    },
  },
  world: {
    areaNames: {
      mobile: 'MOBILE',
      web3: 'WEB3',
      backend: 'BACKEND',
      architecture: 'ARQUITETURA',
      ai: 'IA',
      human: 'HUMANO',
      nexxo: 'NEXXO',
    } satisfies Record<WorldAreaId, string>,
    /** Drawer de 20 segundos para a área NEXXO (§17). */
    nexxo: {
      tagline: 'PRODUCT LAB',
      subtitle: 'Produto Fintech Pessoal',
      oneLiner:
        'Despesas compartilhadas. Referência de moeda. Valor indexado. Neteo automatizado.',
      explore: 'EXPLORAR PRODUTO',
      caseStudy: 'ABRIR PRODUCT LAB',
    },
    areas: {
      architecture:
        'Como uma requisição atravessa o sistema — e o que cada camada custa.',
      ai: 'Agentes que alcançam sistemas internos via MCP, orquestrados com n8n.',
      human: 'A mesma curiosidade, aplicada sem ticket.',
    } satisfies Record<'architecture' | 'ai' | 'human', string>,
    labels: {
      proof: 'EVIDÊNCIA',
      viewCase: 'VER ESTUDO DE CASO',
      openSection: 'ABRIR NA PÁGINA',
      layers: 'CAMADAS',
      pipeline: 'PIPELINE',
      interests: 'INTERESSES',
      close: 'FECHAR',
    },
  },
  /**
   * Copy do NEXXO PRODUCT LAB. Toda afirmação vem do site oficial
   * (nexxoapp.com, /about) ou da página legacy `/works/nexxo`.
   */
  nexxo: {
    eyebrow: 'NEXXO',
    title: 'PRODUCT LAB',
    category: 'PRODUTO PESSOAL / FINTECH',
    problemTitle: 'O PROBLEMA',
    problem:
      'Dividir despesas de forma justa fica difícil quando a moeda local muda de valor entre o momento do pagamento e o momento em que o grupo acerta o saldo.',
    productTitle: 'O PRODUTO',
    product:
      'Nexxo é uma plataforma de despesas compartilhadas que introduz indexação monetária: o gasto é registrado na moeda local mantendo um valor de referência equivalente, então os saldos permanecem justos enquanto estiverem abertos.',
    conceptsTitle: 'CONCEITOS CENTRAIS',
    concepts: {
      sharedExpenses: 'Despesas compartilhadas',
      currencyReference: 'Referência de moeda',
      indexing: 'Indexação monetária',
      netting: 'Neteo',
      settlement: 'Liquidação',
    } satisfies Record<NexxoConceptId, string>,
    useCasesTitle: 'CASOS DE USO',
    useCases: {
      friendsTravelling: 'Amigos viajando juntos',
      couples: 'Casais',
      roommates: 'Colegas de casa',
      families: 'Famílias',
      smallTeams: 'Equipes pequenas',
      volatileEnvironments: 'Ambientes de moeda volátil',
    } satisfies Record<NexxoUseCaseId, string>,
    flowTitle: 'FLUXO DE DADOS',
    flowHint: 'PASSE O CURSOR EM UM NÓ',
    flow: {
      expense: 'DESPESA',
      localCurrency: 'MOEDA LOCAL',
      referenceValue: 'VALOR DE REFERÊNCIA',
      groupBalances: 'SALDOS DO GRUPO',
      netting: 'NETEO',
      settlement: 'LIQUIDAÇÃO',
    } satisfies Record<NexxoFlowId, string>,
    flowDetail: {
      expense: 'Alguém paga pelo grupo e registra a despesa.',
      localCurrency: 'O valor é capturado na moeda em que foi pago.',
      referenceValue: 'A despesa é ancorada à referência estável escolhida pelo grupo.',
      groupBalances: 'A posição de cada membro é atualizada pelo valor indexado.',
      netting: 'Saldos opostos se cancelam automaticamente.',
      settlement: 'O que resta é um único valor justo para liquidar.',
    } satisfies Record<NexxoFlowId, string>,
    whyTitle: 'POR QUE EU CONSTRUI',
    whyBody:
      'O Nexxo nasceu de um problema real: dividir despesas na Venezuela, onde inflação e desvalorização podem corroer o valor real do dinheiro entre o momento em que alguém paga e o momento em que é reembolsado. O neteo indexado mantém o valor justo enquanto o saldo está aberto.',
    principles: {
      fairness: 'Equidade automatizada — pagar o justo não deveria exigir matemática complexa.',
      speed: 'O dinheiro perde valor com o tempo; a liquidação deve ser instantânea.',
      protection: 'Valores indexados protegem o poder de compra de quem paga e de quem recebe.',
      community: 'Uma ferramenta para manter a harmonia entre amigos.',
    } satisfies Record<NexxoPrincipleKey, string>,
    previewTitle: 'PREVISÃO DE CONCEITO',
    previewTripLabel: 'VIAGEM',
    previewIllustrative: 'ILUSTRATIVO — DO SITE OFICIAL',
    receives: 'recebe',
    pays: 'paga',
    engineeringTitle: 'ENGENHARIA',
    engineeringLead:
      'Verificado a partir do produto e do portfólio legacy. Nada especulativo.',
    stackLabel: 'STACK',
    platformsLabel: 'PLATAFORMAS',
    capabilitiesLabel: 'CAPACIDADES',
    timelineTitle: 'ORIGEM',
    timeline: {
      y2024:
        'Formalizamos o problema: grupos adiantam valor e recuperam menos dele quando o reembolso chega tarde.',
      y2025:
        'Transformamos esse aprendizado em fluxos de produto, linguagem e conteúdo educativo sobre neteo indexado e taxa BCV.',
      y2026:
        'Ampliamos a validação pública com a lista de espera, páginas educativas e documentação.',
    } satisfies Record<NexxoTimelineKey, string>,
    dataSources:
      'Referências públicas: Banco Central da Venezuela (câmbio oficial) e FMI (contexto de inflação).',
    explore: 'EXPLORAR O NEXXO',
    caseStudy: 'LER O ESTUDO DE CASO',
    backToWorld: 'VOLTAR AO HAESSLER WORLD',
  },
  quickView: {
    title: 'BRIEF PARA RECRUTADOR',
    close: 'FECHAR',
    yearsLabel: 'ANOS',
    locationLabel: 'LOCALIZAÇÃO',
    stackLabel: 'STACK PRINCIPAL',
    casesLabel: 'PROJETOS PRINCIPAIS',
    lookingForLabel: 'BUSCANDO',
    contactLabel: 'CONTATO',
    fullExperience: 'EXPLORAR O MUNDO COMPLETO',
    recruiterPage: 'PÁGINA DO RECRUTADOR',
  },
  boot: {
    lines: [
      'HΛESSLER_WORLD 9.0 — BOOT',
      'MONTANDO WORKSPACE ....... OK',
      'INDEXANDO CASOS ......... 03',
      'SISTEMA ONLINE',
    ],
    skip: 'PULAR',
  },
  hero: {
    eyebrow: 'MUNDO DE ENGENHARIA INTERATIVO',
    headlineLead: 'Transformo grandes ideias em',
    headlineAccent: 'mundos digitais.',
    intro:
      'Construo sistemas em produção no web, mobile e backend — e me importa a arquitetura por trás deles.',
    proofStrong: 'Engenharia com mentalidade de produto',
    proofNote: 'Construo com curiosidade e propósito.',
    floatCards: [
      { icon: '⌘', title: 'Código limpo', note: 'Pronto para escalar' },
      { icon: '✳', title: 'IA + ideias', note: 'Curiosidade em movimento' },
      { icon: '◈', title: 'Produto primeiro', note: 'Útil por design' },
      { icon: '↗', title: 'Publicar', note: 'Tornar realidade' },
    ],
    readoutTitle: 'WORKSTATION.LEITURA',
    readoutMeta: 'AO VIVO',
    scrollHint: 'ROLE PARA EXPLORAR',
    exploreProjects: 'Explorar projetos',
    contactCta: 'Fale comigo',
    stageHint: 'Selecione um objeto para abrir o caso',
    stageLoading: 'Preparando a estação de trabalho…',
    stageUnavailable: 'Cena 3D indisponível — exibindo a leitura técnica.',
  },
  sections: {
    system: {
      lead: 'Engenheiro Full Stack & Mobile atuando em web, mobile e backend, com arquitetura como fio condutor.',
      domainsLabel: 'DOMÍNIOS',
      domains: ['FULL STACK', 'MOBILE', 'ARQUITETURA', 'IA', 'PRODUTO'],
      stackLabel: 'STACK PRINCIPAL',
      focusLabel: 'FOCO ATUAL',
      focus: 'Sistemas em produção, arquitetura e engenharia orientada a produto.',
    },
    proof: {
      lead: 'Números do trabalho em produção, cada um ligado ao estudo de caso de onde veio.',
      evidence: 'EVIDÊNCIA',
      verified: 'PORTFÓLIO',
      pending: 'A CONFIRMAR',
    },
    tools: {
      title: 'TECNOLOGIAS',
      lead: 'Tecnologias como ferramentas: onde rodam, por que estão lá e o que saiu disso.',
      labels: { where: 'ONDE', why: 'POR QUÊ', result: 'RESULTADO' },
      items: {
        react: {
          where: 'Aplicações frontend em produção',
          why: 'Arquitetura de componentes e UI escalável',
          result: 'Busi — UI compartilhada entre web e mobile',
        },
        reactNative: {
          where: 'Aplicações mobile',
          why: 'Uma base de código para iOS e Android',
          result: 'Busi — 30K+ usuários ativos',
        },
        node: {
          where: 'Serviços de backend',
          why: 'Arquitetura de API e acesso a dados',
          result: 'Zumetrics — agregação movida para a camada de dados',
        },
        nestjs: {
          where: 'Arquitetura de backend',
          why: 'Serviços estruturados e manutenibilidade',
          result: '',
        },
        typescript: {
          where: 'Bases de código web, mobile e backend',
          why: 'Um contrato de tipos entre camadas',
          result: '',
        },
        graphql: {
          where: 'Camada de acesso a dados',
          why: 'Um contrato tipado por cliente',
          result: 'Zumetrics — agregação movida para a camada de dados',
        },
      },
    },
    problems: {
      lead: 'Três problemas reais. Primeiro as restrições, depois as decisões, os tradeoffs e o que mudou.',
      labels: {
        constraints: 'RESTRIÇÕES',
        decisions: 'DECISÕES',
        tradeoffs: 'TRADEOFFS',
        stack: 'FERRAMENTAS',
        result: 'RESULTADO',
      },
      items: {
        scale: {
          title: 'Um app mobile usado diariamente por 30K+ pessoas.',
          summary:
            'Apps para passageiros e operadores de transporte público, com bilhetes digitais e integrações de pagamento.',
          constraints: [
            'Pagamento e validação de bilhete estão no mesmo caminho crítico.',
            'iOS e Android precisam sair do mesmo trabalho de feature.',
            'O produto cresce a cada ciclo de release.',
          ],
          decisions: [
            'Mantive uma única base React Native / Expo para as duas plataformas.',
            'Compartilhei UI e lógica de domínio com a aplicação web em vez de escrever duas vezes.',
            'Limitei a superfície nativa em Swift / Kotlin ao que a plataforma realmente exigia.',
          ],
          tradeoffs: [
            'Uma base compartilhada entrega mais rápido, mas limita trabalho muito específico de plataforma.',
            'Cada módulo nativo adiciona superfície para manter.',
          ],
          result:
            '30K+ usuários ativos; web e mobile compartilham uma camada de UI e domínio.',
        },
        latency: {
          title: 'Latência de consulta subindo em um dashboard em produção.',
          summary:
            'Uma PWA de métricas em que cada visualização jogava mais trabalho na camada de dados.',
          constraints: [
            'O dashboard não pode sair do ar enquanto é corrigido.',
            'Clientes diferentes consomem recortes diferentes dos mesmos dados.',
          ],
          decisions: [
            'Levei a agregação para mais perto da camada de dados em vez de repetir por cliente.',
            'Troquei padrões de múltiplas requisições por um contrato tipado por tela.',
            'Medi a camada de dados antes e depois de cada mudança.',
          ],
          tradeoffs: [
            'Um contrato agregado é mais barato por requisição, mas menos flexível para visões pontuais.',
            'Cache esconde consulta lenta se não for medido, então latência continuou sendo a métrica de referência.',
          ],
          result:
            'Agregação movida para a camada de dados; consultas medidas antes e depois.',
        },
        duplication: {
          title: 'Dois frontends duplicando o mesmo produto.',
          summary:
            'Web e mobile implementavam features sobrepostas, então cada mudança precisava ser feita duas vezes.',
          constraints: [
            'A plataforma já atendia 30K+ usuários ativos.',
            'Reescrever não era uma opção.',
          ],
          decisions: [
            'Extraí domínio e UI compartilhados para uma camada consumida pelos dois clientes.',
            'Removi implementações duplicadas em vez de mantê-las em sincronia manualmente.',
          ],
          tradeoffs: [
            'Código compartilhado exige fronteiras mais rígidas e disciplina de revisão.',
            'A extração custa tempo no começo para pagar nos ciclos seguintes.',
          ],
          result:
            'Implementações duplicadas removidas; web e mobile consomem uma camada compartilhada.',
        },
      },
    },
    cases: {
      lead: 'Três sistemas em produção, na ordem em que moldaram meu jeito de trabalhar.',
      labels: {
        stack: 'STACK',
        outcome: 'RESULTADO',
        role: 'PAPEL',
        deepDive: 'ESTUDO DE CASO COMPLETO',
        live: 'SITE AO VIVO',
        archive: 'MAIS TRABALHOS',
      },
    },
    architecture: {
      lead: 'Como uma requisição atravessa os sistemas que construo, e o que cada camada custa.',
      hint: 'SELECIONE UMA CAMADA',
      labels: { why: 'POR QUÊ', tradeoff: 'TRADEOFF', channel: 'CANAL' },
      layers: {
        mobileApp: {
          label: 'APP MOBILE',
          why: 'O cliente é a superfície do produto: APIs do dispositivo, tolerância a offline e ciclos de release ficam aqui.',
          tradeoff: 'Mais lógica no cliente significa mais lugares para versionar e testar.',
        },
        api: {
          label: 'API',
          why: 'Um ponto de entrada único mantém os clientes honestos: validação, versionamento e respostas moldadas.',
          tradeoff:
            'Um ponto de entrada que faz demais vira gargalo para toda mudança de cliente.',
        },
        auth: {
          label: 'AUTH',
          why: 'Identidade tratada uma vez, de forma central, em vez de uma vez por cliente.',
          tradeoff:
            'Auth centralizado é dependência compartilhada: uma queda ali para tudo a montante.',
        },
        services: {
          label: 'SERVIÇOS',
          why: 'Fronteiras de domínio mantêm regras de negócio fora dos controllers e da UI.',
          tradeoff:
            'Separar cedo custa mais do que economiza enquanto o domínio ainda está sendo entendido.',
        },
        database: {
          label: 'BANCO DE DADOS',
          why: 'O modelo de dados sobrevive à aplicação, então as decisões de schema são as caras.',
          tradeoff: 'Otimizar para um padrão de acesso sempre penaliza outro.',
        },
      },
    },
    aiLab: {
      lead: 'IA e automação como encanamento: agentes que alcançam sistemas internos via MCP, orquestrados com n8n.',
      askLabel: 'PERGUNTE AO HΛESSLER',
      askHint:
        'As respostas vêm dos dados estruturados deste portfólio. Nada é gerado em tempo de execução.',
      labels: { pipeline: 'PIPELINE', answer: 'RESPOSTA' },
      questions: {
        builds: {
          question: 'O que você constrói?',
          answer:
            'Produtos full-stack e mobile: frontends em React e React Native, serviços em Node.js e NestJS, e a arquitetura que conecta tudo.',
        },
        stack: {
          question: 'Qual é a sua stack mais forte?',
          answer:
            'React, React Native, Node.js, Next.js e NestJS, em produção. Busi Boletos (React Native, 30K+ usuários ativos) e Zumetrics (Next.js, GraphQL, Node.js) são os exemplos mais claros.',
        },
        busi: {
          question: 'Fale sobre a Busi.',
          answer:
            'Uma plataforma de transporte público para a América Latina: apps para passageiros e operadores, bilhetes digitais e integrações de pagamento. 30K+ usuários ativos, com web e mobile compartilhando uma camada de UI e domínio.',
        },
        architecture: {
          question: 'Como você pensa arquitetura?',
          answer:
            'Fronteiras primeiro: manter regras de negócio fora da UI e dos controllers, compartilhar só o que é realmente igual e otimizar o padrão de acesso que você consegue medir. A seção ARQUITETURA mostra os tradeoffs.',
        },
        ai: {
          question: 'Qual é a sua experiência com IA?',
          answer:
            'Integrações, não pesquisa: agentes de IA conectados a sistemas internos via MCP, com o n8n cuidando da automação entre eles.',
        },
        lookingFor: {
          question: 'O que você está buscando?',
          answer:
            'Oportunidades em engenharia de software onde full-stack, mobile e arquitetura se encontram, incluindo IA e automação.',
        },
      },
    },
    human: {
      lead: 'Fora do editor.',
      interests: {
        comics: 'Quadrinhos',
        drawing: 'Desenho',
        music: 'Música',
        photography: 'Fotografia',
        machineLearning: 'Machine learning',
      },
      note: 'A mesma curiosidade, aplicada sem ticket.',
    },
    now: {
      lead: 'Onde estou e no que estou trabalhando.',
      labels: {
        location: 'LOCALIZAÇÃO',
        focus: 'FOCO',
        lookingFor: 'BUSCANDO',
        priorities: 'PRIORIDADES ATUAIS',
      },
      focus: {
        fullStack: 'Full stack',
        mobile: 'Mobile',
        architecture: 'Arquitetura',
        ai: 'IA',
      },
      priorities: {
        productionSystems: 'Sistemas em produção',
        architecture: 'Arquitetura',
        productEngineering: 'Engenharia orientada a produto',
        aiAutomation: 'IA / automação',
      },
    },
    contact: {
      statement: 'VAMOS CONSTRUIR ALGO',
      lead: 'Aberto a oportunidades em engenharia de software em full-stack, mobile, arquitetura e automação com IA.',
      classicHint: 'O portfólio original, ainda no ar.',
      recruiterHint: 'Versão curta para uma tela ou leitura de crachá.',
    },
  },
};
