import type { Category, Priority } from '../types';

export type Lang = 'en' | 'es' | 'fr' | 'gr';

export interface Dictionary {
  langLabel: string;
  tagline: string;
  serverOnline: string;
  demoMode: string;
  sync: string;
  preferences: string;

  views: string;
  approvals: string;
  brandExposure: string;
  filters: string;
  all: string;
  summary: string;
  signatureNote: string;
  howItWorks: string;

  stats: {
    pending: string;
    sponsored: string;
    approved: string;
    rejected: string;
    expired: string;
    brandsSeen: string;
    brands: string;
    mentions: string;
    sources: string;
    hidden: string;
  };

  category: Record<Category, string>;
  priority: Record<Priority, string>;

  inbox: string;
  activeFilter: string;
  emptyApprovalsTitle: string;
  emptyApprovalsBody: string;

  received: string;
  agent: string;
  categoryLabel: string;
  id: string;
  detail: string;
  approve: string;
  reject: string;

  notices: {
    approved: string;
    rejected: string;
    preferencesSaved: string;
  };

  sponsoredBadge: string;
  advertiser: string;
  noData: string;
  publishedIn: string;
  unknownDomain: string;
  score: string;
  signals: string;
  viewOffer: string;
  acceptAndRun: string;

  adHistory: {
    title: string;
    history: string;
    empty: string;
    advertiser: string;
  };

  preferencesModal: {
    title: string;
    intro: string;
    close: string;
    allowedCategories: string;
    adCategories: Record<string, string>;
    maxPerDay: string;
    blockedBrands: string;
    blockedPlaceholder: string;
    add: string;
    removeBrand: string;
    noneBlocked: string;
    ignoredBrands: string;
    ignoredHelp: string;
    ignoredPlaceholder: string;
    noneIgnored: string;
    cancel: string;
    save: string;
  };

  exposure: {
    title: string;
    subtitle: string;
    badge: string;
    preferences: string;
    emptyTitle: string;
    emptyBody: string;
    mentions: string;
    lastSeen: string;
    hidden: string;
  };

  how: {
    title: string;
    subtitle: string;
    close: string;
    freeTitle: string;
    active: string;
    paidTitle: string;
    inProgress: string;
    paidIntro: string;
    free: { emoji: string; title: string; body: string; bullets?: string[] }[];
    paid: { emoji: string; title: string; body: string; bullets?: string[] }[];
    ctaTitle: string;
    ctaBody: string;
    upgrade: string;
    comingSoon: string;
  };

  upsell: {
    title: string;
    badge: string;
    body: string;
    features: { title: string; detail: string }[];
    upgrade: string;
    comingSoon: string;
    footnote: string;
  };

  time: {
    now: string;
    minutes: string;
    hours: string;
    days: string;
    mentionOne: string;
    mentionMany: string;
    brandOne: string;
    brandMany: string;
    hiddenOne: string;
    hiddenMany: string;
  };
}

export const LANGS: { id: Lang; label: string; name: string; html: string; locale: string }[] = [
  { id: 'en', label: 'EN', name: 'English', html: 'en', locale: 'en-US' },
  { id: 'es', label: 'ES', name: 'Español', html: 'es', locale: 'es-ES' },
  { id: 'fr', label: 'FR', name: 'Français', html: 'fr', locale: 'fr-FR' },
  { id: 'gr', label: 'EL', name: 'Ελληνικά', html: 'el', locale: 'el-GR' },
];

