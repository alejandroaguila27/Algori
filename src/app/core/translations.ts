export type Lang = 'es' | 'en';

export type IconName =
  | 'ai' | 'code' | 'device' | 'chart' | 'plug' | 'shield'
  | 'gov' | 'edu' | 'event' | 'energy' | 'building'
  | 'infinity' | 'flow' | 'growth'
  | 'mail' | 'phone' | 'pin' | 'whatsapp'
  | 'arrow' | 'sun' | 'moon' | 'menu' | 'close' | 'check';

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  after?: string;
}

export interface LegalDoc {
  title: string;
  intro: string;
  sections: LegalSection[];
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    links: { label: string; target: string }[];
    cta: string;
    ariaMain: string;
    ariaMobile: string;
    openMenu: string;
    themeToLight: string;
    themeToDark: string;
    langLabel: string;
  };
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { value: string; label: string }[];
    console: {
      app: string;
      live: string;
      chartLabel: string;
      kpis: { value: string; label: string }[];
      rows: { icon: IconName; name: string; task: string; state: string }[];
      chipTop: string;
      chipBottom: string;
    };
  };
  clients: {
    eyebrow: string;
    title: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { icon: IconName; title: string; description: string }[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { title: string; description: string }[];
  };
  sectors: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { icon: IconName; name: string; description: string }[];
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    values: { icon: IconName; title: string; description: string }[];
    metrics: { value: string; label: string }[];
  };
  cta: {
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: { icon: IconName; label: string; value: string; detail: string; href?: string }[];
    whatsapp: string;
  };
  footer: {
    tagline: string;
    site: string;
    legal: string;
    contactTitle: string;
    privacy: string;
    terms: string;
    rights: string;
    made: string;
  };
  legalShared: {
    back: string;
    updated: string;
    contactOutro: string;
  };
  privacy: LegalDoc;
  terms: LegalDoc;
  wa: {
    general: string;
    specialist: string;
  };
}

