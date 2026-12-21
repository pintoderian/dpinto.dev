// Contenido del sitio y del CV. Fuentes: perfil de LinkedIn (PDF exportado) y los repositorios
// de Codegea (Nimbus, Nimbus ERP, plugin de WooCommerce, infraestructura y codegea.com).

export const profile = {
  name: "Derian Pinto Mendoza",
  shortName: "Derian Pinto",
  role: "Senior Full Stack Developer",
  headline: "Senior Full Stack Developer | SaaS, integraciones ERP e IA aplicada",
  location: "Guayaquil, Ecuador",
  timezone: "UTC-5",
  email: "dpintoec@gmail.com",
  site: "https://dpinto.dev",
  cvPath: "/cv/derian-pinto-mendoza-cv.pdf",
  company: { name: "Codegea", url: "https://codegea.com" },
  social: {
    linkedin: "https://www.linkedin.com/in/pintoderian/",
    github: "https://github.com/pintoderian"
  },
  summary:
    "Senior Full Stack Developer con 8 años construyendo sistemas web, APIs e integraciones en producción. Fundador de Codegea, donde diseñé y opero dos productos SaaS propios: Nimbus, plataforma de facturación electrónica para el SRI, y Nimbus ERP, un ERP multiempresa con 24 módulos. Experiencia en medios nacionales (El Universo, Ecuavisa), integraciones con SAP Business One y pasarelas de pago, IA aplicada con servidores MCP, migraciones sin interrumpir la operación y DevOps. Me integro a equipos remotos o tomo proyectos completos de principio a fin."
};

export const clients = [
  "El Universo", "Ecuavisa", "Godcorp", "Gasec", "Orodelti", "Ferremundo", "Hotel Oro Verde", "DMori", "Geobienes"
];

export type Proof = { icon: string; title: string; text: string };

export const proofs: Proof[] = [
  { icon: "solar:rocket-2-linear", title: "Construyo productos SaaS completos", text: "Diseñé y opero Nimbus y Nimbus ERP: multiempresa, API pública documentada, app móvil en Google Play y 24 módulos de negocio." },
  { icon: "solar:route-linear", title: "De la idea a producción, sin intermediarios", text: "Levanto requerimientos, diseño la arquitectura, desarrollo, despliego y mantengo. Fui Tech Lead y hoy dirijo mi propio estudio." },
  { icon: "solar:shield-check-linear", title: "Migro sistemas críticos sin detenerlos", text: "Cambié el CMS de ecuavisa.com sin detener la publicación. Hoy migro el backend de Nimbus de Laravel a Go con una regla: cero funcionalidad perdida." },
  { icon: "solar:magic-stick-3-linear", title: "IA que ya trabaja en producción", text: "Cotizador inteligente, chatbot e inbox omnicanal, enrutamiento de tickets y servidores MCP que operan sistemas internos." },
  { icon: "solar:link-round-angle-linear", title: "Integro lo que nadie quiere tocar", text: "SAP Business One desde 2020, Datafast, Contífico, SRI, WooCommerce y WhatsApp, con webhooks firmados, reintentos e idempotencia." },
  { icon: "solar:test-tube-linear", title: "Ingeniería que se puede auditar", text: "Más de 200 archivos de pruebas automatizadas, CI/CD con pruebas E2E, contratos OpenAPI y más de 3.000 commits en mis productos desde 2024." }
];

export type Project = {
  name: string; kind: string; icon: string; url?: string;
  text: string; facts: string[]; stack: string[];
};