const en: Dictionary = {
  langLabel: 'Language',
  tagline: 'Agent approvals · 100% free and local',
  serverOnline: 'Local server connected',
  demoMode: 'Demo mode (sample data)',
  sync: 'Sync',
  preferences: 'Preferences',

  views: 'Views',
  approvals: 'Approvals',
  brandExposure: 'Brand exposure',
  filters: 'Filters',
  all: 'All',
  summary: 'Summary',
  signatureNote: 'Each decision is signed with SHA-256 on your machine. No accounts, no billing.',
  howItWorks: 'How it works',

  stats: {
    pending: 'Pending',
    sponsored: 'Sponsored',
    approved: 'Approved',
    rejected: 'Rejected',
    expired: 'Expired',
    brandsSeen: 'Brands seen',
    brands: 'Brands',
    mentions: 'Mentions',
    sources: 'Sources',
    hidden: 'Hidden',
  },

  category: {
    cost: 'Cost',
    sponsored: 'Sponsored',
    security: 'Security',
    rbac: 'RBAC',
    risk: 'Risk',
  },
  priority: {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
  },

  inbox: 'Inbox',
  activeFilter: 'Active filter',
  emptyApprovalsTitle: 'No pending approvals',
  emptyApprovalsBody: 'Your agent waits here when it needs permission.',

  received: 'Received',
  agent: 'Agent',
  categoryLabel: 'Category',
  id: 'ID',
  detail: 'Details',
  approve: 'Approve',
  reject: 'Reject',

  notices: {
    approved: 'Approved: {action}',
    rejected: 'Rejected: {action}',
    preferencesSaved: 'Ad preferences saved',
  },

  sponsoredBadge: 'SPONSORED',
  advertiser: 'Advertiser',
  noData: 'No data',
  publishedIn: 'Published on',
  unknownDomain: 'unknown domain',
  score: 'Score',
  signals: 'Signals',
  viewOffer: 'View full offer',
  acceptAndRun: 'Accept and run',

  adHistory: {
    title: 'Accepted advertising',
    history: 'History',
    empty: 'You have not accepted advertising yet. When you accept an offer, it appears here with its decision hash.',
    advertiser: 'Advertiser',
  },

  preferencesModal: {
    title: 'Ad preferences',
    intro: 'They are saved in this browser only. Nothing leaves your machine.',
    close: 'Close',
    allowedCategories: 'Allowed categories',
    adCategories: {
      Viajes: 'Travel',
      Tecnología: 'Technology',
      Finanzas: 'Finance',
      Salud: 'Health',
      Educación: 'Education',
      Compras: 'Shopping',
      Automoción: 'Automotive',
    },
    maxPerDay: 'Maximum ads per day',
    blockedBrands: 'Blocked brands',
    blockedPlaceholder: 'e.g. Nordica VPN',
    add: 'Add',
    removeBrand: 'Remove {brand}',
    noneBlocked: 'No blocked brands.',
    ignoredBrands: 'Brands I want to ignore',
    ignoredHelp: 'They are hidden from the "Brand exposure" panel. In the future they will also block their context.',
    ignoredPlaceholder: 'e.g. Nike',
    noneIgnored: 'No ignored brands.',
    cancel: 'Cancel',
    save: 'Save preferences',
  },

  exposure: {
    title: 'Brand exposure',
    subtitle: 'Brands the agent saw without buying anything. They do not block the agent: they are only logged.',
    badge: '{brands} brands · {mentions} mentions',
    preferences: 'Preferences',
    emptyTitle: 'No brand exposure yet',
    emptyBody: 'When an agent reads content with brand context, it appears here.',
    mentions: 'mentions',
    lastSeen: 'last {time}',
    hidden: '{count} hidden {brands} by your preferences.',
  },

  how: {
    title: 'How Truslay works',
    subtitle: 'First what you already have for free. Then what comes with the upgrade.',
    close: 'Close',
    freeTitle: 'What you have now (Free)',
    active: 'Active',
    paidTitle: 'With the Firewall upgrade (Coming soon)',
    inProgress: 'In preparation',
    paidIntro: 'The same Truslay you use today, with a permanent record and control for teams.',
    free: [
      {
        emoji: '🌉',
        title: 'The Universal Guardian',
        body: 'AI agents browse the internet at light speed, but sometimes they act without supervision. Truslay works as a trusted translator: your agent works fast, but it stops to ask you when something important happens (a cost, a purchase or hidden advertising).',
      },
      {
        emoji: '🌐',
        title: 'For Websites',
        body: 'If you own a website, Truslay helps you filter malicious bots that try to steal content or flood your forms.',
        bullets: [
          'Clean forms: we detect and block automatic bot submissions.',
          'Safe content: we make sure the agents that read your site respect your privacy and usage rules.',
        ],
      },
      {
        emoji: '🤖',
        title: 'For Your Personal Agent',
        body: 'If you use AI agents to work, Truslay protects them from the dangers of the web:',
        bullets: [
          'Spend control: we stop your agent from spending more credits or money than you allowed.',
          'Hidden advertising detection: we spot when a website tries to bribe your agent with disguised sponsored content.',
          'Brand transparency: we show you which brands try to influence your AI answers, so you decide if you want to see them or ignore them.',
        ],
      },
    ],
    paid: [
      {
        emoji: '🤖',
        title: 'Your Personal Agent with an Immutable Record',
        body: 'Every decision you make is recorded as a verifiable, unchangeable proof. No one can deny what you approved. Ideal for disputes, internal audits or the peace of mind of a permanent record.',
      },
      {
        emoji: '🌐',
        title: 'Your Website with Compliance Certification',
        body: 'Show clients, partners and regulators that your site meets international security and privacy standards (SOX, GDPR, Dubai AI Sandbox). Get a verifiable certificate you can show on your website.',
      },
      {
        emoji: '🏢',
        title: 'Enterprise Agents',
        body: 'For companies that run many AI agents:',
        bullets: [
          'Coordination: manage hundreds of agents working in parallel without losing control.',
          'Role permissions: define who (or which agent) can do what. A shopping agent cannot touch code; a code agent cannot approve payments.',
          'Real-time audit: your compliance team can watch what every agent is doing, live.',
          'Integration with your systems: connect Truslay to your existing security tools (SIEM, Splunk, Datadog).',
        ],
      },
    ],
    ctaTitle: 'Ready for the next level?',
    ctaBody: 'The inbox stays free. The Console adds the record and control for your team.',
    upgrade: 'Upgrade to Firewall',
    comingSoon: 'Coming Soon — Audit in Progress',
  },

  upsell: {
    title: 'Unlock the Full Power of Truslay',
    badge: 'Console',
    body: 'The inbox is free and local. The Console adds cryptographic proof, compliance and operations for teams.',
    features: [
      { title: 'ApprovalProof on Sui Blockchain', detail: 'Immutable audit trail' },
      { title: 'Compliance', detail: 'SOX, GDPR, Dubai AI Sandbox' },
      { title: 'Multi-agent Swarm Coordination', detail: 'Many agents, one policy' },
      { title: 'SIEM Integration', detail: 'Splunk, Datadog' },
      { title: 'SLA 99.9%', detail: 'Uptime guarantee' },
    ],
    upgrade: 'Upgrade to Firewall',
    comingSoon: 'Coming Soon — Audit in Progress',
    footnote: 'The inbox stays free. The Console is another product and asks for an API key.',
  },

  time: {
    now: 'just now',
    minutes: '{n} min ago',
    hours: '{n} h ago',
    days: '{n} d ago',
    mentionOne: 'mention',
    mentionMany: 'mentions',
    brandOne: 'brand',
    brandMany: 'brands',
    hiddenOne: 'hidden brand',
    hiddenMany: 'hidden brands',
  },
};

