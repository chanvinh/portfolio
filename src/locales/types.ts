export type Locale = "en" | "vi";

export interface CaseStudyText {
  title: string;
  domain: string;
  role: string;
  summary: string;
  headline: string;
  context: string;
  ownership: string[];
  impact: string[];
}

export interface ProjectText {
  title: string;
  summary: string;
  points: { label: string; text: string }[];
}

export interface TimelineItem {
  period: string;
  role: string;
  project: string;
  body: string;
  award?: string;
}

export interface LocaleData {
  meta: { description: string };
  nav: {
    links: { id: string; label: string }[];
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
    skipToContent: string;
    switchToLight: string;
    switchToDark: string;
    language: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    availability: string;
    primaryCta: string;
    secondaryCta: string;
    metrics: { value: string; label: string }[];
  };
  caseStudies: {
    eyebrow: string;
    title: string;
    subtitle: string;
    teamOf: string;
    contextLabel: string;
    ownershipLabel: string;
    impactLabel: string;
    stackLabel: string;
    expand: string;
    collapse: string;
    items: Record<string, CaseStudyText>;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    source: string;
    items: Record<string, ProjectText>;
  };
  career: {
    eyebrow: string;
    title: string;
    subtitle: string;
    company: string;
    companyMeta: string;
    items: TimelineItem[];
    leadershipTitle: string;
    leadership: string[];
    educationTitle: string;
    education: string[];
  };
  stack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: Record<string, { title: string; note: string }>;
    familiarLabel: string;
    learningLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    copy: string;
    copied: string;
    copyFailed: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    location: string;
  };
  footer: { note: string };
}
