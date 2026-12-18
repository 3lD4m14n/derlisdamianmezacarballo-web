/**
 * Spanish copy for the site and the CV. content/en.ts mirrors it in English: change both together.
 *
 * Honesty rules from the professional dossier, keep them when editing:
 * - MCP: team effort. "Desarrollé varios servidores MCP en un esfuerzo de equipo", never "lideré".
 * - Education: "(en curso)" only, no semester or year.
 * - GitHub: omitted until there is a relevant public repository.
 * - Salary expectations and the job-application history never go on the site.
 */

import type { Content, Experience, Metric, Profile, Project, SkillGroup, Ui } from "./types";

const profile: Profile = {
  fullName: "Derlis Damián Meza Carballo",
  shortName: "Derlis Meza",
  surnames: "Meza Carballo",
  givenNames: "Derlis Damián",
  role: "Senior Full Stack & AI Engineer",
  location: "Paraguay",
  email: "derlisdamianmeza@gmail.com",
  linkedin: "https://www.linkedin.com/in/derlismezacarballo",
  linkedinLabel: "linkedin.com/in/derlismezacarballo",
  remote: "Remoto, con experiencia en equipos de LATAM y Silicon Valley",
  remoteShort: "Remoto · LATAM y EE. UU.",
  languages: [
    { name: "Español", level: "Nativo" },
    { name: "Inglés", level: "Avanzado (C1)" },
  ],
  education: {
    degree: "Licenciatura en Ciencias Informáticas",
    school: "Universidad Nacional de Asunción (UNA)",
    schoolShort: "UNA",
    status: "en curso",
  },
  tenure: "+5 años con Python/Django · últimos 2 en sistemas LLM en producción",
  pitch: "Transformo procesos complejos en sistemas automatizados y escalables.",
  summary:
    "Desde backends robustos en Python y interfaces en React y Next.js hasta agentes autónomos, pipelines RAG con memoria iterativa y procesamiento inteligente de documentos con OCR y visión computacional.",
  about:
    "He aportado valor tanto en startups de alto crecimiento en Silicon Valley como en grandes corporaciones de medios y del sector bancario. Aplico prácticas de seguridad de IA en entornos regulados y gestiono equipos de desarrollo bajo Agile/Scrum.",
  updated: "diciembre de 2026",
};

const experience: Experience[] = [
  {
    id: "clt-banco",
    company: "Banco Continental",
    place: "Paraguay",
    role: "Senior Full Stack AI Developer",
    start: "2026-02",
    end: null,
    context:
      "Contratado por CLT para proyectos de IA y virtualización documental de Banco Continental, en su casa matriz.",
    highlights: [
      "Diseño del sistema centralizado de OCR e IA que lee, clasifica y almacena pagarés, extractos, cédulas y contratos: ~3.000 documentos por semana.",
      "Pipelines adaptativos: modelos deterministas para documentos oficiales (>90% de precisión general, tendiente al 100% en cédulas) y modelos más autónomos para restaurar texto histórico o deteriorado.",
      "Aplicaciones full stack con React y Python sobre arquitectura orientada a eventos para flujos bancarios asíncronos y masivos.",
      "Desarrollé varios servidores MCP en un esfuerzo de equipo, que expuso ~17 sistemas internos a otros proyectos de IA del banco.",
      "Seguridad de IA estricta: enmascarado de datos sensibles con AWS Comprehend, guardrails y validación de salidas.",
      "Golden Dataset por iteración, evaluaciones y observabilidad con LangFuse, y revisión humana antes de desplegar.",
    ],
    stack: ["Python", "React", "C#", ".NET", "Java", "Spring Boot", "Event-Driven", "MCP", "AWS Comprehend", "LangFuse", "JWT + roles", "Docker", "Kubernetes", "CI/CD", "Claude Code"],
  },
  {
    id: "autograph",
    company: "Autograph",
    place: "Silicon Valley · Remoto",
    role: "Senior Full Stack Engineer (AI Product)",
    start: "2025-07",
    end: "2025-12",
    context: "Startup de biografías interactivas creadas mediante agentes de voz con IA.",
    highlights: [
      "Participación transversal, del backend a la interfaz, hasta la salida de la v1.0 al mercado internacional.",
      "Frontend en Next.js y React con servicios orientados a eventos para procesar llamadas en tiempo real.",
      "RAG y bases vectoriales para que el agente recupere el contexto de llamadas previas y actualice cada biografía de forma iterativa.",
      "Ingesta automatizada: procesamiento, filtrado y resumen de voz y texto para generar capítulos biográficos.",
      "Inicio de sesión con Google (OAuth 2.0), JWT y sistema de roles y permisos.",
      "Enmascarado equilibrado: guardrails y validación que conservan el nombre, los lugares y las historias que la biografía necesita.",
    ],
    stack: ["Next.js", "React", "RAG", "Vector DB", "Voice AI", "OAuth 2.0", "Scrum", "Docker", "Kubernetes", "CI/CD", "Claude Code"],
  },
  {
    id: "clt-lead",
    company: "CLT · Grupo Continental",
    place: "Paraguay",
    role: "Lead AI Product Developer / Backend Developer",
    start: "2024-11",
    end: "2025-07",
    context:
      "Principal responsable de productos de IA en la Software Factory del grupo, con liderazgo técnico de facto sobre el equipo.",
    highlights: [
      "Coordinación de desarrolladores para entregar soluciones de automatización e IA a las empresas del grupo.",
      "Research Agent para Radio Ñandutí: de 2–4 horas de investigación a 25–30 minutos, con revisión humana incluida.",
      "Agente de análisis competitivo con clustering para detectar tendencias y tópicos en redes sociales en tiempo real.",
      "CRM corporativo con RAG e integración con Meta API para canalizar conversaciones hacia cada departamento.",
    ],
    stack: ["Agentes autónomos", "C#", ".NET", "Java", "Spring Boot", "RAG", "Clustering", "Meta API", "Guardrails", "Docker", "Kubernetes", "CI/CD", "Claude Code"],
  },
  {
    id: "solvan",
    company: "Solvan",
    place: "Software Factory",
    role: "Backend Developer / Lead CRM Backend Developer",
    start: "2021-05",
    end: "2024-11",
    context:
      "Software Factory con un CRM propio: ~8 empresas afiliadas y ~500 usuarios por cliente.",
    highlights: [
      "Ascenso a desarrollador principal del backend del CRM, en colaboración directa con el CTO.",
      "Unificación de códigos fragmentados en una versión Master: de semanas de actualización manual por cliente a un solo Pull Request.",
      "Despliegue automático con GitHub Actions, réplicas zero-downtime y rollback inmediato.",
      "Módulos en Django, FastAPI y Celery, frontend en React y Angular, PostgreSQL y Snowflake para analytics.",
      "Integración pionera de la API de Asistentes de OpenAI para automatizar la atención y derivación en el CRM.",
    ],
    stack: ["Django", "FastAPI", "Celery", "PostgreSQL", "Snowflake", "GitHub Actions", "Docker", "Kubernetes", "CI/CD"],
  },
];