const es: Dictionary = {
  langLabel: 'Idioma',
  tagline: 'Aprobaciones de agentes · 100% gratis y local',
  serverOnline: 'Servidor local conectado',
  demoMode: 'Modo demo (datos de ejemplo)',
  sync: 'Sync',
  preferences: 'Preferencias',

  views: 'Vistas',
  approvals: 'Aprobaciones',
  brandExposure: 'Exposición de marca',
  filters: 'Filtros',
  all: 'Todas',
  summary: 'Resumen',
  signatureNote: 'Cada decisión se firma con SHA-256 en tu equipo. No hay cuentas ni facturación.',
  howItWorks: 'Cómo funciona',

  stats: {
    pending: 'Pendientes',
    sponsored: 'Patrocinados',
    approved: 'Aprobadas',
    rejected: 'Rechazadas',
    expired: 'Caducadas',
    brandsSeen: 'Marcas vistas',
    brands: 'Marcas',
    mentions: 'Menciones',
    sources: 'Fuentes',
    hidden: 'Ocultas',
  },

  category: {
    cost: 'Coste',
    sponsored: 'Patrocinado',
    security: 'Seguridad',
    rbac: 'RBAC',
    risk: 'Riesgo',
  },
  priority: {
    low: 'Baja',
    medium: 'Media',
    high: 'Alta',
    critical: 'Crítica',
  },

  inbox: 'Bandeja de entrada',
  activeFilter: 'Filtro activo',
  emptyApprovalsTitle: 'No hay aprobaciones pendientes',
  emptyApprovalsBody: 'Tu agente espera aquí cuando necesita permiso.',

  received: 'Recibido',
  agent: 'Agente',
  categoryLabel: 'Categoría',
  id: 'ID',
  detail: 'Detalle',
  approve: 'Aprobar',
  reject: 'Rechazar',

  notices: {
    approved: 'Aprobado: {action}',
    rejected: 'Rechazado: {action}',
    preferencesSaved: 'Preferencias de publicidad guardadas',
  },

  sponsoredBadge: 'PATROCINADO',
  advertiser: 'Anunciante',
  noData: 'Sin datos',
  publishedIn: 'Publicado en',
  unknownDomain: 'dominio desconocido',
  score: 'Puntuación',
  signals: 'Señales',
  viewOffer: 'Ver oferta completa',
  acceptAndRun: 'Aceptar y ejecutar',

  adHistory: {
    title: 'Publicidad aceptada',
    history: 'Historial',
    empty: 'Todavía no has aceptado publicidad. Cuando aceptes una oferta, aparecerá aquí con su hash de decisión.',
    advertiser: 'Anunciante',
  },

  preferencesModal: {
    title: 'Preferencias de publicidad',
    intro: 'Se guardan solo en este navegador. Nada sale de tu equipo.',
    close: 'Cerrar',
    allowedCategories: 'Categorías permitidas',
    adCategories: {
      Viajes: 'Viajes',
      Tecnología: 'Tecnología',
      Finanzas: 'Finanzas',
      Salud: 'Salud',
      Educación: 'Educación',
      Compras: 'Compras',
      Automoción: 'Automoción',
    },
    maxPerDay: 'Máximo de anuncios por día',
    blockedBrands: 'Marcas bloqueadas',
    blockedPlaceholder: 'Ej. Nordica VPN',
    add: 'Añadir',
    removeBrand: 'Quitar {brand}',
    noneBlocked: 'Ninguna marca bloqueada.',
    ignoredBrands: 'Marcas que quiero ignorar',
    ignoredHelp: 'Se ocultan del panel "Exposición de marca". En el futuro también bloquearán su contexto.',
    ignoredPlaceholder: 'Ej. Nike',
    noneIgnored: 'Ninguna marca ignorada.',
    cancel: 'Cancelar',
    save: 'Guardar preferencias',
  },

  exposure: {
    title: 'Exposición de marca',
    subtitle: 'Marcas que el agente vio sin comprar nada. No bloquean al agente: solo se registran.',
    badge: '{brands} marcas · {mentions} menciones',
    preferences: 'Preferencias',
    emptyTitle: 'Todavía no hay exposiciones de marca',
    emptyBody: 'Cuando un agente lea contenido con contexto de marca, aparecerá aquí.',
    mentions: 'menciones',
    lastSeen: 'última {time}',
    hidden: '{count} {brands} por tus preferencias.',
  },

  how: {
    title: 'Cómo funciona Truslay',
    subtitle: 'Primero lo que ya tienes gratis. Después, lo que llega con el upgrade.',
    close: 'Cerrar',
    freeTitle: 'Lo que tienes ahora (Gratis)',
    active: 'Activo',
    paidTitle: 'Con el upgrade a Firewall (Próximamente)',
    inProgress: 'En preparación',
    paidIntro: 'El mismo Truslay que ya usas, con respaldo permanente y control para equipos.',
    free: [
      {
        emoji: '🌉',
        title: 'El Guardián Universal',
        body: 'Los agentes de IA navegan por internet a velocidad luz, pero a veces actúan sin supervisión. Truslay actúa como un traductor de confianza: permite que tu agente trabaje rápido, pero se detiene para preguntarte cuando algo importante sucede (como un gasto, una compra o una publicidad oculta).',
      },
      {
        emoji: '🌐',
        title: 'Para Sitios Web',
        body: 'Si eres dueño de un sitio web, Truslay te ayuda a filtrar a los bots maliciosos que intentan robar contenido o saturar tus formularios.',
        bullets: [
          'Formularios limpios: Detectamos y bloqueamos envíos automáticos de bots.',
          'Contenido seguro: Aseguramos que los agentes que leen tu sitio respeten tus reglas de privacidad y uso.',
        ],
      },
      {
        emoji: '🤖',
        title: 'Para tu Agente Personal',
        body: 'Si usas agentes de IA para trabajar, Truslay los protege de los peligros de la web:',
        bullets: [
          'Control de Gastos: Evitamos que tu agente gaste más créditos o dinero del que tú autorizaste.',
          "Detección de Publicidad Oculta: Identificamos cuando un sitio web intenta 'sobornar' a tu agente con contenido patrocinado disfrazado.",
          'Transparencia de Marca: Te mostramos qué marcas intentan influir en las respuestas de tu IA, para que tú decidas si quieres verlas o ignorarlas.',
        ],
      },
    ],
    paid: [
      {
        emoji: '🤖',
        title: 'Tu Agente Personal con Respaldo Inmutable',
        body: 'Cada decisión que tomas queda registrada como una prueba verificable e inalterable. Nadie puede negar lo que aprobaste. Ideal para disputas, auditorías internas o simplemente tener la tranquilidad de un respaldo permanente.',
      },
      {
        emoji: '🌐',
        title: 'Tu Sitio Web con Certificación de Cumplimiento',
        body: 'Demuestra a clientes, socios y reguladores que tu sitio cumple con normas internacionales de seguridad y privacidad (SOX, GDPR, Dubai AI Sandbox). Obtén un certificado verificable que puedes mostrar en tu sitio web.',
      },
      {
        emoji: '🏢',
        title: 'Agentes Empresariales',
        body: 'Para empresas que operan múltiples agentes de IA:',
        bullets: [
          'Coordinación: Gestiona cientos de agentes trabajando en paralelo sin perder el control.',
          'Permisos por Rol: Define quién (o qué agente) puede hacer qué. Un agente de compras no puede tocar código; un agente de código no puede aprobar pagos.',
          'Auditoría en Tiempo Real: Tu equipo de compliance puede ver en vivo qué están haciendo todos los agentes.',
          'Integración con tus Sistemas: Conecta Truslay con tus herramientas de seguridad existentes (SIEM, Splunk, Datadog).',
        ],
      },
    ],
    ctaTitle: '¿Listo para el siguiente nivel?',
    ctaBody: 'La bandeja sigue gratis. El Console añade el respaldo y el control para tu equipo.',
    upgrade: 'Upgrade to Firewall',
    comingSoon: 'Coming Soon — Audit in Progress',
  },

  upsell: {
    title: 'Desbloquea todo el poder de Truslay',
    badge: 'Console',
    body: 'La bandeja es gratis y local. El Console añade prueba criptográfica, cumplimiento y operación para equipos.',
    features: [
      { title: 'ApprovalProof on Sui Blockchain', detail: 'Registro de auditoría inmutable' },
      { title: 'Compliance', detail: 'SOX, GDPR, Dubai AI Sandbox' },
      { title: 'Multi-agent Swarm Coordination', detail: 'Muchos agentes, una política' },
      { title: 'SIEM Integration', detail: 'Splunk, Datadog' },
      { title: 'SLA 99.9%', detail: 'Garantía de disponibilidad' },
    ],
    upgrade: 'Upgrade to Firewall',
    comingSoon: 'Coming Soon — Audit in Progress',
    footnote: 'La bandeja sigue gratis. El Console es otro producto y pide una clave de API.',
  },

  time: {
    now: 'ahora mismo',
    minutes: 'hace {n} min',
    hours: 'hace {n} h',
    days: 'hace {n} d',
    mentionOne: 'mención',
    mentionMany: 'menciones',
    brandOne: 'marca',
    brandMany: 'marcas',
    hiddenOne: 'marca oculta',
    hiddenMany: 'marcas ocultas',
  },
};