// Los dos primeros se muestran destacados, con maqueta (ver FeaturedProjects.astro).
export const projects: Project[] = [
  { name: "Nimbus", kind: "SaaS propio · Facturación electrónica", icon: "solar:bill-list-linear", url: "https://nimbus.com.ec",
    text: "Plataforma de facturación electrónica para el SRI de Ecuador: los 6 comprobantes con firma XAdES-BES, panel multiempresa con datos aislados, app móvil, API pública versionada con portal para integradores y webhooks con idempotencia. Hoy migro su backend de Laravel a Go y sus paneles a React.",
    facts: ["6 apps en un monorepo", "830+ commits", "110 archivos de pruebas en Go"], stack: ["Go", "Laravel", "React", "Expo", "Astro", "PostgreSQL", "Redis", "Docker"] },
  { name: "Nimbus ERP", kind: "SaaS propio · ERP multiempresa", icon: "solar:widget-5-linear",
    text: "Una base de datos por empresa, dominios propios y 24 módulos que cada empresa activa según lo que necesita: contabilidad, punto de venta, tesorería, CRM, fidelización e inbox con WhatsApp, Messenger, Instagram y Telegram.",
    facts: ["24 módulos activables", "1.300+ commits", "100+ archivos de pruebas"], stack: ["Node.js", "Hono", "React", "TanStack", "Prisma", "PostgreSQL", "Caddy", "Cloudflare R2"] },
  { name: "Cotizador con IA", kind: "IA aplicada", icon: "solar:magic-stick-3-linear",
    text: "Asistente que consulta el catálogo y cotizaciones anteriores mientras el servidor calcula los totales. Genera PDF con marca, Gantt, y da seguimiento a proyectos, vendedores y pagos.",
    facts: ["Totales calculados por el servidor", "PDF y Gantt automáticos"], stack: ["LLMs", "MCP", "Laravel", "Vue"] },
  { name: "Nimbus ERP for WooCommerce", kind: "Plugin de WordPress", icon: "solar:cart-large-2-linear",
    text: "Conecta tiendas WooCommerce con el ERP: pedidos pagados como ventas, stock sincronizado sin pisar cambios y newsletter con doble opt-in, mediante webhooks firmados con HMAC y reintentos.",
    facts: ["Releases automáticos", "Idempotente"], stack: ["PHP", "WordPress", "WooCommerce", "GitHub Actions"] },
  { name: "Infraestructura multiproyecto", kind: "DevOps", icon: "solar:server-square-linear",
    text: "VPS compartido por varios productos detrás de Cloudflare: PostgreSQL aislado por proyecto, Nginx como única entrada, firewall que solo acepta tráfico de Cloudflare y despliegues sin downtime.",
    facts: ["Sin downtime al desplegar"], stack: ["Docker", "Nginx", "PostgreSQL", "Cloudflare"] },
  { name: "codegea.com", kind: "Sitio bilingüe", icon: "solar:global-linear", url: "https://codegea.com",
    text: "Sitio de mi estudio en español e inglés, generado estático, con pipeline de imágenes a Cloudflare R2, formularios con registro en Turso y SEO técnico: JSON-LD, IndexNow y versión Markdown para agentes de IA.",
    facts: ["1.000+ commits"], stack: ["Next.js", "React", "Turso", "Cloudflare R2"] },
  { name: "GODCORP", kind: "Modernización", icon: "solar:refresh-circle-linear",
    text: "Modernización de sistemas por etapas, sin detener la operación, con un pipeline de CI/CD que hace rollback automático si algo falla.",
    facts: ["Rollback automático"], stack: ["GitLab CI/CD", "Docker", "AWS"] },
  { name: "El Universo y Ecuavisa", kind: "Medios nacionales", icon: "solar:document-text-linear",
    text: "Migración de CMS sin detener la publicación, APIs en Express y TypeScript, componentes React sobre Arc Publishing y micrositios en Next.js para dos de los medios más grandes de Ecuador.",
    facts: ["Cero interrupciones significativas"], stack: ["React", "Next.js", "Node.js", "Nginx"] }
];

export const services = [
  { icon: "solar:widget-5-linear", title: "Sistemas y SaaS a medida", text: "Plataformas internas y productos multiempresa listos para crecer." },
  { icon: "solar:link-round-angle-linear", title: "Integraciones", text: "ERP, pagos, facturación, tiendas y mensajería conectados de verdad." },
  { icon: "solar:magic-stick-3-linear", title: "IA aplicada y segura", text: "Asistentes, agentes y servidores MCP con acceso controlado a sus sistemas." },
  { icon: "solar:refresh-circle-linear", title: "Modernización", text: "Migraciones por etapas sin detener la operación." },
  { icon: "solar:cloud-linear", title: "Infraestructura", text: "Despliegues automáticos, servidores estables y costos bajo control." },
  { icon: "solar:lightbulb-bolt-linear", title: "Consultoría técnica", text: "Auditorías, arquitectura y hojas de ruta, por horas." }
];