const metrics: Metric[] = [
  {
    id: "docs",
    value: "~3.000",
    unit: "docs/semana",
    label: "OCR + IA en Banco Continental",
    note: ">90% de precisión general, tendiente al 100% en cédulas",
  },
  {
    id: "research",
    value: "25–30",
    unit: "min",
    label: "Research Agent, Radio Ñandutí",
    note: "Antes 2–4 horas. Incluye la revisión humana",
  },
  {
    id: "mcp",
    value: "~17",
    unit: "sistemas",
    label: "Servidores MCP en Banco Continental",
    note: "Trabajo de equipo: contribuí a varios de ellos",
  },
  {
    id: "crm",
    value: "1",
    unit: "Pull Request",
    label: "Despliegue del CRM de Solvan",
    note: "Antes, semanas de trabajo manual. ~8 empresas, ~500 usuarios por cliente",
  },
];

const projects: Project[] = [
  {
    id: "ocr-ia",
    title: "OCR + IA para documentos bancarios",
    client: "Banco Continental",
    need: "Pagarés, extractos, cédulas y contratos debían leerse, clasificarse y almacenarse en las bases corporativas.",
    built:
      "Sistema centralizado con pipelines adaptativos: modelos deterministas para documentos oficiales y modelos más autónomos y ligeros para restaurar texto antiguo o deteriorado.",
    result: "~3.000 documentos por semana y >90% de precisión general, tendiente al 100% en cédulas.",
    stack: ["Python", "React", "OCR", "Event-Driven", "AWS Comprehend"],
  },
  {
    id: "research-agent",
    title: "Research Agent periodístico",
    client: "Radio Ñandutí · CLT",
    need: "Preparar una entrevista exigía entre 2 y 4 horas de investigación.",
    built:
      "Agente autónomo que investiga, contrasta fuentes abiertas y arma guiones de entrevista ajustando el tono requerido.",
    result: "De 2–4 horas a 25–30 minutos en total, con revisión humana incluida.",
    stack: ["Agentes autónomos", "Tools", "Fuentes abiertas"],
  },
  {
    id: "autograph",
    title: "Biografías con agentes de voz",
    client: "Autograph · Silicon Valley",
    need: "El agente tenía que recordar llamadas previas y convertir conversaciones en capítulos biográficos.",
    built:
      "RAG y bases vectoriales para la memoria contextual, servicios orientados a eventos para las llamadas y frontend en Next.js.",
    result: "Salida exitosa de la v1.0 al mercado internacional.",
    stack: ["Next.js", "RAG", "Vector DB", "Voice AI", "OAuth 2.0"],
  },
  {
    id: "mcp",
    title: "Sistemas internos como servidores MCP",
    client: "Banco Continental",
    need: "Otros proyectos de IA del banco necesitaban acceder a datos de sociedades, documentos e información de clientes.",
    built:
      "Desarrollé varios servidores MCP en un esfuerzo de equipo, con el trabajo repartido por sector o dominio.",
    result: "~17 sistemas internos expuestos para uso en otros proyectos de IA.",
    stack: ["MCP", "Python", "JWT + roles"],
  },
  {
    id: "crm-master",
    title: "Un solo CRM para todos los clientes",
    client: "Solvan",
    need: "Cada cliente tenía su propio código, y actualizarlos a mano tomaba semanas enteras.",
    built:
      "Unificación en una versión Master con despliegue automático vía GitHub Actions, réplicas zero-downtime y rollback inmediato.",
    result: "De semanas de trabajo manual a un solo Pull Request, para ~8 empresas con ~500 usuarios por cliente.",
    stack: ["Django", "GitHub Actions", "Zero-downtime", "Rollback"],
  },
  {
    id: "social-monitor",
    title: "Monitoreo competitivo en redes",
    client: "Grupo Continental · CLT",
    need: "Hacía falta seguir qué temas movía la competencia en redes sociales.",
    built: "Agente autónomo de análisis competitivo que usa clustering para agrupar la conversación.",
    result: "Tendencias y tópicos de la competencia identificados en tiempo real.",
    stack: ["Agentes autónomos", "Clustering"],
  },
];