const es: SiteContent = {
  meta: {
    title: 'Algori | Software e inteligencia artificial a la medida',
    description:
      'Algori diseña y desarrolla sistemas, plataformas y soluciones de inteligencia artificial a la medida para empresas e instituciones. Convertimos datos en oportunidades y resultados de impacto.'
  },
  nav: {
    links: [
      { label: 'Servicios', target: 'services' },
      { label: 'Proceso', target: 'process' },
      { label: 'Sectores', target: 'sectors' },
      { label: 'Nosotros', target: 'about' },
      { label: 'Contacto', target: 'contact' }
    ],
    cta: 'Agendar reunión',
    ariaMain: 'Navegación principal',
    ariaMobile: 'Menú móvil',
    openMenu: 'Abrir menú',
    themeToLight: 'Cambiar a modo claro',
    themeToDark: 'Cambiar a modo oscuro',
    langLabel: 'Idioma'
  },
  hero: {
    badge: 'Desarrollo de software · Inteligencia artificial',
    titleStart: 'Software e IA que convierten tus datos en ',
    titleHighlight: 'resultados de impacto',
    titleEnd: '.',
    subtitle:
      'Diseñamos y construimos sistemas, plataformas y agentes de inteligencia artificial a la medida para empresas e instituciones que exigen resultados reales.',
    ctaPrimary: 'Habla con un especialista',
    ctaSecondary: 'Explora nuestros servicios',
    stats: [
      { value: '+120', label: 'Proyectos entregados' },
      { value: '98%', label: 'Clientes satisfechos' },
      { value: '+10', label: 'Años de experiencia' }
    ],
    console: {
      app: 'Algori Intelligence',
      live: 'En vivo',
      chartLabel: 'Rendimiento operativo',
      kpis: [
        { value: '87%', label: 'Procesos automatizados' },
        { value: '32 h', label: 'Ahorradas por semana' }
      ],
      rows: [
        { icon: 'ai', name: 'Agente de IA', task: 'Clasificando 214 solicitudes…', state: 'Activo' },
        { icon: 'flow', name: 'Pipeline de datos', task: 'Sincronización completada', state: 'Listo' },
        { icon: 'growth', name: 'Alertas inteligentes', task: '3 oportunidades detectadas', state: 'Nuevo' }
      ],
      chipTop: 'IA aplicada a tu operación',
      chipBottom: 'De datos a decisiones'
    }
  },
  clients: {
    eyebrow: 'Confianza',
    title: 'Organizaciones que confían en Algori'
  },
  services: {
    eyebrow: 'Servicios',
    title: 'Todo lo que tu operación necesita para evolucionar',
    subtitle:
      'Desde la idea hasta la operación diaria: construimos tecnología que se adapta a tu organización, no al revés.',
    items: [
      {
        icon: 'ai',
        title: 'Inteligencia artificial aplicada',
        description:
          'Agentes, copilotos y automatización con IA generativa integrados a tus procesos y sistemas reales.'
      },
      {
        icon: 'code',
        title: 'Sistemas a la medida',
        description:
          'Plataformas web y empresariales que automatizan procesos y elevan la calidad de tus decisiones.'
      },
      {
        icon: 'device',
        title: 'Aplicaciones web y móviles',
        description:
          'Productos digitales rápidos, accesibles y cuidados que conectan con tus usuarios donde estén.'
      },
      {
        icon: 'chart',
        title: 'Datos y analítica',
        description:
          'Dashboards, modelos y visualización para convertir datos dispersos en decisiones estratégicas.'
      },
      {
        icon: 'plug',
        title: 'Integraciones y APIs',
        description:
          'Conectamos tus sistemas existentes y servicios de terceros para que la operación fluya sin fricción.'
      },
      {
        icon: 'shield',
        title: 'Nube, seguridad y evolución',
        description:
          'Arquitectura cloud, estándares de seguridad y acompañamiento continuo para escalar con confianza.'
      }
    ]
  },
  process: {
    eyebrow: 'Proceso',
    title: 'Un método claro, de la idea al impacto',
    subtitle:
      'Trabajamos en ciclos cortos y medibles, con comunicación constante y entregas que puedes ver y usar.',
    steps: [
      { title: 'Descubrimiento', description: 'Entendemos tu reto, objetivos y contexto operativo.' },
      { title: 'Diseño y arquitectura', description: 'Definimos la solución ideal y su arquitectura tecnológica.' },
      { title: 'Desarrollo ágil', description: 'Construimos con calidad, pruebas y avances visibles cada semana.' },
      { title: 'Despliegue seguro', description: 'Implementamos, migramos y dejamos todo listo para operar.' },
      { title: 'Mejora continua', description: 'Medimos, optimizamos y evolucionamos la solución contigo.' }
    ]
  },
  sectors: {
    eyebrow: 'Sectores',
    title: 'Experiencia probada en entornos exigentes',
    subtitle:
      'Hemos entregado soluciones en sectores donde la confiabilidad y la seguridad no son negociables.',
    items: [
      {
        icon: 'gov',
        name: 'Gobierno e instituciones',
        description: 'Plataformas confiables para trámites, gestión y transparencia.'
      },
      {
        icon: 'edu',
        name: 'Educación',
        description: 'Sistemas académicos, control escolar y experiencias de aprendizaje.'
      },
      {
        icon: 'event',
        name: 'Congresos y eventos',
        description: 'Registro, acreditación y operación de eventos de gran escala.'
      },
      {
        icon: 'energy',
        name: 'Energía y medio ambiente',
        description: 'Monitoreo, datos y cumplimiento para operaciones sostenibles.'
      },
      {
        icon: 'building',
        name: 'Empresas y corporativos',
        description: 'Automatización, analítica e IA para equipos que exigen resultados.'
      }
    ]
  },
  about: {
    eyebrow: 'Nosotros',
    title: 'Algoritmos con lógica, resultados con impacto',
    subtitle:
      'Algori nace de una idea simple: la tecnología solo vale cuando mejora la manera en que una organización decide y opera. Tres principios guían todo lo que construimos.',
    values: [
      {
        icon: 'infinity',
        title: 'Continuidad',
        description: 'Procesos que no se detienen: soluciones estables que operan todos los días, a toda hora.'
      },
      {
        icon: 'flow',
        title: 'Flujo',
        description: 'De datos a decisiones, de decisiones a impacto. Información que se mueve sin fricción.'
      },
      {
        icon: 'growth',
        title: 'Evolución',
        description: 'Mejora continua y aprendizaje: cada iteración deja a tu organización mejor que la anterior.'
      }
    ],
    metrics: [
      { value: '+120', label: 'Proyectos entregados' },
      { value: '98%', label: 'Clientes satisfechos' },
      { value: '+30%', label: 'Mejora promedio en procesos' },
      { value: '+10', label: 'Años construyendo soluciones' }
    ]
  },
  cta: {
    title: '¿Tienes un reto en mente?',
    subtitle:
      'Cuéntanos tu proyecto y diseñemos juntos la solución que tu operación necesita para dar el siguiente paso.',
    primary: 'Agendar una reunión',
    secondary: 'Escríbenos por correo'
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Hablemos de tu proyecto',
    subtitle: 'Respondemos rápido y sin rodeos. Elige el canal que prefieras.',
    cards: [
      {
        icon: 'mail',
        label: 'Correo',
        value: 'contacto@algori.mx',
        detail: 'Proyectos, propuestas y seguimiento.',
        href: 'mailto:contacto@algori.mx'
      },
      {
        icon: 'phone',
        label: 'Teléfono',
        value: '+52 55 3023 1562',
        detail: 'Respuesta directa para nuevos proyectos.',
        href: 'tel:+525530231562'
      },
      {
        icon: 'pin',
        label: 'Ubicación',
        value: 'Ciudad de México, México',
        detail: 'Operamos proyectos en todo el país con equipos híbridos.'
      }
    ],
    whatsapp: 'Escríbenos por WhatsApp'
  },
  footer: {
    tagline:
      'Algoritmos con lógica hacia la gestión de oportunidades y resultados de impacto.',
    site: 'Explora',
    legal: 'Legal',
    contactTitle: 'Contacto',
    privacy: 'Política de privacidad',
    terms: 'Términos de servicio',
    rights: 'Todos los derechos reservados.',
    made: 'Hecho con lógica en México.'
  },
  legalShared: {
    back: 'Volver al inicio',
    updated: 'Última actualización: mayo 2026',
    contactOutro: 'Para cualquier duda, escríbenos a contacto@algori.mx o llámanos al +52 55 3023 1562.'
  },
  privacy: {
    title: 'Política de privacidad',
    intro:
      'En Algori tratamos tus datos personales con responsabilidad y transparencia. Esta política describe qué información recopilamos, cómo la usamos y cuáles son tus derechos.',
    sections: [
      {
        title: '1. Información que recopilamos',
        paragraphs: ['Recopilamos la siguiente información cuando interactúas con nuestro sitio web:'],
        bullets: [
          'Información de contacto: nombre, correo electrónico y teléfono cuando nos escribes o completas un formulario.',
          'Datos técnicos: dirección IP, tipo y versión de navegador, páginas visitadas, fecha y hora de la visita.',
          'Cookies: utilizamos cookies para mejorar la experiencia de uso y analizar el tráfico del sitio.'
        ]
      },
      {
        title: '2. Uso de la información',
        paragraphs: ['Utilizamos la información recopilada para:'],
        bullets: [
          'Responder a consultas y solicitudes de contacto.',
          'Mejorar nuestros productos y servicios.',
          'Personalizar la experiencia en nuestro sitio web.',
          'Analizar el uso del sitio para optimizar su contenido y estructura.',
          'Cumplir con obligaciones legales y regulatorias.'
        ]
      },
      {
        title: '3. Compartir información',
        paragraphs: ['No vendemos ni rentamos tu información personal a terceros. Podemos compartirla con:'],
        bullets: [
          'Proveedores de servicios que nos ayudan a operar (hosting y herramientas de análisis).',
          'Autoridades, cuando sea requerido por ley o para proteger nuestros derechos.'
        ]
      },
      {
        title: '4. Seguridad de los datos',
        paragraphs: [
          'Implementamos medidas de seguridad técnicas y organizativas para proteger tu información personal contra accesos no autorizados, alteración, divulgación o destrucción.'
        ]
      },
      {
        title: '5. Tus derechos',
        paragraphs: ['Tienes derecho a:'],
        bullets: [
          'Solicitar acceso a tus datos personales.',
          'Solicitar la corrección de datos incorrectos.',
          'Solicitar la eliminación de tus datos personales.',
          'Oponerte al procesamiento de tus datos.',
          'Solicitar la limitación del procesamiento de tus datos.'
        ],
        after: 'Para ejercer estos derechos, contáctanos por correo a contacto@algori.mx.'
      },
      {
        title: '6. Cookies',
        paragraphs: ['Nuestro sitio utiliza cookies para:'],
        bullets: [
          'Recordar tus preferencias (como idioma y tema).',
          'Analizar el tráfico del sitio.',
          'Mejorar la experiencia de uso.'
        ],
        after: 'Puedes gestionar o desactivar las cookies desde la configuración de tu navegador.'
      },
      {
        title: '7. Cambios a esta política',
        paragraphs: [
          'Podemos actualizar esta política ocasionalmente. Publicaremos la versión vigente en este sitio junto con su fecha de actualización.'
        ]
      }
    ]
  },
  terms: {
    title: 'Términos de servicio',
    intro:
      'Estos términos describen el alcance de nuestros servicios y las condiciones de uso de este sitio web.',
    sections: [
      {
        title: '1. Alcance del servicio',
        paragraphs: [
          'Algori ofrece servicios de desarrollo de software, inteligencia artificial aplicada, diseño de producto digital, integración de sistemas, soporte evolutivo y acompañamiento técnico para proyectos empresariales, institucionales y académicos.'
        ]
      },
      {
        title: '2. Propuestas y contratación',
        paragraphs: [
          'Toda colaboración formal se establece mediante una propuesta comercial, alcance acordado, calendario de entregas y condiciones económicas definidas por ambas partes.'
        ],
        bullets: [
          'Los tiempos y entregables dependen del alcance aprobado.',
          'Las modificaciones relevantes de alcance pueden ajustar tiempos y costos.',
          'Los accesos, contenidos y materiales proporcionados por el cliente deben entregarse oportunamente.'
        ]
      },
      {
        title: '3. Propiedad intelectual',
        paragraphs: ['La propiedad intelectual de cada proyecto se define en el acuerdo comercial correspondiente. En general:'],
        bullets: [
          'Los entregables desarrollados para un cliente pueden ser cedidos según lo pactado en contrato.',
          'Algori conserva metodologías, componentes reutilizables y conocimiento técnico propio no exclusivo del proyecto.',
          'Los logotipos, marcas y materiales del cliente siguen siendo propiedad de sus respectivos titulares.'
        ]
      },
      {
        title: '4. Uso del sitio web',
        paragraphs: [
          'El contenido de este sitio tiene fines informativos y comerciales. No está permitido copiar, distribuir o utilizar su contenido con fines ilícitos, engañosos o que afecten la reputación de Algori o sus clientes.'
        ]
      },
      {
        title: '5. Limitación de responsabilidad',
        paragraphs: [
          'Algori no será responsable por retrasos o afectaciones derivados de eventos fuera de su control razonable, información incompleta proporcionada por terceros o cambios de alcance no aprobados.'
        ]
      },
      {
        title: '6. Confidencialidad',
        paragraphs: [
          'Tratamos con reserva la información técnica, operativa y estratégica que comparten nuestros clientes, conforme a las condiciones acordadas en cada proyecto y a las obligaciones legales aplicables.'
        ]
      },
      {
        title: '7. Modificaciones',
        paragraphs: [
          'Podemos actualizar estos términos cuando sea necesario para reflejar cambios legales, operativos o comerciales. La versión vigente estará siempre disponible en este sitio.'
        ]
      }
    ]
  },
  wa: {
    general: 'Hola Algori, quiero agendar una reunión.',
    specialist: 'Hola Algori, quiero hablar con un especialista.'
  }
};

