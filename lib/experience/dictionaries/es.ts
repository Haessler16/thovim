import type { ExperienceDictionary } from './en';

/**
 * HAESSLER WORLD dictionary (Spanish).
 *
 * Same shape as `en.ts` — typed against it, so any new key in the English
 * dictionary fails the typecheck here until it is translated. Brand names,
 * technologies, project names and figures are facts and stay untouched;
 * only the human-readable copy is localized.
 */
export const es: ExperienceDictionary = {
  meta: {
    title: 'Haessler León — Ingeniero Full Stack & Móvil',
    description:
      'HAESSLER WORLD — un pequeño mundo de ingeniería 3D interactivo de Haessler León, Ingeniero Full Stack y Móvil con 9+ años construyendo sistemas web, móviles y backend en producción en Curitiba, Brasil.',
    recruiterDescription:
      'Haessler León — Ingeniero Full Stack y Móvil con 9+ años construyendo sistemas web, móviles y backend en producción. Curitiba, Brasil.',
  },
  system: {
    name: 'HΛESSLER_WORLD',
    status: 'SISTEMA EN LÍNEA',
    enter: 'ENTRAR AL MUNDO',
    domains: ['FULL STACK', 'MÓVIL', 'ARQUITECTURA', 'IA'],
    tagline: [
      'INGENIERO FULL STACK',
      'INGENIERO MÓVIL',
      'TECH LEAD',
      '9+ AÑOS DE EXPERIENCIA',
    ],
  },
  shell: {
    skipToContent: 'Saltar al contenido',
    quickView: 'Vista rápida',
    classicPortfolio: 'Portafolio clásico',
    language: 'Idioma',
    toggleTheme: 'Cambiar tema',
  },
  nav: {
    system: 'SISTEMA',
    proof: 'RESULTADOS',
    problems: 'PROBLEMAS',
    cases: 'CASOS',
    architecture: 'ARQUITECTURA',
    aiLab: 'LAB IA',
    human: 'HUMANO',
    now: 'AHORA',
    contact: 'CONTACTO',
  },
  role: {
    fullstackMobile: 'Ingeniero Full Stack & Móvil',
  },
  common: {
    linkedin: 'LinkedIn',
    github: 'GitHub',
    email: 'Email',
    cv: 'CV',
    whatsapp: 'WhatsApp',
    location: 'Ubicación',
    years: 'Años',
    backHome: 'Volver al inicio',
  },
  metrics: {
    years: {
      label: 'AÑOS DE INGENIERÍA',
      context: 'Web, móvil y backend, en producción.',
    },
    activeUsers: {
      label: 'USUARIOS ACTIVOS',
      context: 'Busi Boletos — apps de pasajeros y operadores.',
    },
    monthlyUsers: {
      label: 'USUARIOS MENSUALES',
      context: 'Zumetrics — PWA de analítica social.',
    },
    codeDuplication: {
      label: 'MENOS CÓDIGO DUPLICADO',
      context: 'Busi — arquitectura compartida, web + móvil.',
    },
    featureDelivery: {
      label: 'ENTREGAS MÁS RÁPIDAS',
      context: 'Busi — un solo código para web y móvil.',
    },
    queryLatency: {
      label: 'MENOR LATENCIA DE CONSULTAS',
      context: 'Zumetrics — capa de datos Node.js / GraphQL.',
    },
    testCoverage: {
      label: 'COBERTURA DE PRUEBAS CRÍTICAS',
      context: 'DecentralFi — flujos de wallet y transacciones.',
    },
    transactionSuccess: {
      label: 'TRANSACCIONES EXITOSAS',
      context: 'DecentralFi — transacciones on-chain.',
    },
    productionBugs: {
      label: 'MENOS BUGS EN PRODUCCIÓN',
      context: 'Zumetrics — dashboards de producción.',
    },
  },
  cases: {
    busi: {
      title: 'Busi Boletos',
      category: 'TRANSPORTE PÚBLICO',
      role: 'Ingeniero Móvil / Frontend',
      summary:
        'Una plataforma digital que transforma el transporte público en América Latina: apps para pasajeros y operadores, gestión de boletos digitales e integraciones de pago.',
    },
    decentralfi: {
      title: 'DecentralFi',
      category: 'WEB3 / CRIPTO',
      role: 'Desarrollador Web3 / Frontend',
      summary:
        'Una aplicación web descentralizada para transacciones con criptomonedas, creación y gestión de wallets, datos de mercado y gestión de liquidez en Thorchain.',
    },
    zumetrics: {
      title: 'Zumetrics',
      category: 'DATOS / DASHBOARDS',
      role: 'Tech Lead / Full-Stack',
      summary:
        'Una PWA para ver y gestionar métricas de redes sociales, con backend Node.js y visualización de datos a medida construida para escalar.',
    },
  },
  recruiter: {
    eyebrow: 'PROBABLEMENTE ACABAMOS DE CONOCERNOS.',
    metaSeparator: '·',
    sceneTitle: 'RECRUTATECH 2026',
    proofTitle: 'RESULTADOS',
    whatIBuildTitle: 'QUÉ CONSTRUYO',
    casesTitle: 'TRABAJO SELECCIONADO',
    lookingForTitle: 'QUÉ BUSCO',
    contactTitle: 'CONTACTO',
    statement: 'CONSTRUYAMOS ALGO',
    exploreFull: 'EXPLORAR LA EXPERIENCIA COMPLETA',
    viewCase: 'ABRIR CASO',
    viewLive: 'SITIO EN VIVO',
    sourceNfc: 'Abierto desde la tarjeta NFC.',
    sourceQr: 'Abierto desde el código QR.',
    whatIBuild: {
      fullStack: 'Aplicaciones full-stack',
      mobile: 'Aplicaciones móviles',
      backend: 'Sistemas backend',
      architecture: 'Arquitectura',
      aiAutomation: 'IA / automatización',
    },
    lookingFor: {
      softwareEngineering: 'Oportunidades en ingeniería de software',
      fullStack: 'Full stack',
      mobile: 'Móvil',
      architectureLeadership: 'Arquitectura / liderazgo técnico',
      aiAutomation: 'IA / automatización',
    },
  },
  world: {
    areaNames: {
      mobile: 'MÓVIL',
      web3: 'WEB3',
      backend: 'BACKEND',
      architecture: 'ARQUITECTURA',
      ai: 'IA',
      human: 'HUMANO',
      nexxo: 'NEXXO',
    },
    nexxo: {
      tagline: 'LAB DE PRODUCTO',
      subtitle: 'Producto fintech personal',
      oneLiner:
        'Gastos compartidos. Referencia de moneda. Valor indexado. Neteo automatizado.',
      explore: 'EXPLORAR PRODUCTO',
      caseStudy: 'ABRIR LAB DE PRODUCTO',
    },
    areas: {
      architecture:
        'Cómo viaja una petición por el sistema — y cuánto cuesta cada capa.',
      ai: 'Agentes que llegan a sistemas internos vía MCP, orquestados con n8n.',
      human: 'La misma curiosidad, aplicada sin ticket.',
    },
    labels: {
      proof: 'EVIDENCIA',
      viewCase: 'VER CASO',
      openSection: 'ABRIR EN LA PÁGINA',
      layers: 'CAPAS',
      pipeline: 'PIPELINE',
      interests: 'INTERESES',
      close: 'CERRAR',
    },
  },
  nexxo: {
    eyebrow: 'NEXXO',
    title: 'LAB DE PRODUCTO',
    category: 'PRODUCTO PERSONAL / FINTECH',
    problemTitle: 'EL PROBLEMA',
    problem:
      'Los gastos compartidos se vuelven difíciles de liquidar con justicia cuando la moneda local cambia de valor entre el momento en que se paga un gasto y el momento en que el grupo salda el saldo.',
    productTitle: 'EL PRODUCTO',
    product:
      'Nexxo es una plataforma de gastos compartidos que introduce la indexación monetaria: un gasto se registra en moneda local mientras conserva un valor de referencia equivalente, para que los saldos sigan siendo justos mientras están abiertos.',
    conceptsTitle: 'CONCEPTOS CLAVE',
    concepts: {
      sharedExpenses: 'Gastos compartidos',
      currencyReference: 'Referencia de moneda',
      indexing: 'Indexación monetaria',
      netting: 'Neteo',
      settlement: 'Liquidación',
    },
    useCasesTitle: 'CASOS DE USO',
    useCases: {
      friendsTravelling: 'Amigos de viaje',
      couples: 'Parejas',
      roommates: 'Compañeros de casa',
      families: 'Familias',
      smallTeams: 'Equipos pequeños',
      volatileEnvironments: 'Entornos con moneda volátil',
    },
    flowTitle: 'FLUJO DE DATOS',
    flowHint: 'PASA EL CURSOR POR UN NODO',
    flow: {
      expense: 'GASTO',
      localCurrency: 'MONEDA LOCAL',
      referenceValue: 'VALOR DE REFERENCIA',
      groupBalances: 'SALDOS DEL GRUPO',
      netting: 'NETEO',
      settlement: 'LIQUIDACIÓN',
    },
    flowDetail: {
      expense: 'Alguien paga por el grupo y lo registra.',
      localCurrency: 'El monto se captura en la moneda en que se pagó.',
      referenceValue:
        'El gasto se ancla al valor de referencia estable que eligió el grupo.',
      groupBalances:
        'La posición de cada miembro se actualiza a partir del valor indexado.',
      netting: 'Los saldos opuestos se cancelan automáticamente.',
      settlement: 'Lo que queda es un único monto justo por liquidar.',
    },
    whyTitle: 'POR QUÉ LO CONSTRUÍ',
    whyBody:
      'Nexxo nació de un problema real: compartir gastos en Venezuela, donde la inflación y la devaluación pueden erosionar el valor real del dinero entre el momento en que alguien paga y el momento en que le reembolsan. El neteo indexado mantiene el valor justo mientras el saldo está abierto.',
    principles: {
      fairness:
        'Equidad automatizada — pagar lo justo no debería requerir matemáticas complejas.',
      speed:
        'El dinero pierde valor con el tiempo; la liquidación debería ser instantánea.',
      protection:
        'Los valores indexados protegen el poder de compra de quien paga y de quien recibe.',
      community: 'Una herramienta para mantener la armonía entre amigos.',
    },
    previewTitle: 'VISTA PREVIA DEL CONCEPTO',
    previewTripLabel: 'VIAJE',
    previewIllustrative: 'ILUSTRATIVO — DEL SITIO OFICIAL',
    receives: 'recibe',
    pays: 'paga',
    engineeringTitle: 'INGENIERÍA',
    engineeringLead:
      'Verificado en el producto y en el portafolio clásico. Nada especulativo.',
    stackLabel: 'STACK',
    platformsLabel: 'PLATAFORMAS',
    capabilitiesLabel: 'CAPACIDADES',
    timelineTitle: 'ORIGEN',
    timeline: {
      y2024:
        'Se formalizó el problema: los grupos adelantan valor y recuperan menos cuando el reembolso llega tarde.',
      y2025:
        'Ese aprendizaje se convirtió en flujos de producto, lenguaje y contenido educativo sobre neteo indexado y la tasa del BCV.',
      y2026:
        'Se amplió la validación pública con la lista de espera, páginas educativas y documentación.',
    },
    dataSources:
      'Referencias públicas: Banco Central de Venezuela (tasa de cambio oficial) y FMI (contexto de inflación).',
    explore: 'EXPLORAR NEXXO',
    caseStudy: 'LEER EL CASO',
    backToWorld: 'VOLVER A HAESSLER WORLD',
  },
  quickView: {
    title: 'RESUMEN PARA RECLUTADORES',
    close: 'CERRAR',
    yearsLabel: 'AÑOS',
    locationLabel: 'UBICACIÓN',
    stackLabel: 'STACK PRINCIPAL',
    casesLabel: 'PROYECTOS DESTACADOS',
    lookingForLabel: 'BUSCO',
    contactLabel: 'CONTACTO',
    fullExperience: 'EXPLORAR EL MUNDO COMPLETO',
    recruiterPage: 'PÁGINA PARA RECLUTADORES',
  },
  boot: {
    lines: [
      'HΛESSLER_WORLD 9.0 — ARRANQUE',
      'MONTANDO ESPACIO DE TRABAJO ....... OK',
      'INDEXANDO CASOS ..... 03',
      'SISTEMA EN LÍNEA',
    ],
    skip: 'SALTAR',
  },
  hero: {
    eyebrow: 'MUNDO DE INGENIERÍA INTERACTIVO',
    headlineLead: 'Convierto grandes ideas en',
    headlineAccent: 'mundos digitales.',
    intro:
      'Construyo sistemas en producción para web, móvil y backend — y me importa la arquitectura que hay detrás.',
    proofStrong: 'Ingeniería con mentalidad de producto',
    proofNote: 'Construyo con curiosidad y propósito.',
    floatCards: [
      { icon: '⌘', title: 'Código limpio', note: 'Listo para escalar' },
      { icon: '✳', title: 'IA + ideas', note: 'Curiosidad en movimiento' },
      { icon: '◈', title: 'Producto primero', note: 'Útil por diseño' },
      { icon: '↗', title: 'Publicar', note: 'Hacerlo realidad' },
    ],
    readoutTitle: 'LECTURA.WORKSTATION',
    readoutMeta: 'EN VIVO',
    scrollHint: 'DESPLAZA PARA EXPLORAR',
    exploreProjects: 'Explorar proyectos',
    contactCta: 'Hablemos',
    stageHint: 'Selecciona un objeto para abrir su caso',
    stageLoading: 'Preparando el escritorio…',
    stageUnavailable: 'Escena 3D no disponible — mostrando la lectura técnica.',
  },
  sections: {
    system: {
      lead: 'Ingeniero Full Stack y Móvil trabajando en web, móvil y backend, con la arquitectura como hilo conductor.',
      domainsLabel: 'ÁREAS',
      domains: ['FULL STACK', 'MÓVIL', 'ARQUITECTURA', 'IA', 'PRODUCTO'],
      stackLabel: 'STACK PRINCIPAL',
      focusLabel: 'ENFOQUE ACTUAL',
      focus: 'Sistemas en producción, arquitectura e ingeniería enfocada en producto.',
    },
    proof: {
      lead: 'Números de trabajo en producción, cada uno enlazado al caso del que proviene.',
      evidence: 'EVIDENCIA',
      verified: 'PORTAFOLIO',
      pending: 'POR CONFIRMAR',
    },
    tools: {
      title: 'TECNOLOGÍAS',
      lead: 'Tecnologías como herramientas: dónde corren, por qué están y qué resultó de ellas.',
      labels: { where: 'DÓNDE', why: 'POR QUÉ', result: 'RESULTADO' },
      items: {
        react: {
          where: 'Aplicaciones frontend en producción',
          why: 'Arquitectura de componentes y UI escalable',
          result: 'Busi — UI compartida entre web y móvil',
        },
        reactNative: {
          where: 'Aplicaciones móviles',
          why: 'Un solo código para iOS y Android',
          result: 'Busi — 30K+ usuarios activos',
        },
        node: {
          where: 'Servicios backend',
          why: 'Arquitectura de API y acceso a datos',
          result: 'Zumetrics — agregación movida a la capa de datos',
        },
        nestjs: {
          where: 'Arquitectura backend',
          why: 'Servicios estructurados y mantenibilidad',
          result: '',
        },
        typescript: {
          where: 'Códigos web, móvil y backend',
          why: 'Un contrato de tipos entre capas',
          result: '',
        },
        graphql: {
          where: 'Capa de acceso a datos',
          why: 'Un contrato tipado por cliente',
          result: 'Zumetrics — agregación movida a la capa de datos',
        },
      },
    },
    problems: {
      lead: 'Tres problemas reales. Primero las restricciones, luego las decisiones, los trade-offs y lo que de verdad cambió.',
      labels: {
        constraints: 'RESTRICCIONES',
        decisions: 'DECISIONES',
        tradeoffs: 'TRADE-OFFS',
        stack: 'HERRAMIENTAS',
        result: 'RESULTADO',
      },
      items: {
        scale: {
          title: 'Una app móvil usada a diario por 30K+ personas.',
          summary:
            'Apps para pasajeros y operadores de transporte público, con boletos digitales e integraciones de pago.',
          constraints: [
            'Los pagos y la validación de boletos comparten la misma ruta crítica.',
            'iOS y Android tienen que salir del mismo trabajo de funcionalidad.',
            'El producto sigue creciendo en cada ciclo de release.',
          ],
          decisions: [
            'Se mantuvo un único código React Native / Expo para ambas plataformas.',
            'Se compartieron UI y lógica de dominio con la aplicación web en lugar de escribirlas dos veces.',
            'Se limitó la superficie nativa en Swift / Kotlin a lo que la plataforma exigía de verdad.',
          ],
          tradeoffs: [
            'Un código compartido entrega más rápido, pero limita el trabajo profundamente específico de cada plataforma.',
            'Cada módulo nativo añade superficie que hay que mantener.',
          ],
          result:
            '30K+ usuarios activos; web y móvil comparten una capa de UI y dominio.',
        },
        latency: {
          title: 'Latencia de consultas en aumento en un dashboard en vivo.',
          summary:
            'Una PWA de métricas donde cada vista del dashboard cargaba más trabajo en la capa de datos.',
          constraints: [
            'El dashboard no puede salir de línea mientras se corrige.',
            'Clientes distintos consumen porciones distintas de los mismos datos.',
          ],
          decisions: [
            'Se movió la agregación más cerca de la capa de datos en lugar de repetirla por cliente.',
            'Se reemplazaron los patrones de peticiones múltiples por un único contrato tipado por vista.',
            'Se midió la capa de datos antes y después de cada cambio.',
          ],
          tradeoffs: [
            'Un contrato agregado es más barato por petición, pero menos flexible para vistas puntuales.',
            'El caché oculta consultas lentas si no se mide, así que la latencia siguió siendo la métrica de referencia.',
          ],
          result:
            'Agregación movida a la capa de datos; consultas medidas antes y después.',
        },
        duplication: {
          title: 'Dos frontends duplicando el mismo producto.',
          summary:
            'Web y móvil implementaban funcionalidades superpuestas, así que cada cambio tenía que aterrizar dos veces.',
          constraints: [
            'La plataforma ya atendía a 30K+ usuarios activos.',
            'Reescribir no era una opción.',
          ],
          decisions: [
            'Se extrajeron la lógica de dominio y de UI compartida a una capa que consumían ambos clientes.',
            'Se eliminaron las implementaciones duplicadas en lugar de mantenerlas sincronizadas a mano.',
          ],
          tradeoffs: [
            'El código compartido exige límites más estrictos y disciplina de revisión.',
            'La extracción cuesta tiempo al principio para recuperarlo en ciclos posteriores.',
          ],
          result:
            'Implementaciones duplicadas eliminadas; web y móvil consumen una capa compartida.',
        },
      },
    },
    cases: {
      lead: 'Tres sistemas en producción, en el orden en que moldearon mi forma de trabajar.',
      labels: {
        stack: 'STACK',
        outcome: 'RESULTADO',
        role: 'ROL',
        deepDive: 'CASO COMPLETO',
        live: 'SITIO EN VIVO',
        archive: 'MÁS TRABAJO',
      },
    },
    architecture: {
      lead: 'Cómo viaja una petición por los sistemas que construyo y cuánto cuesta cada capa.',
      hint: 'SELECCIONA UNA CAPA',
      labels: { why: 'POR QUÉ', tradeoff: 'TRADE-OFF', channel: 'CANAL' },
      layers: {
        mobileApp: {
          label: 'APP MÓVIL',
          why: 'El cliente es la superficie del producto: las APIs del dispositivo, la tolerancia offline y los ciclos de release viven aquí.',
          tradeoff: 'Más lógica en el cliente significa más lugares que versionar y probar.',
        },
        api: {
          label: 'API',
          why: 'Un único punto de entrada mantiene a los clientes honestos: validación, versionado y respuestas moldeadas.',
          tradeoff:
            'Un punto de entrada que hace demasiado se vuelve el cuello de botella de cada cambio de cliente.',
        },
        auth: {
          label: 'AUTH',
          why: 'La identidad se gestiona una vez y de forma central, no una vez por cliente.',
          tradeoff:
            'La autenticación centralizada es una dependencia compartida: una caída allí detiene todo lo que está aguas arriba.',
        },
        services: {
          label: 'SERVICIOS',
          why: 'Los límites de dominio mantienen las reglas de negocio fuera de los controladores y de la UI.',
          tradeoff:
            'Separar demasiado pronto cuesta más de lo que ahorra mientras el dominio todavía se está entendiendo.',
        },
        database: {
          label: 'BASE DE DATOS',
          why: 'El modelo de datos sobrevive a la aplicación, así que las decisiones de esquema son las caras.',
          tradeoff: 'Optimizar para un patrón de acceso siempre penaliza otro.',
        },
      },
    },
    aiLab: {
      lead: 'IA y automatización como infraestructura: agentes que llegan a sistemas internos vía MCP, orquestados con n8n.',
      askLabel: 'PREGUNTA A HΛESSLER',
      askHint:
        'Las respuestas salen de los datos estructurados de este portafolio. Nada se genera en tiempo de ejecución.',
      labels: { pipeline: 'PIPELINE', answer: 'RESPUESTA' },
      questions: {
        builds: {
          question: '¿Qué construyes?',
          answer:
            'Productos full-stack y móviles: frontends en React y React Native, servicios Node.js y NestJS, y la arquitectura que los conecta.',
        },
        stack: {
          question: '¿Cuál es tu stack más fuerte?',
          answer:
            'React, React Native, Node.js, Next.js y NestJS, en producción. Busi Boletos (React Native, 30K+ usuarios activos) y Zumetrics (Next.js, GraphQL, Node.js) son los ejemplos más claros.',
        },
        busi: {
          question: 'Háblame de Busi.',
          answer:
            'Una plataforma de transporte público para América Latina: apps para pasajeros y operadores, boletos digitales e integraciones de pago. 30K+ usuarios activos, con web y móvil compartiendo una capa de UI y dominio.',
        },
        architecture: {
          question: '¿Cómo abordas la arquitectura?',
          answer:
            'Primero los límites: mantener las reglas de negocio fuera de la UI y de los controladores, compartir solo lo que de verdad es lo mismo y optimizar el patrón de acceso que puedes medir. La sección ARQUITECTURA recorre los trade-offs.',
        },
        ai: {
          question: '¿Cuál es tu experiencia con IA?',
          answer:
            'Integraciones, no investigación: agentes de IA conectados a sistemas internos vía MCP, con n8n gestionando la automatización intermedia.',
        },
        lookingFor: {
          question: '¿Qué buscas?',
          answer:
            'Oportunidades en ingeniería de software donde se crucen full-stack, móvil y arquitectura, incluyendo IA y automatización.',
        },
      },
    },
    human: {
      lead: 'Fuera del editor.',
      interests: {
        comics: 'Cómics',
        drawing: 'Dibujo',
        music: 'Música',
        photography: 'Fotografía',
        machineLearning: 'Machine learning',
      },
      note: 'La misma curiosidad, aplicada sin ticket.',
    },
    now: {
      lead: 'Dónde estoy y en qué estoy trabajando.',
      labels: {
        location: 'UBICACIÓN',
        focus: 'ENFOQUE',
        lookingFor: 'BUSCO',
        priorities: 'PRIORIDADES ACTUALES',
      },
      focus: {
        fullStack: 'Full stack',
        mobile: 'Móvil',
        architecture: 'Arquitectura',
        ai: 'IA',
      },
      priorities: {
        productionSystems: 'Sistemas en producción',
        architecture: 'Arquitectura',
        productEngineering: 'Ingeniería enfocada en producto',
        aiAutomation: 'IA / automatización',
      },
    },
    contact: {
      statement: 'CONSTRUYAMOS ALGO',
      lead: 'Abierto a oportunidades en ingeniería de software en full-stack, móvil, arquitectura y automatización con IA.',
      classicHint: 'El portafolio original, todavía en línea.',
      recruiterHint: 'Versión corta para una pantalla o un escaneo de credencial.',
    },
  },
};
