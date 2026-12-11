export type Locale = "es" | "en";

export type Experience = {
  id: string;
  company: string;
  place: string;
  role: string;
  /** ISO month, e.g. "2021-05". */
  start: string;
  /** ISO month, or null while the role is ongoing. */
  end: string | null;
  context: string;
  highlights: string[];
  stack: string[];
};

export type Project = {
  id: string;
  title: string;
  client: string;
  need: string;
  built: string;
  result: string;
  stack: string[];
};

export type Metric = {
  id: string;
  value: string;
  unit: string;
  label: string;
  note: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  items: string[];
};

export type Workspace = {
  /** URL hash, e.g. "#experiencia". Workspaces are matched across languages by position. */
  id: string;
  label: string;
  title: string;
};

export type Profile = {
  fullName: string;
  shortName: string;
  surnames: string;
  givenNames: string;
  role: string;
  location: string;
  email: string;
  linkedin: string;
  linkedinLabel: string;
  remote: string;
  remoteShort: string;
  languages: { name: string; level: string }[];
  education: { degree: string; school: string; schoolShort: string; status: string };
  tenure: string;
  pitch: string;
  summary: string;
  about: string;
  updated: string;
};

/**
 * Interface copy: everything on screen that is not part of the professional profile.
 * Plain data only: the whole Content object is passed to client components.
 */
export type Ui = {
  /** Language switch: its label and the name of the other language. */
  languageLabel: string;
  /** Meta description for search results and link previews. */
  description: string;
  months: string[];
  present: string;
  yearShort: string;
  workspaces: Workspace[];
  workspacesLabel: string;
  fetch: {
    name: string;
    role: string;
    host: string;
    uptime: string;
    mode: string;
    languages: string;
    education: string;
  };
  bioTitle: string;
  openExperience: string;
  openProjects: string;
  openCv: string;
  metricsTitle: string;
  branchesTitle: string;
  projectsDir: string;
  contact: {
    title: string;
    to: string;
    attachment: string;
    cvFile: string;
    headline: string;
    send: string;
  };
  modules: { remote: string; uptime: string };
  notFound: {
    title: string;
    pathFallback: string;
    error: string;
    body: string;
    home: string;
  };
  cv: {
    title: string;
    back: string;
    print: string;
    profile: string;
    experience: string;
    skills: string;
    stack: string;
    education: string;
    updated: string;
  };
};

export type Content = {
  locale: Locale;
  /** Path prefix for this language: "" for Spanish, "/en" for English. */
  base: string;
  profile: Profile;
  experience: Experience[];
  metrics: Metric[];
  projects: Project[];
  skills: SkillGroup[];
  ui: Ui;
};