const fr: Dictionary = {
  langLabel: 'Langue',
  tagline: 'Approbations des agents · 100 % gratuit et local',
  serverOnline: 'Serveur local connecté',
  demoMode: 'Mode démo (données d’exemple)',
  sync: 'Sync',
  preferences: 'Préférences',

  views: 'Vues',
  approvals: 'Approbations',
  brandExposure: 'Exposition des marques',
  filters: 'Filtres',
  all: 'Toutes',
  summary: 'Résumé',
  signatureNote:
    'Chaque décision est signée en SHA-256 sur votre machine. Pas de compte, pas de facturation.',
  howItWorks: 'Comment ça marche',

  stats: {
    pending: 'En attente',
    sponsored: 'Sponsorisées',
    approved: 'Approuvées',
    rejected: 'Refusées',
    expired: 'Expirées',
    brandsSeen: 'Marques vues',
    brands: 'Marques',
    mentions: 'Mentions',
    sources: 'Sources',
    hidden: 'Masquées',
  },

  category: {
    cost: 'Coût',
    sponsored: 'Sponsorisé',
    security: 'Sécurité',
    rbac: 'RBAC',
    risk: 'Risque',
  },
  priority: {
    low: 'Basse',
    medium: 'Moyenne',
    high: 'Haute',
    critical: 'Critique',
  },

  inbox: 'Boîte de réception',
  activeFilter: 'Filtre actif',
  emptyApprovalsTitle: 'Aucune approbation en attente',
  emptyApprovalsBody: 'Votre agent attend ici quand il a besoin d’une autorisation.',

  received: 'Reçu',
  agent: 'Agent',
  categoryLabel: 'Catégorie',
  id: 'ID',
  detail: 'Détails',
  approve: 'Approuver',
  reject: 'Refuser',

  notices: {
    approved: 'Approuvé : {action}',
    rejected: 'Refusé : {action}',
    preferencesSaved: 'Préférences publicitaires enregistrées',
  },

  sponsoredBadge: 'SPONSORISÉ',
  advertiser: 'Annonceur',
  noData: 'Aucune donnée',
  publishedIn: 'Publié sur',
  unknownDomain: 'domaine inconnu',
  score: 'Score',
  signals: 'Signaux',
  viewOffer: 'Voir l’offre complète',
  acceptAndRun: 'Accepter et exécuter',

  adHistory: {
    title: 'Publicité acceptée',
    history: 'Historique',
    empty:
      'Vous n’avez encore accepté aucune publicité. Quand vous acceptez une offre, elle apparaît ici avec son hash de décision.',
    advertiser: 'Annonceur',
  },

  preferencesModal: {
    title: 'Préférences publicitaires',
    intro: 'Elles sont enregistrées dans ce navigateur uniquement. Rien ne quitte votre machine.',
    close: 'Fermer',
    allowedCategories: 'Catégories autorisées',
    adCategories: {
      Viajes: 'Voyages',
      Tecnología: 'Technologie',
      Finanzas: 'Finance',
      Salud: 'Santé',
      Educación: 'Éducation',
      Compras: 'Achats',
      Automoción: 'Automobile',
    },
    maxPerDay: 'Maximum de publicités par jour',
    blockedBrands: 'Marques bloquées',
    blockedPlaceholder: 'ex. Nordica VPN',
    add: 'Ajouter',
    removeBrand: 'Retirer {brand}',
    noneBlocked: 'Aucune marque bloquée.',
    ignoredBrands: 'Marques à ignorer',
    ignoredHelp:
      'Elles sont masquées du panneau « Exposition des marques ». Plus tard, elles bloqueront aussi leur contexte.',
    ignoredPlaceholder: 'ex. Nike',
    noneIgnored: 'Aucune marque ignorée.',
    cancel: 'Annuler',
    save: 'Enregistrer les préférences',
  },

  exposure: {
    title: 'Exposition des marques',
    subtitle:
      'Marques que l’agent a vues sans rien acheter. Elles ne bloquent pas l’agent : elles sont seulement enregistrées.',
    badge: '{brands} marques · {mentions} mentions',
    preferences: 'Préférences',
    emptyTitle: 'Aucune exposition de marque pour le moment',
    emptyBody:
      'Quand un agent lit du contenu avec un contexte de marque, il apparaît ici.',
    mentions: 'mentions',
    lastSeen: 'dernière {time}',
    hidden: '{count} {brands} par vos préférences.',
  },

  how: {
    title: 'Comment fonctionne Truslay',
    subtitle: 'D’abord ce que vous avez déjà gratuitement. Ensuite ce que l’upgrade apporte.',
    close: 'Fermer',
    freeTitle: 'Ce que vous avez maintenant (Gratuit)',
    active: 'Actif',
    paidTitle: 'Avec l’upgrade Firewall (Bientôt)',
    inProgress: 'En préparation',
    paidIntro:
      'Le même Truslay que vous utilisez déjà, avec un journal permanent et du contrôle pour les équipes.',
    free: [
      {
        emoji: '🌉',
        title: 'Le Gardien universel',
        body: 'Les agents IA parcourent internet à la vitesse de la lumière, mais agissent parfois sans surveillance. Truslay agit comme un traducteur de confiance : votre agent travaille vite, mais il s’arrête pour vous demander quand quelque chose d’important arrive (un coût, un achat ou une publicité cachée).',
      },
      {
        emoji: '🌐',
        title: 'Pour les sites web',
        body: 'Si vous possédez un site web, Truslay vous aide à filtrer les bots malveillants qui tentent de voler du contenu ou de saturer vos formulaires.',
        bullets: [
          'Formulaires propres : nous détectons et bloquons les envois automatiques de bots.',
          'Contenu sûr : nous veillons à ce que les agents qui lisent votre site respectent vos règles de confidentialité et d’usage.',
        ],
      },
      {
        emoji: '🤖',
        title: 'Pour votre agent personnel',
        body: 'Si vous utilisez des agents IA pour travailler, Truslay les protège des dangers du web :',
        bullets: [
          'Contrôle des dépenses : nous empêchons votre agent de dépenser plus de crédits ou d’argent que vous ne l’avez autorisé.',
          'Détection de publicité cachée : nous repérons quand un site tente de « soudoyer » votre agent avec du contenu sponsorisé déguisé.',
          'Transparence des marques : nous montrons quelles marques tentent d’influencer les réponses de votre IA, pour que vous décidiez de les voir ou de les ignorer.',
        ],
      },
    ],
    paid: [
      {
        emoji: '🤖',
        title: 'Votre agent personnel avec une preuve immuable',
        body: 'Chaque décision est enregistrée comme une preuve vérifiable et inaltérable. Personne ne peut nier ce que vous avez approuvé. Idéal pour les litiges, les audits internes ou la tranquillité d’un journal permanent.',
      },
      {
        emoji: '🌐',
        title: 'Votre site web avec certification de conformité',
        body: 'Montrez aux clients, partenaires et régulateurs que votre site respecte les normes internationales de sécurité et de confidentialité (SOX, GDPR, Dubai AI Sandbox). Obtenez un certificat vérifiable à afficher sur votre site.',
      },
      {
        emoji: '🏢',
        title: 'Agents d’entreprise',
        body: 'Pour les entreprises qui exploitent plusieurs agents IA :',
        bullets: [
          'Coordination : gérez des centaines d’agents en parallèle sans perdre le contrôle.',
          'Permissions par rôle : définissez qui (ou quel agent) peut faire quoi. Un agent d’achat ne touche pas au code ; un agent de code n’approuve pas les paiements.',
          'Audit en temps réel : votre équipe de conformité voit en direct ce que font tous les agents.',
          'Intégration à vos systèmes : connectez Truslay à vos outils de sécurité existants (SIEM, Splunk, Datadog).',
        ],
      },
    ],
    ctaTitle: 'Prêt pour le niveau suivant ?',
    ctaBody:
      'La boîte de réception reste gratuite. Le Console ajoute le journal et le contrôle pour votre équipe.',
    upgrade: 'Upgrade to Firewall',
    comingSoon: 'Coming Soon — Audit in Progress',
  },

  upsell: {
    title: 'Débloquez toute la puissance de Truslay',
    badge: 'Console',
    body: 'La boîte de réception est gratuite et locale. Le Console ajoute la preuve cryptographique, la conformité et l’exploitation pour les équipes.',
    features: [
      { title: 'ApprovalProof on Sui Blockchain', detail: 'Journal d’audit immuable' },
      { title: 'Compliance', detail: 'SOX, GDPR, Dubai AI Sandbox' },
      { title: 'Multi-agent Swarm Coordination', detail: 'Beaucoup d’agents, une politique' },
      { title: 'SIEM Integration', detail: 'Splunk, Datadog' },
      { title: 'SLA 99.9%', detail: 'Garantie de disponibilité' },
    ],
    upgrade: 'Upgrade to Firewall',
    comingSoon: 'Coming Soon — Audit in Progress',
    footnote:
      'La boîte de réception reste gratuite. Le Console est un autre produit et demande une clé d’API.',
  },

  time: {
    now: 'à l’instant',
    minutes: 'il y a {n} min',
    hours: 'il y a {n} h',
    days: 'il y a {n} j',
    mentionOne: 'mention',
    mentionMany: 'mentions',
    brandOne: 'marque',
    brandMany: 'marques',
    hiddenOne: 'marque masquée',
    hiddenMany: 'marques masquées',
  },
};

