// Language-neutral facts from the CV. Translated text lives in src/locales.

export interface CaseStudyMeta {
  id: string;
  period: string;
  team: number;
  award?: string;
  stack: string[];
}

export const caseStudies: CaseStudyMeta[] = [
  {
    id: "fis",
    period: "06/2026 – Present",
    team: 7,
    stack: ["Vue.js", "Quasar", "Pinia", "SCSS", "Vitest", "C#", "ASP.NET Core", "SQL Server"],
  },
  {
    id: "pubcare",
    period: "04/2026 – Present",
    team: 5,
    stack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "React Hook Form", "Jest", "PHP Laravel", "MySQL", "Docker"],
  },
  {
    id: "admission",
    period: "05/2025 – 04/2026",
    team: 10,
    award: "Project of the Year",
    stack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "React Hook Form", "Yup", "i18n", "Jest"],
  },
  {
    id: "banking",
    period: "05/2022 – 05/2024",
    team: 15,
    award: "Project of the Year 2023 & 2024",
    stack: ["Next.js", "React", "TypeScript", "Redux Toolkit", "Redux Saga", "Jest", "React Testing Library"],
  },
];

export interface ProjectMeta {
  id: string;
  href: string;
  stack: string[];
}

export const projects: ProjectMeta[] = [
  {
    id: "tutor-app",
    href: "https://github.com/chanvinh/tutor-app",
    stack: ["Next.js 16", "React 19", "TypeScript", "NextAuth", "Prisma", "PostgreSQL", "Zod", "Tailwind CSS", "LLM API"],
  },
  {
    id: "document-template-library",
    href: "https://github.com/chanvinh/document-template-library",
    stack: ["Next.js 15", "React 19", "TypeScript", "Tiptap", "shadcn/ui", "Tailwind CSS", "Node.js", "Express 5", "MongoDB (Mongoose)"],
  },
];

export const stackGroups: { id: string; items: string[] }[] = [
  {
    id: "frontend",
    items: ["TypeScript", "JavaScript", "HTML5", "CSS3", "React", "Next.js (SSR/SSG, code splitting)", "Vue.js", "Quasar", "Redux Toolkit", "Redux Saga", "Pinia", "React Hook Form", "Formik", "Zod", "Yup", "Tailwind CSS", "Bootstrap", "SCSS", "i18n"],
  },
  {
    id: "backend",
    items: ["C# / ASP.NET Core", "Java / Spring Boot", "PHP / Laravel", "Node.js (Express)", "RESTful API", "Postman"],
  },
  {
    id: "data",
    items: ["SQL Server", "PostgreSQL", "MySQL", "Prisma", "Schema design", "Query optimization", "JWT", "RBAC", "NextAuth"],
  },
  {
    id: "quality",
    items: ["Jest", "Vitest", "React Testing Library", "Code review", "Docker", "Git", "GitLab", "Figma", "Detailed Design & UT docs", "GitHub Copilot", "Cursor AI"],
  },
];

export const familiarWith = "Angular, React Native, MongoDB, Zustand, React Query, Material UI, Storybook, Web Accessibility";
export const learning = "Microservices architecture, CI/CD with GitHub Actions, AWS";