export const steps = [
  { title: "Llamada de diagnóstico", text: "Entiendo el problema y el contexto técnico." },
  { title: "Propuesta escrita", text: "Alcance, plazos y precio claros." },
  { title: "Entregas frecuentes", text: "Avances que usted puede probar y comentar." },
  { title: "Producción y soporte", text: "Despliegue, documentación y acompañamiento." }
];

export type Job = {
  company: string; role: string; from: string; to: string; location: string; current?: boolean;
  summary: string; highlights: string[]; clients?: string; stack: string[];
};

export const experience: Job[] = [
  { company: "Codegea", role: "Fundador y Lead Full Stack Developer", from: "Mar 2023", to: "Actualidad", location: "Guayaquil, Ecuador", current: true,
    summary: "Fundé y dirijo un estudio de software: trato directo con cada cliente y respondo por todo el ciclo, desde el levantamiento de requerimientos hasta el despliegue y el mantenimiento en producción, para empresas de retail, industria, hotelería y servicios.",
    highlights: [
      "Nimbus, SaaS de facturación electrónica: los 6 comprobantes del SRI, panel multiempresa con aislamiento de datos, app móvil publicada en Google Play y API pública versionada con documentación para integradores, webhooks e idempotencia. Dirijo la migración de su backend de Laravel a Go y de sus paneles a React sin perder funcionalidad.",
      "Nimbus ERP: ERP SaaS multiempresa con una base de datos por empresa, dominios propios y 24 módulos activables: contabilidad, punto de venta, cuentas por cobrar y pagar, tesorería, CRM, fidelización e inbox omnicanal con WhatsApp, Messenger, Instagram y Telegram.",
      "Plugin de WooCommerce que conecta tiendas en línea con el ERP: pedidos, stock e inscripciones al newsletter mediante webhooks firmados (HMAC), reintentos e idempotencia.",
      "Cotizador interno con IA: un asistente que consulta el catálogo y cotizaciones anteriores mientras el servidor calcula los totales. Genera PDF con marca, Gantt, proyectos, vendedores y pagos.",
      "Asistentes y agentes sobre distintos modelos de lenguaje (LLMs) integrados a los sistemas del cliente con acceso controlado, y enrutamiento automático de tickets de soporte.",
      "Servidores e integraciones MCP (Model Context Protocol) para que la IA consulte y opere herramientas, APIs y sistemas internos.",
      "Integraciones con SAP Business One, Datafast, Contífico y APIs de terceros; automatizaciones con n8n, Power Automate y ActiveCampaign.",
      "Infraestructura propia y de clientes: AWS (EC2, S3, SQS, DynamoDB), VPS multiproyecto con Docker detrás de Cloudflare, CI/CD con GitHub Actions y GitLab, pruebas E2E y Nginx."
    ],
    clients: "Godcorp, Gasec, Orodelti, Ferremundo (Vink), Hotel Oro Verde, DMori y Geobienes, entre otros.",
    stack: ["Go", "Laravel", "NestJS", "Node.js", "Hono", "TypeScript", "React", "React Native", "Next.js", "Vue", "PostgreSQL", "Redis", "Docker", "AWS"] },
  { company: "Diario El Universo", role: "Senior Full Stack Developer", from: "Sep 2021", to: "Sep 2023", location: "Ecuador",
    summary: "Desarrollo full stack en uno de los medios digitales más grandes de Ecuador: frontend, APIs, infraestructura y monetización de eluniverso.com.",
    highlights: [
      "Desarrollé componentes en React sobre Arc Publishing para eluniverso.com.",
      "Integré la API deportiva Datafactory, transformando su respuesta de XML a JSON para alimentar los componentes deportivos.",
      "Creé micrositios con Next.js y Tailwind CSS y mejoré componentes existentes para la experiencia de usuario.",
      "Desarrollé APIs con Express, TypeScript y Jest, con Husky y Prettier en el flujo de trabajo.",
      "Migré sitios a Digital Ocean para mejorar escalabilidad y mantuve los servidores Nginx.",
      "Integré DoubleClick for Publishers (DFP) con Piano y mantuve los módulos publicitarios.",
      "Implementé Directus como headless CMS para procesos internos, trabajando con Scrum."
    ],
    stack: ["React", "Arc Publishing", "Next.js", "Tailwind CSS", "Express", "TypeScript", "Jest", "Nginx"] },
  { company: "Ecuavisa", role: "Senior Full Stack Developer", from: "Oct 2020", to: "Sep 2021", location: "Ecuador",
    summary: "Responsable técnico del sitio de un canal de televisión nacional; lideré su cambio de CMS sin detener la publicación de noticias.",
    highlights: [
      "Lideré la migración del CMS de ecuavisa.com de Drupal a IterCMS (Protecmedia) sin interrupciones significativas del sitio.",
      "Integré la plataforma de video Mediastream en el CMS.",
      "Desarrollé módulos personalizados y micrositios para eventos y campañas de marketing.",
      "Optimicé la velocidad del sitio y su posicionamiento en Google; corregí las plantillas AMP para móviles.",
      "Administré los servidores de APIs y módulos, gestioné usuarios del CMS y di soporte técnico a la redacción."
    ],
    stack: ["Drupal", "IterCMS", "PHP", "JavaScript", "SEO", "AMP"] },
  { company: "SV Technology", role: "Tech Lead", from: "Mar 2020", to: "Sep 2020", location: "Ecuador",
    summary: "Lideré un equipo de desarrollo y entregué sistemas de facturación electrónica y nómina integrados con SAP Business One (cargo registrado como Líder de Proyectos).",
    highlights: [
      "Definí el rumbo técnico de los proyectos y supervisé la entrega del equipo.",
      "Desarrollé sistemas de facturación electrónica con Laravel y Vue.js integrados con SAP Business One.",
      "Desarrollé un sistema de nómina con Laravel y Vue.js para el cálculo y procesamiento de pagos.",
      "Migré bases de datos entre MySQL, SQL Server y PostgreSQL asegurando la integridad de los datos.",
      "Construí módulos a medida para distintos departamentos y di seguimiento a pruebas e implementación."
    ],
    stack: ["Laravel", "Vue.js", "SAP Business One", "MySQL", "SQL Server", "PostgreSQL"] },
  { company: "Orodelti", role: "Full Stack Developer", from: "Sep 2018", to: "Mar 2020", location: "Ecuador",
    summary: "Construí las plataformas internas, apps móviles e informes que sostenían la operación diaria de la empresa.",
    highlights: [
      "Desarrollé plataformas empresariales con PHP, Laravel, Vue.js, Node.js, jQuery y .NET.",
      "Creé aplicaciones móviles Android.",
      "Analicé datos y generé informes para la toma de decisiones del negocio.",
      "Administré y optimicé bases de datos PostgreSQL, SQL Server y MySQL, incluidas migraciones."
    ],
    stack: ["PHP", "Laravel", "Vue.js", "Node.js", ".NET", "Android", "SQL Server"] }
];