const skills: SkillGroup[] = [
  {
    id: "ai",
    label: "IA, RAG y agentes",
    items: [
      "LangChain",
      "LangGraph",
      "LangFuse",
      "RAG iterativo",
      "Bases vectoriales",
      "Agentes con tools",
      "OCR y visión computacional",
      "API de OpenAI",
      "Voice AI",
      "MCP",
      "Claude Code",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Python", "Django", "DRF", "FastAPI", "C#", ".NET", "Java", "Spring Boot", "Node.js", "Celery", "N8N", "REST", "Swagger / OpenAPI"],
  },
  { id: "frontend", label: "Frontend", items: ["React", "Next.js", "Angular"] },
  {
    id: "security",
    label: "Seguridad de IA y accesos",
    items: [
      "Enmascarado PII con AWS Comprehend",
      "Guardrails",
      "Validación de salidas",
      "OAuth 2.0",
      "JWT",
      "RBAC",
    ],
  },
  {
    id: "data",
    label: "Datos y arquitectura",
    items: ["PostgreSQL", "Snowflake", "Event-Driven", "Pipelines de ingesta y limpieza"],
  },
  {
    id: "devops",
    label: "DevOps",
    items: ["GitHub Actions", "CI/CD", "Docker", "Kubernetes", "Zero-downtime", "Rollback"],
  },
  {
    id: "quality",
    label: "Calidad y evaluación",
    items: ["pytest", "Golden Dataset", "Evaluaciones de LLM", "Revisión humana", "Observabilidad"],
  },
  {
    id: "team",
    label: "Equipo",
    items: ["Liderazgo técnico", "Mentoría", "Scrum / Agile / Kanban", "JIRA", "Interlocución con CTOs"],
  },
];


const ui: Ui = {
  languageLabel: "Idioma",
  description: `${profile.role} en ${profile.location}. ${profile.pitch}`,
  months: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  present: "presente",
  yearShort: "a",
  workspaces: [
    { id: "inicio", label: "inicio", title: "fastfetch" },
    { id: "experiencia", label: "experiencia", title: "lazygit ~/carrera" },
    { id: "proyectos", label: "proyectos", title: "yazi ~/proyectos" },
    { id: "stack", label: "stack", title: "tree ~/stack" },
    { id: "contacto", label: "contacto", title: "aerc" },
  ],
  workspacesLabel: "Workspaces",
  fetch: {
    name: "Nombre",
    role: "Rol",
    host: "Host",
    uptime: "Uptime",
    mode: "Modo",
    languages: "Idiomas",
    education: "Formación",
  },
  bioTitle: "nvim perfil.md",
  openExperience: "[ver experiencia]",
  openProjects: "[ver proyectos]",
  openCv: "[abrir cv]",
  metricsTitle: "métricas",
  branchesTitle: "lazygit · ramas",
  projectsDir: "~/proyectos",
  contact: {
    title: "aerc · nuevo mensaje",
    to: "Para",
    attachment: "Adjunto",
    cvFile: "cv-derlis-meza",
    headline: "Hablemos.",
    send: "Enviar correo",
  },
  modules: { remote: "remoto: on", uptime: "uptime" },
  notFound: {
    title: "Página no encontrada",
    pathFallback: "esta-ruta",
    error: "cd: no existe ese directorio",
    body: "Esta página no existe. Elige un workspace o vuelve al inicio.",
    home: "Volver al inicio",
  },
  cv: {
    title: "CV",
    back: "← Volver",
    print: "Guardar como PDF",
    profile: "Perfil",
    experience: "Experiencia",
    skills: "Conocimiento",
    stack: "Stack",
    education: "Formación e idiomas",
    updated: "Actualizado",
  },
};

export const es: Content = { locale: "es", base: "", profile, experience, metrics, projects, skills, ui };