const en: SiteContent = {
  meta: {
    title: 'Algori | Custom software and applied AI',
    description:
      'Algori designs and builds custom systems, platforms and AI solutions for companies and institutions. We turn data into opportunities and impactful results.'
  },
  nav: {
    links: [
      { label: 'Services', target: 'services' },
      { label: 'Process', target: 'process' },
      { label: 'Industries', target: 'sectors' },
      { label: 'About', target: 'about' },
      { label: 'Contact', target: 'contact' }
    ],
    cta: 'Book a meeting',
    ariaMain: 'Main navigation',
    ariaMobile: 'Mobile menu',
    openMenu: 'Open menu',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    langLabel: 'Language'
  },
  hero: {
    badge: 'Software development · Artificial intelligence',
    titleStart: 'Software and AI that turn your data into ',
    titleHighlight: 'impactful results',
    titleEnd: '.',
    subtitle:
      'We design and build custom systems, platforms and AI agents for companies and institutions that demand real results.',
    ctaPrimary: 'Talk to a specialist',
    ctaSecondary: 'Explore our services',
    stats: [
      { value: '+120', label: 'Projects delivered' },
      { value: '98%', label: 'Client satisfaction' },
      { value: '+10', label: 'Years of experience' }
    ],
    console: {
      app: 'Algori Intelligence',
      live: 'Live',
      chartLabel: 'Operational performance',
      kpis: [
        { value: '87%', label: 'Processes automated' },
        { value: '32 h', label: 'Saved per week' }
      ],
      rows: [
        { icon: 'ai', name: 'AI agent', task: 'Classifying 214 requests…', state: 'Active' },
        { icon: 'flow', name: 'Data pipeline', task: 'Sync completed', state: 'Done' },
        { icon: 'growth', name: 'Smart alerts', task: '3 opportunities detected', state: 'New' }
      ],
      chipTop: 'AI applied to your operation',
      chipBottom: 'From data to decisions'
    }
  },
  clients: {
    eyebrow: 'Trust',
    title: 'Organizations that trust Algori'
  },
  services: {
    eyebrow: 'Services',
    title: 'Everything your operation needs to evolve',
    subtitle:
      'From idea to daily operations: we build technology that adapts to your organization — not the other way around.',
    items: [
      {
        icon: 'ai',
        title: 'Applied artificial intelligence',
        description:
          'Agents, copilots and generative-AI automation embedded into your real processes and systems.'
      },
      {
        icon: 'code',
        title: 'Custom systems',
        description:
          'Web and enterprise platforms that automate processes and raise the quality of your decisions.'
      },
      {
        icon: 'device',
        title: 'Web and mobile apps',
        description:
          'Fast, accessible, carefully crafted digital products that reach your users wherever they are.'
      },
      {
        icon: 'chart',
        title: 'Data and analytics',
        description:
          'Dashboards, models and visualization that turn scattered data into strategic decisions.'
      },
      {
        icon: 'plug',
        title: 'Integrations and APIs',
        description:
          'We connect your existing systems and third-party services so operations flow without friction.'
      },
      {
        icon: 'shield',
        title: 'Cloud, security and evolution',
        description:
          'Cloud architecture, security standards and ongoing support to scale with confidence.'
      }
    ]
  },
  process: {
    eyebrow: 'Process',
    title: 'A clear method, from idea to impact',
    subtitle:
      'We work in short, measurable cycles with constant communication and deliverables you can see and use.',
    steps: [
      { title: 'Discovery', description: 'We understand your challenge, goals and operating context.' },
      { title: 'Design & architecture', description: 'We define the ideal solution and its technical architecture.' },
      { title: 'Agile development', description: 'We build with quality, testing and visible progress every week.' },
      { title: 'Safe deployment', description: 'We implement, migrate and leave everything ready to operate.' },
      { title: 'Continuous improvement', description: 'We measure, optimize and evolve the solution with you.' }
    ]
  },
  sectors: {
    eyebrow: 'Industries',
    title: 'Proven experience in demanding environments',
    subtitle:
      'We have delivered solutions in industries where reliability and security are non-negotiable.',
    items: [
      {
        icon: 'gov',
        name: 'Government & institutions',
        description: 'Reliable platforms for procedures, management and transparency.'
      },
      {
        icon: 'edu',
        name: 'Education',
        description: 'Academic systems, student management and learning experiences.'
      },
      {
        icon: 'event',
        name: 'Congresses & events',
        description: 'Registration, accreditation and operations for large-scale events.'
      },
      {
        icon: 'energy',
        name: 'Energy & environment',
        description: 'Monitoring, data and compliance for sustainable operations.'
      },
      {
        icon: 'building',
        name: 'Companies & enterprises',
        description: 'Automation, analytics and AI for teams that demand results.'
      }
    ]
  },
  about: {
    eyebrow: 'About us',
    title: 'Algorithms with logic, results with impact',
    subtitle:
      'Algori was born from a simple idea: technology only matters when it improves how an organization decides and operates. Three principles guide everything we build.',
    values: [
      {
        icon: 'infinity',
        title: 'Continuity',
        description: 'Processes that never stop: stable solutions that run every day, around the clock.'
      },
      {
        icon: 'flow',
        title: 'Flow',
        description: 'From data to decisions, from decisions to impact. Information that moves without friction.'
      },
      {
        icon: 'growth',
        title: 'Evolution',
        description: 'Continuous improvement and learning: every iteration leaves your organization better than before.'
      }
    ],
    metrics: [
      { value: '+120', label: 'Projects delivered' },
      { value: '98%', label: 'Client satisfaction' },
      { value: '+30%', label: 'Average process improvement' },
      { value: '+10', label: 'Years building solutions' }
    ]
  },
  cta: {
    title: 'Have a challenge in mind?',
    subtitle:
      'Tell us about your project and let’s design together the solution your operation needs to take the next step.',
    primary: 'Book a meeting',
    secondary: 'Email us'
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk about your project',
    subtitle: 'We reply fast and straight to the point. Pick your preferred channel.',
    cards: [
      {
        icon: 'mail',
        label: 'Email',
        value: 'contacto@algori.mx',
        detail: 'Projects, proposals and follow-up.',
        href: 'mailto:contacto@algori.mx'
      },
      {
        icon: 'phone',
        label: 'Phone',
        value: '+52 55 3023 1562',
        detail: 'Direct response for new projects.',
        href: 'tel:+525530231562'
      },
      {
        icon: 'pin',
        label: 'Location',
        value: 'Mexico City, Mexico',
        detail: 'We run projects nationwide with hybrid teams.'
      }
    ],
    whatsapp: 'Message us on WhatsApp'
  },
  footer: {
    tagline: 'Algorithms with logic, driving opportunities and impactful results.',
    site: 'Explore',
    legal: 'Legal',
    contactTitle: 'Contact',
    privacy: 'Privacy policy',
    terms: 'Terms of service',
    rights: 'All rights reserved.',
    made: 'Built with logic in Mexico.'
  },
  legalShared: {
    back: 'Back to home',
    updated: 'Last updated: May 2026',
    contactOutro: 'For any questions, write to contacto@algori.mx or call us at +52 55 3023 1562.'
  },
  privacy: {
    title: 'Privacy policy',
    intro:
      'At Algori we handle your personal data with responsibility and transparency. This policy describes what information we collect, how we use it and what your rights are.',
    sections: [
      {
        title: '1. Information we collect',
        paragraphs: ['We collect the following information when you interact with our website:'],
        bullets: [
          'Contact information: name, email address and phone number when you write to us or fill out a form.',
          'Technical data: IP address, browser type and version, pages visited, date and time of the visit.',
          'Cookies: we use cookies to improve the user experience and analyze site traffic.'
        ]
      },
      {
        title: '2. How we use information',
        paragraphs: ['We use the information collected to:'],
        bullets: [
          'Respond to inquiries and contact requests.',
          'Improve our products and services.',
          'Personalize the experience on our website.',
          'Analyze site usage to optimize its content and structure.',
          'Comply with legal and regulatory obligations.'
        ]
      },
      {
        title: '3. Sharing information',
        paragraphs: ['We do not sell or rent your personal information to third parties. We may share it with:'],
        bullets: [
          'Service providers that help us operate (hosting and analytics tools).',
          'Authorities, when required by law or to protect our rights.'
        ]
      },
      {
        title: '4. Data security',
        paragraphs: [
          'We implement technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure or destruction.'
        ]
      },
      {
        title: '5. Your rights',
        paragraphs: ['You have the right to:'],
        bullets: [
          'Request access to your personal data.',
          'Request the correction of inaccurate data.',
          'Request the deletion of your personal data.',
          'Object to the processing of your data.',
          'Request the restriction of the processing of your data.'
        ],
        after: 'To exercise these rights, contact us at contacto@algori.mx.'
      },
      {
        title: '6. Cookies',
        paragraphs: ['Our site uses cookies to:'],
        bullets: [
          'Remember your preferences (such as language and theme).',
          'Analyze site traffic.',
          'Improve the user experience.'
        ],
        after: 'You can manage or disable cookies from your browser settings.'
      },
      {
        title: '7. Changes to this policy',
        paragraphs: [
          'We may update this policy from time to time. The current version will be published on this site along with its update date.'
        ]
      }
    ]
  },
  terms: {
    title: 'Terms of service',
    intro: 'These terms describe the scope of our services and the conditions of use of this website.',
    sections: [
      {
        title: '1. Scope of service',
        paragraphs: [
          'Algori provides software development, applied artificial intelligence, digital product design, systems integration, ongoing support and technical guidance for business, institutional and academic projects.'
        ]
      },
      {
        title: '2. Proposals and engagement',
        paragraphs: [
          'Every formal collaboration is established through a commercial proposal, an agreed scope, a delivery schedule and economic conditions defined by both parties.'
        ],
        bullets: [
          'Timelines and deliverables depend on the approved scope.',
          'Significant scope changes may adjust timelines and costs.',
          'Access, content and materials provided by the client must be delivered on time.'
        ]
      },
      {
        title: '3. Intellectual property',
        paragraphs: ['The intellectual property of each project is defined in the corresponding commercial agreement. In general:'],
        bullets: [
          'Deliverables developed for a client may be assigned as agreed in the contract.',
          'Algori retains methodologies, reusable components and its own technical knowledge not exclusive to the project.',
          'Client logos, trademarks and materials remain the property of their respective owners.'
        ]
      },
      {
        title: '4. Use of the website',
        paragraphs: [
          'The content of this site is for informational and commercial purposes. It may not be copied, distributed or used for unlawful or misleading purposes, or in ways that harm the reputation of Algori or its clients.'
        ]
      },
      {
        title: '5. Limitation of liability',
        paragraphs: [
          'Algori shall not be liable for delays or issues arising from events beyond its reasonable control, incomplete information provided by third parties or unapproved scope changes.'
        ]
      },
      {
        title: '6. Confidentiality',
        paragraphs: [
          'We treat the technical, operational and strategic information shared by our clients with confidentiality, in accordance with the conditions agreed in each project and applicable legal obligations.'
        ]
      },
      {
        title: '7. Modifications',
        paragraphs: [
          'We may update these terms when necessary to reflect legal, operational or commercial changes. The current version will always be available on this site.'
        ]
      }
    ]
  },
  wa: {
    general: 'Hi Algori, I would like to book a meeting.',
    specialist: 'Hi Algori, I would like to talk to a specialist.'
  }
};

export const CONTENT: Record<Lang, SiteContent> = { es, en };
