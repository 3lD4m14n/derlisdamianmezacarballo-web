/**
 * English copy for the site and the CV. It mirrors content/es.ts: change both together.
 *
 * The honesty rules at the top of content/es.ts apply here too:
 * - MCP: team effort. "Built several MCP servers as part of a team effort", never "led".
 * - Education: "(in progress)" only, no semester or year.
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
  remote: "Remote, with experience on LATAM and Silicon Valley teams",
  remoteShort: "Remote · LATAM and US",
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Advanced (C1)" },
  ],
  education: {
    degree: "Bachelor's degree in Computer Science",
    school: "National University of Asunción (UNA)",
    schoolShort: "UNA",
    status: "in progress",
  },
  tenure: "5+ years with Python/Django · the last 2 on production LLM systems",
  pitch: "I turn complex processes into automated, scalable systems.",
  summary:
    "From robust Python backends and React and Next.js interfaces to autonomous agents, RAG pipelines with iterative memory, and intelligent document processing with OCR and computer vision.",
  about:
    "I have delivered value both at high-growth Silicon Valley startups and at large media and banking corporations. I apply AI safety practices in regulated environments and manage development teams under Agile/Scrum.",
  updated: "December 2026",
};

const experience: Experience[] = [
  {
    id: "clt-banco",
    company: "Banco Continental",
    place: "Paraguay",
    role: "Senior Full Stack AI Developer",
    start: "2026-02",
    end: null,
    context: "Hired by CLT for Banco Continental's AI and document digitization projects, based at the bank's headquarters.",
    highlights: [
      "Designed the centralized OCR and AI system that reads, classifies and stores promissory notes, statements, ID cards and contracts: ~3,000 documents per week.",
      "Adaptive pipelines: deterministic models for official documents (>90% overall accuracy, approaching 100% on ID cards) and more autonomous models to restore historical or damaged text.",
      "Full stack applications with React and Python on an event-driven architecture for asynchronous, high-volume banking workflows.",
      "Built several MCP servers as part of a team effort that exposed ~17 internal systems to other AI projects at the bank.",
      "Strict AI safety: sensitive-data masking with AWS Comprehend, guardrails and output validation.",
      "A Golden Dataset per iteration, evaluations and observability with LangFuse, and human review before every release.",
    ],
    stack: ["Python", "React", "C#", ".NET", "Java", "Spring Boot", "Event-Driven", "MCP", "AWS Comprehend", "LangFuse", "JWT + roles", "Docker", "Kubernetes", "CI/CD", "Claude Code"],
  },
  {
    id: "autograph",
    company: "Autograph",
    place: "Silicon Valley · Remote",
    role: "Senior Full Stack Engineer (AI Product)",
    start: "2025-07",
    end: "2025-12",
    context: "Startup creating interactive biographies through AI voice agents.",
    highlights: [
      "Worked across the stack, from backend to interface, through the v1.0 launch to the international market.",
      "Next.js and React frontend with event-driven services to process calls in real time.",
      "RAG and vector databases so the agent recalls context from previous calls and updates each biography iteratively.",
      "Automated ingestion: processing, filtering and summarizing voice and text to generate biography chapters.",
      "Google sign-in (OAuth 2.0), JWT and a roles and permissions system.",
      "Balanced masking: guardrails and validation that keep the names, places and stories each biography needs.",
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
      "Main owner of AI products at the group's Software Factory, acting as the team's de facto technical lead.",
    highlights: [
      "Coordinated developers to deliver automation and AI solutions to the group's companies.",
      "Research Agent for Radio Ñandutí: from 2–4 hours of research down to 25–30 minutes, human review included.",
      "Competitive analysis agent using clustering to spot social media trends and topics in real time.",
      "Corporate CRM with RAG and Meta API integration to route conversations to each department.",
    ],
    stack: ["Autonomous agents", "C#", ".NET", "Java", "Spring Boot", "RAG", "Clustering", "Meta API", "Guardrails", "Docker", "Kubernetes", "CI/CD", "Claude Code"],
  },
  {
    id: "solvan",
    company: "Solvan",
    place: "Software Factory",
    role: "Backend Developer / Lead CRM Backend Developer",
    start: "2021-05",
    end: "2024-11",
    context: "Software Factory with its own CRM: ~8 affiliated companies and ~500 users per client.",
    highlights: [
      "Promoted to lead developer of the CRM backend, working directly with the CTO.",
      "Unified fragmented codebases into a single Master version: from weeks of manual updates per client to a single Pull Request.",
      "Automated deployment with GitHub Actions, zero-downtime replicas and instant rollback.",
      "Modules in Django, FastAPI and Celery, React and Angular frontends, PostgreSQL and Snowflake for analytics.",
      "Early integration of the OpenAI Assistants API to automate support and routing in the CRM.",
    ],
    stack: ["Django", "FastAPI", "Celery", "PostgreSQL", "Snowflake", "GitHub Actions", "Docker", "Kubernetes", "CI/CD"],
  },
];

const metrics: Metric[] = [
  {
    id: "docs",
    value: "~3,000",
    unit: "docs/week",
    label: "OCR + AI at Banco Continental",
    note: ">90% overall accuracy, approaching 100% on ID cards",
  },
  {
    id: "research",
    value: "25–30",
    unit: "min",
    label: "Research Agent, Radio Ñandutí",
    note: "Previously 2–4 hours. Human review included",
  },
  {
    id: "mcp",
    value: "~17",
    unit: "systems",
    label: "MCP servers at Banco Continental",
    note: "Team effort: I contributed to several of them",
  },
  {
    id: "crm",
    value: "1",
    unit: "Pull Request",
    label: "Solvan CRM deployment",
    note: "Previously weeks of manual work. ~8 companies, ~500 users per client",
  },
];

const projects: Project[] = [
  {
    id: "ocr-ai",
    title: "OCR + AI for banking documents",
    client: "Banco Continental",
    need: "Promissory notes, statements, ID cards and contracts had to be read, classified and stored in the corporate databases.",
    built:
      "A centralized system with adaptive pipelines: deterministic models for official documents and lighter, more autonomous models to restore old or damaged text.",
    result: "~3,000 documents per week and >90% overall accuracy, approaching 100% on ID cards.",
    stack: ["Python", "React", "OCR", "Event-Driven", "AWS Comprehend"],
  },
  {
    id: "research-agent",
    title: "Newsroom Research Agent",
    client: "Radio Ñandutí · CLT",
    need: "Preparing an interview took 2 to 4 hours of research.",
    built:
      "An autonomous agent that researches, cross-checks open sources and drafts interview scripts in the required tone.",
    result: "From 2–4 hours to 25–30 minutes in total, human review included.",
    stack: ["Autonomous agents", "Tools", "Open sources"],
  },
  {
    id: "autograph",
    title: "Biographies with voice agents",
    client: "Autograph · Silicon Valley",
    need: "The agent had to remember previous calls and turn conversations into biography chapters.",
    built:
      "RAG and vector databases for contextual memory, event-driven services for the calls and a Next.js frontend.",
    result: "Successful v1.0 launch to the international market.",
    stack: ["Next.js", "RAG", "Vector DB", "Voice AI", "OAuth 2.0"],
  },
  {
    id: "mcp",
    title: "Internal systems as MCP servers",
    client: "Banco Continental",
    need: "Other AI projects at the bank needed access to company data, documents and customer information.",
    built: "Built several MCP servers as part of a team effort, with the work split by business area or domain.",
    result: "~17 internal systems exposed for use in other AI projects.",
    stack: ["MCP", "Python", "JWT + roles"],
  },
  {
    id: "crm-master",
    title: "One CRM for every client",
    client: "Solvan",
    need: "Each client had its own codebase, and updating them by hand took entire weeks.",
    built:
      "Unified into a Master version with automated deployment through GitHub Actions, zero-downtime replicas and instant rollback.",
    result: "From weeks of manual work to a single Pull Request, for ~8 companies with ~500 users per client.",
    stack: ["Django", "GitHub Actions", "Zero-downtime", "Rollback"],
  },
  {
    id: "social-monitor",
    title: "Competitive social media monitoring",
    client: "Grupo Continental · CLT",
    need: "The team needed to track which topics competitors were driving on social media.",
    built: "An autonomous competitive analysis agent that uses clustering to group the conversation.",
    result: "Competitor trends and topics identified in real time.",
    stack: ["Autonomous agents", "Clustering"],
  },
];

const skills: SkillGroup[] = [
  {
    id: "ai",
    label: "AI, RAG and agents",
    items: [
      "LangChain",
      "LangGraph",
      "LangFuse",
      "Iterative RAG",
      "Vector databases",
      "Tool-using agents",
      "OCR and computer vision",
      "OpenAI API",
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
    label: "AI safety and access",
    items: ["PII masking with AWS Comprehend", "Guardrails", "Output validation", "OAuth 2.0", "JWT", "RBAC"],
  },
  {
    id: "data",
    label: "Data and architecture",
    items: ["PostgreSQL", "Snowflake", "Event-Driven", "Ingestion and cleaning pipelines"],
  },
  {
    id: "devops",
    label: "DevOps",
    items: ["GitHub Actions", "CI/CD", "Docker", "Kubernetes", "Zero-downtime", "Rollback"],
  },
  {
    id: "quality",
    label: "Quality and evaluation",
    items: ["pytest", "Golden Dataset", "LLM evaluations", "Human review", "Observability"],
  },
  {
    id: "team",
    label: "Team",
    items: ["Technical leadership", "Mentoring", "Scrum / Agile / Kanban", "JIRA", "Working directly with CTOs"],
  },
];

const ui: Ui = {
  languageLabel: "Language",
  description: `${profile.role} in ${profile.location}. ${profile.pitch}`,
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  present: "present",
  yearShort: "y",
  workspaces: [
    { id: "home", label: "home", title: "fastfetch" },
    { id: "experience", label: "experience", title: "lazygit ~/career" },
    { id: "projects", label: "projects", title: "yazi ~/projects" },
    { id: "stack", label: "stack", title: "tree ~/stack" },
    { id: "contact", label: "contact", title: "aerc" },
  ],
  workspacesLabel: "Workspaces",
  fetch: {
    name: "Name",
    role: "Role",
    host: "Host",
    uptime: "Uptime",
    mode: "Mode",
    languages: "Languages",
    education: "Education",
  },
  bioTitle: "nvim profile.md",
  openExperience: "[see experience]",
  openProjects: "[see projects]",
  openCv: "[open cv]",
  metricsTitle: "metrics",
  branchesTitle: "lazygit · branches",
  projectsDir: "~/projects",
  contact: {
    title: "aerc · new message",
    to: "To",
    attachment: "Attachment",
    cvFile: "cv-derlis-meza",
    headline: "Let's talk.",
    send: "Send email",
  },
  modules: { remote: "remote: on", uptime: "uptime" },
  notFound: {
    title: "Page not found",
    pathFallback: "this-path",
    error: "cd: no such file or directory",
    body: "This page does not exist. Pick a workspace or go back home.",
    home: "Back to home",
  },
  cv: {
    title: "CV",
    back: "← Back",
    print: "Save as PDF",
    profile: "Profile",
    experience: "Experience",
    skills: "Skills",
    stack: "Stack",
    education: "Education and languages",
    updated: "Updated",
  },
};

export const en: Content = { locale: "en", base: "/en", profile, experience, metrics, projects, skills, ui };