export const education = [
  { title: "Ingeniería en Sistemas, Ciencias Informáticas", school: "Universidad Laica Eloy Alfaro de Manabí", dates: "2012 – 2017" }
];

export const certifications = ["Scrum Foundations Professional Certificate (SFPC)"];

export const skills = [
  { group: "Backend", icon: "solar:server-2-linear", items: "Go, PHP, Laravel, Node.js, NestJS, Hono, Express, TypeScript, .NET, APIs REST, OpenAPI" },
  { group: "Frontend y móvil", icon: "solar:monitor-smartphone-linear", items: "React, Next.js, Vue.js, Astro, TanStack, Tailwind CSS, React Native (Expo), Android" },
  { group: "Datos", icon: "solar:database-linear", items: "PostgreSQL, MySQL, SQL Server, Redis, DynamoDB, Prisma, Turso" },
  { group: "Cloud y DevOps", icon: "solar:cloud-linear", items: "AWS (EC2, S3, SQS), Docker, Podman, GitHub Actions, GitLab CI/CD, Nginx, Caddy, Cloudflare (R2)" },
  { group: "IA y automatización", icon: "solar:cpu-bolt-linear", items: "LLMs, OpenAI, MCP, agentes de IA, chatbots, n8n, Power Automate" },
  { group: "Integraciones", icon: "solar:link-circle-linear", items: "SAP Business One, Datafast, Contífico, SRI (XAdES-BES), WooCommerce, WhatsApp, Messenger, webhooks, colas" },
  { group: "Arquitectura y calidad", icon: "solar:shield-check-linear", items: "SaaS multi-tenant, arquitectura de plugins, idempotencia, pruebas automatizadas y E2E, Scrum" }
];