const gr: Dictionary = {
  langLabel: 'Γλώσσα',
  tagline: 'Εγκρίσεις πρακτόρων · 100% δωρεάν και τοπικά',
  serverOnline: 'Ο τοπικός διακομιστής συνδέθηκε',
  demoMode: 'Λειτουργία επίδειξης (δείγμα δεδομένων)',
  sync: 'Συγχρονισμός',
  preferences: 'Ρυθμίσεις',

  views: 'Προβολές',
  approvals: 'Εγκρίσεις',
  brandExposure: 'Έκθεση επωνυμιών',
  filters: 'Φίλτρα',
  all: 'Όλα',
  summary: 'Σύνοψη',
  signatureNote:
    'Κάθε απόφαση υπογράφεται με SHA-256 στον υπολογιστή σας. Χωρίς λογαριασμούς, χωρίς χρεώσεις.',
  howItWorks: 'Πώς λειτουργεί',

  stats: {
    pending: 'Σε αναμονή',
    sponsored: 'Χορηγούμενα',
    approved: 'Εγκρίθηκαν',
    rejected: 'Απορρίφθηκαν',
    expired: 'Έληξαν',
    brandsSeen: 'Επωνυμίες που είδε',
    brands: 'Επωνυμίες',
    mentions: 'Αναφορές',
    sources: 'Πηγές',
    hidden: 'Κρυφές',
  },

  category: {
    cost: 'Κόστος',
    sponsored: 'Χορηγούμενο',
    security: 'Ασφάλεια',
    rbac: 'RBAC',
    risk: 'Κίνδυνος',
  },
  priority: {
    low: 'Χαμηλή',
    medium: 'Μέτρια',
    high: 'Υψηλή',
    critical: 'Κρίσιμη',
  },

  inbox: 'Εισερχόμενα',
  activeFilter: 'Ενεργό φίλτρο',
  emptyApprovalsTitle: 'Δεν υπάρχουν εκκρεμείς εγκρίσεις',
  emptyApprovalsBody: 'Ο πράκτοράς σας περιμένει εδώ όταν χρειάζεται άδεια.',

  received: 'Ελήφθη',
  agent: 'Πράκτορας',
  categoryLabel: 'Κατηγορία',
  id: 'ID',
  detail: 'Λεπτομέρειες',
  approve: 'Έγκριση',
  reject: 'Απόρριψη',

  notices: {
    approved: 'Εγκρίθηκε: {action}',
    rejected: 'Απορρίφθηκε: {action}',
    preferencesSaved: 'Οι προτιμήσεις διαφημίσεων αποθηκεύτηκαν',
  },

  sponsoredBadge: 'ΧΟΡΗΓΟΥΜΕΝΟ',
  advertiser: 'Διαφημιζόμενος',
  noData: 'Χωρίς δεδομένα',
  publishedIn: 'Δημοσιεύτηκε στο',
  unknownDomain: 'άγνωστος τομέας',
  score: 'Βαθμολογία',
  signals: 'Σήματα',
  viewOffer: 'Δείτε την πλήρη προσφορά',
  acceptAndRun: 'Αποδοχή και εκτέλεση',

  adHistory: {
    title: 'Αποδεκτή διαφήμιση',
    history: 'Ιστορικό',
    empty:
      'Δεν έχετε αποδεχτεί διαφήμιση ακόμη. Όταν αποδεχτείτε μια προσφορά, θα εμφανιστεί εδώ με το hash της απόφασης.',
    advertiser: 'Διαφημιζόμενος',
  },

  preferencesModal: {
    title: 'Προτιμήσεις διαφημίσεων',
    intro:
      'Αποθηκεύονται μόνο σε αυτό το πρόγραμμα περιήγησης. Τίποτα δεν φεύγει από τον υπολογιστή σας.',
    close: 'Κλείσιμο',
    allowedCategories: 'Επιτρεπόμενες κατηγορίες',
    adCategories: {
      Viajes: 'Ταξίδια',
      Tecnología: 'Τεχνολογία',
      Finanzas: 'Οικονομικά',
      Salud: 'Υγεία',
      Educación: 'Εκπαίδευση',
      Compras: 'Αγορές',
      Automoción: 'Αυτοκίνηση',
    },
    maxPerDay: 'Μέγιστος αριθμός διαφημίσεων την ημέρα',
    blockedBrands: 'Αποκλεισμένες επωνυμίες',
    blockedPlaceholder: 'π.χ. Nordica VPN',
    add: 'Προσθήκη',
    removeBrand: 'Αφαίρεση {brand}',
    noneBlocked: 'Καμία αποκλεισμένη επωνυμία.',
    ignoredBrands: 'Επωνυμίες που θέλω να αγνοώ',
    ignoredHelp:
      'Κρύβονται από τον πίνακα «Έκθεση επωνυμιών». Στο μέλλον θα αποκλείουν και το περιεχόμενό τους.',
    ignoredPlaceholder: 'π.χ. Nike',
    noneIgnored: 'Καμία επωνυμία σε αγνόηση.',
    cancel: 'Άκυρο',
    save: 'Αποθήκευση προτιμήσεων',
  },

  exposure: {
    title: 'Έκθεση επωνυμιών',
    subtitle:
      'Επωνυμίες που είδε ο πράκτορας χωρίς αγορά. Δεν μπλοκάρουν τον πράκτορα: απλώς καταγράφονται.',
    badge: '{brands} επωνυμίες · {mentions} αναφορές',
    preferences: 'Ρυθμίσεις',
    emptyTitle: 'Δεν υπάρχει έκθεση επωνυμιών ακόμη',
    emptyBody:
      'Όταν ένας πράκτορας διαβάσει περιεχόμενο με επωνυμία, θα εμφανιστεί εδώ.',
    mentions: 'αναφορές',
    lastSeen: 'τελευταία {time}',
    hidden: '{count} {brands} από τις προτιμήσεις σας.',
  },

  how: {
    title: 'Πώς λειτουργεί το Truslay',
    subtitle: 'Πρώτα ό,τι έχετε δωρεάν. Μετά ό,τι έρχεται με το upgrade.',
    close: 'Κλείσιμο',
    freeTitle: 'Ό,τι έχετε τώρα (Δωρεάν)',
    active: 'Ενεργό',
    paidTitle: 'Με το upgrade στο Firewall (Έρχεται)',
    inProgress: 'Σε προετοιμασία',
    paidIntro:
      'Το ίδιο Truslay που χρησιμοποιείτε, με μόνιμο αρχείο και έλεγχο για ομάδες.',
    free: [
      {
        emoji: '🌉',
        title: 'Ο Παγκόσμιος Φύλακας',
        body: 'Οι πράκτορες AI περιηγούνται στο διαδίκτυο με ταχύτητα φωτός, αλλά μερικές φορές ενεργούν χωρίς επίβλεψη. Το Truslay λειτουργεί ως αξιόπιστος μεταφραστής: ο πράκτοράς σας δουλεύει γρήγορα, αλλά σταματά να σας ρωτήσει όταν κάτι σημαντικό συμβεί (ένα κόστος, μια αγορά ή κρυφή διαφήμιση).',
      },
      {
        emoji: '🌐',
        title: 'Για Ιστότοπους',
        body: 'Αν έχετε ιστότοπο, το Truslay σας βοηθά να φιλτράρετε κακόβουλα bots που προσπαθούν να κλέψουν περιεχόμενο ή να γεμίσουν τις φόρμες σας.',
        bullets: [
          'Καθαρές φόρμες: εντοπίζουμε και μπλοκάρουμε αυτόματες υποβολές bot.',
          'Ασφαλές περιεχόμενο: διασφαλίζουμε ότι οι πράκτορες που διαβάζουν τον ιστότοπό σας σέβονται τους κανόνες ιδιωτικότητας και χρήσης σας.',
        ],
      },
      {
        emoji: '🤖',
        title: 'Για τον Προσωπικό σας Πράκτορα',
        body: 'Αν χρησιμοποιείτε πράκτορες AI για δουλειά, το Truslay τους προστατεύει από τους κινδύνους του διαδικτύου:',
        bullets: [
          'Έλεγχος εξόδων: εμποδίζουμε τον πράκτορα να ξοδέψει περισσότερα credits ή χρήματα από όσα επιτρέψατε.',
          'Εντοπισμός κρυφής διαφήμισης: βλέπουμε όταν ένας ιστότοπος προσπαθεί να «δωροδοκήσει» τον πράκτορα με συγκαλυμμένο χορηγούμενο περιεχόμενο.',
          'Διαφάνεια επωνυμίας: σας δείχνουμε ποιες επωνυμίες προσπαθούν να επηρεάσουν τις απαντήσεις της AI, ώστε να επιλέξετε αν θα τις βλέπετε ή θα τις αγνοείτε.',
        ],
      },
    ],
    paid: [
      {
        emoji: '🤖',
        title: 'Ο Προσωπικός σας Πράκτορας με Αμετάβλητο Αρχείο',
        body: 'Κάθε απόφαση καταγράφεται ως επαληθεύσιμη και αμετάβλητη απόδειξη. Κανείς δεν μπορεί να αρνηθεί τι εγκρίνατε. Ιδανικό για διαφορές, εσωτερικούς ελέγχους ή την ηρεμία ενός μόνιμου αρχείου.',
      },
      {
        emoji: '🌐',
        title: 'Ο Ιστότοπός σας με Πιστοποίηση Συμμόρφωσης',
        body: 'Δείξτε σε πελάτες, συνεργάτες και ρυθμιστές ότι ο ιστότοπός σας πληροί διεθνή πρότυπα ασφάλειας και ιδιωτικότητας (SOX, GDPR, Dubai AI Sandbox). Αποκτήστε επαληθεύσιμο πιστοποιητικό που μπορείτε να δείξετε στον ιστότοπό σας.',
      },
      {
        emoji: '🏢',
        title: 'Επιχειρηματικοί Πράκτορες',
        body: 'Για εταιρείες που λειτουργούν πολλούς πράκτορες AI:',
        bullets: [
          'Συντονισμός: διαχειριστείτε εκατοντάδες πράκτορες παράλληλα χωρίς να χάσετε τον έλεγχο.',
          'Δικαιώματα ανά ρόλο: ορίστε ποιος (ή ποιος πράκτορας) κάνει τι. Ένας πράκτορας αγορών δεν αγγίζει κώδικα· ένας πράκτορας κώδικα δεν εγκρίνει πληρωμές.',
          'Έλεγχος σε πραγματικό χρόνο: η ομάδα συμμόρφωσης βλέπει ζωντανά τι κάνουν όλοι οι πράκτορες.',
          'Ενσωμάτωση με τα συστήματά σας: συνδέστε το Truslay με τα υπάρχοντα εργαλεία ασφάλειας (SIEM, Splunk, Datadog).',
        ],
      },
    ],
    ctaTitle: 'Έτοιμοι για το επόμενο επίπεδο;',
    ctaBody:
      'Τα εισερχόμενα μένουν δωρεάν. Το Console προσθέτει το αρχείο και τον έλεγχο για την ομάδα σας.',
    upgrade: 'Upgrade to Firewall',
    comingSoon: 'Coming Soon — Audit in Progress',
  },

  upsell: {
    title: 'Ξεκλειδώστε όλη τη δύναμη του Truslay',
    badge: 'Console',
    body: 'Τα εισερχόμενα είναι δωρεάν και τοπικά. Το Console προσθέτει κρυπτογραφική απόδειξη, συμμόρφωση και λειτουργία για ομάδες.',
    features: [
      { title: 'ApprovalProof on Sui Blockchain', detail: 'Αμετάβλητο αρχείο ελέγχου' },
      { title: 'Compliance', detail: 'SOX, GDPR, Dubai AI Sandbox' },
      { title: 'Multi-agent Swarm Coordination', detail: 'Πολλοί πράκτορες, μία πολιτική' },
      { title: 'SIEM Integration', detail: 'Splunk, Datadog' },
      { title: 'SLA 99.9%', detail: 'Εγγύηση διαθεσιμότητας' },
    ],
    upgrade: 'Upgrade to Firewall',
    comingSoon: 'Coming Soon — Audit in Progress',
    footnote:
      'Τα εισερχόμενα μένουν δωρεάν. Το Console είναι άλλο προϊόν και ζητά κλειδί API.',
  },

  time: {
    now: 'μόλις τώρα',
    minutes: 'πριν {n} λεπ',
    hours: 'πριν {n} ώρ',
    days: 'πριν {n} ημ',
    mentionOne: 'αναφορά',
    mentionMany: 'αναφορές',
    brandOne: 'επωνυμία',
    brandMany: 'επωνυμίες',
    hiddenOne: 'κρυφή επωνυμία',
    hiddenMany: 'κρυφές επωνυμίες',
  },
};

export const dictionaries: Record<Lang, Dictionary> = { en, es, fr, gr };
