export interface ExperienceEntry {
  id: string;
  techStack: string;
  href?: string;
  productivityToolsEn?: string;
  productivityToolsVi?: string;
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "fis",
    techStack:
      "Vue.js, Quasar, Pinia, SCSS, Vitest, C#, ASP.NET Core, SQL Server",
  },
  {
    id: "pubcare",
    techStack:
      "Next.js, React, TypeScript, Redux Toolkit, React Hook Form, Jest, PHP Laravel, MySQL, Docker",
  },
  {
    id: "ucaro",
    techStack:
      "Next.js, React, TypeScript, Redux Toolkit, React Hook Form, Yup, i18n, Jest",
  },
  {
    id: "nehop",
    techStack:
      "Next.js, React, TypeScript, Redux Toolkit, Java Spring Boot, PostgreSQL, Jest",
  },
  {
    id: "core-banking",
    techStack:
      "Next.js, React, TypeScript, Redux Toolkit, Redux Saga, Jest",
  },
];

export const projectEntries: ExperienceEntry[] = [
  {
    id: "tutor-app",
    href: "https://github.com/chanvinh/tutor-app",
    techStack:
      "Next.js 16, React 19, TypeScript, NextAuth, Prisma, PostgreSQL, Zod, Tailwind CSS, LLM API",
  },
  {
    id: "document-template-library",
    href: "https://github.com/chanvinh/document-template-library",
    techStack:
      "Next.js 15, React 19, TypeScript, Tiptap, shadcn/ui, Tailwind CSS, Node.js, Express 5, MongoDB (Mongoose)",
  },
];
