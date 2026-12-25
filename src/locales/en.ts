import type { LocaleData } from "./types";

export const en: LocaleData = {
  meta: {
    description:
      "Ung Chan Vinh — Full-Stack Software Engineer (Frontend-focused): React, Next.js, TypeScript. Enterprise case studies, projects and experience.",
  },
  nav: {
    links: [
      { id: "case-studies", label: "Case Studies" },
      { id: "experience", label: "Experience" },
      { id: "stack", label: "Architecture & Stack" },
      { id: "contact", label: "Contact" },
    ],
    downloadCv: "Download CV",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skipToContent: "Skip to content",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
    language: "Language",
  },
  hero: {
    eyebrow: "Ung Chan Vinh · Full-Stack Software Engineer",
    title: "Frontend architecture and full-stack delivery for enterprise web.",
    lead:
      "4+ years delivering enterprise web applications for banking, healthcare, education and finance clients, including Japanese clients. Strong frontend expertise in React, Next.js and TypeScript, with backend experience in ASP.NET Core, Java Spring Boot and PHP Laravel REST APIs. I work directly with clients from requirements to UAT, act as sub-leader and mentor junior developers. Three-time Project of the Year winner at ISB Vietnam.",
    availability: "Open to Middle+ / Senior Full-Stack & Frontend roles",
    primaryCta: "Explore Case Studies",
    secondaryCta: "Get in Touch",
    metrics: [
      { value: "4+", label: "Years of experience" },
      { value: "3×", label: "Project of the Year, ISB Vietnam" },
      { value: "5", label: "Enterprise systems delivered" },
      { value: "Client-facing", label: "Sub-leader & mentor" },
    ],
  },
  caseStudies: {
    eyebrow: "01 — Case Studies",
    title: "Featured engineering work",
    subtitle:
      "Enterprise projects delivered at ISB Vietnam. Client names and confidential details are omitted.",
    teamOf: "Team of {n}",
    contextLabel: "Context & Scale",
    ownershipLabel: "Ownership & Architecture",
    impactLabel: "Key Decisions & Impact",
    stackLabel: "Stack",
    expand: "Read case study",
    collapse: "Close case study",
    items: {
      fis: {
        title: "Financial Information System",
        domain: "Finance · Document compliance",
        role: "Full-Stack Developer",
        summary:
          "End-to-end PDF generation, rendering and digital signature workflow with approval status and signature audit history.",
        headline: "−20% feature delivery time",
        context:
          "A financial document platform where documents are generated, versioned, approved and digitally signed under stakeholders' compliance and document-workflow rules. Team of 7.",
        ownership: [
          "Owned the PDF generation, rendering and digital signature modules end-to-end: Vue.js/Quasar frontend and ASP.NET Core services.",
          "Built ASP.NET Core APIs and SQL Server queries for document metadata, versioning, approval status and signature audit history.",
          "Structured frontend state with Pinia and built reusable Quasar components for document lists, previews and approval screens.",
        ],
        impact: [
          "Adopted GitHub Copilot for service code and test-case generation, cutting feature delivery time by 20%.",
          "Turned compliance and document-workflow rules into technical design.",
          "Diagnosed and hot-fixed defects during client UAT.",
          "Covered document-state and signing logic with Vitest unit tests.",
        ],
      },
      pubcare: {
        title: "Pubcare — Clinic Queue Management SaaS",
        domain: "Healthcare · SaaS",
        role: "Full-Stack Developer",
        summary:
          "Patient queuing, online appointment booking and automated notifications, with real-time queue screens for reception and doctors.",
        headline: "Led requirements → UAT with the client",
        context:
          "A clinic queue management SaaS used by reception staff and doctors. Team of 5, working directly with the client on requirements.",
        ownership: [
          "Built patient queuing, online appointment booking and automated notifications with Next.js and Laravel.",
          "Designed MySQL tables for patients, appointments, queue tickets and staff roles; implemented Laravel migrations, Eloquent models and request validation.",
          "Built real-time queue status screens and multi-step booking forms with React Hook Form.",
        ],
        impact: [
          "Implemented RBAC and strict validation for medical-staff APIs.",
          "Led client requirement discussions and resolved critical UAT blockers before release.",
          "Set up a Docker-based local environment so every developer runs the same stack.",
          "Refactored frontend state management; wrote Jest tests for booking and queue components.",
        ],
      },
      admission: {
        title: "University Admission & Registration System",
        domain: "Education · Public-facing",
        role: "Frontend Developer",
        summary:
          "Responsive, SEO-friendly multi-step admission and registration flows with persistent state and multi-language support.",
        headline: "+15% team development efficiency",
        context:
          "A public admission portal: application submission, document upload, status tracking and result lookup, in multiple languages. Team of 10.",
        ownership: [
          "Created a reusable validated form component library (React Hook Form + Yup) for the team.",
          "Built multi-step admission and registration flows with persistent state.",
          "Applied Next.js SSR/SSG, code splitting and lazy-loaded routes; implemented i18n.",
          "Integrated REST APIs for submission, document upload, status tracking and result lookup.",
        ],
        impact: [
          "The shared form library raised team development efficiency by 15% and reduced form submission errors.",
          "Maintained unit test coverage with Jest and consistent frontend coding standards.",
          "Project of the Year, ISB Vietnam (01/2026).",
        ],
      },
      banking: {
        title: "Banking Transaction System",
        domain: "Banking · Core transactions",
        role: "Frontend Developer",
        summary:
          "Core deposit and loan processing modules with secure asynchronous transaction flows and data-heavy approval screens.",
        headline: "2× Project of the Year",
        context:
          "Core banking web modules for deposit and loan processing, built by a team of 15.",
        ownership: [
          "Developed core banking modules (deposit and loan processing) with Next.js and TypeScript.",
          "Handled secure asynchronous transaction flows and API side effects with Redux Saga.",
          "Built data-heavy screens (transaction lists, filters, pagination, approval flows) with permission-based UI rendering.",
        ],
        impact: [
          "Contributed reusable components to the internal design system used across teams.",
          "Wrote Jest and React Testing Library tests for transaction forms and validation rules.",
          "Reviewed code and mentored junior developers on frontend best practices.",
          "Project of the Year, ISB Vietnam (01/2023 and 01/2024).",
        ],
      },
    },
  },
  projects: {
    eyebrow: "02 — Personal & R&D",
    title: "Selected personal projects",
    subtitle: "Built solo, end-to-end, with source code on GitHub.",
    source: "Source on GitHub",
    items: {
      "tutor-app": {
        title: "Tutor Marketplace Platform",
        summary:
          "A tutor-hiring platform with student, tutor and admin roles: booking requests, lessons, materials, assignments, submissions and notifications.",
        points: [
          { label: "Schema", text: "17-model Prisma schema on PostgreSQL." },
          { label: "Security", text: "NextAuth login, email verification, role-protected routes and Zod-validated API inputs." },
          { label: "AI", text: "LLM API for grading suggestions and lesson-plan drafts from uploaded PDFs, with rate limiting." },
        ],
      },
      "document-template-library": {
        title: "Document Template Library",
        summary:
          "Pick Word templates (contracts, reports), edit them in a rich-text editor and export back to .docx.",
        points: [
          { label: "API", text: "Express API converting DOCX→HTML (mammoth) and HTML→DOCX." },
          { label: "Security", text: "Per-user file storage protected against path traversal." },
          { label: "Testing", text: "Unit-tested with the Node.js test runner." },
        ],
      },
    },
  },
  career: {
    eyebrow: "03 — Experience",
    title: "Career timeline & leadership",
    subtitle:
      "Five enterprise projects at one company, growing from frontend developer to client-facing full-stack engineer.",
    company: "ISB Vietnam (IVC) — Full-Stack Software Engineer",
    companyMeta: "Software outsourcing · Ho Chi Minh City · 05/2022 – Present",
    items: [
      {
        period: "04/2026 – Present",
        role: "Full-Stack Developer · client-facing",
        project: "Pubcare · Financial Information System",
        body: "Own modules end-to-end across Next.js/Laravel and Vue.js/ASP.NET Core; lead client requirement discussions and resolve UAT defects.",
      },
      {
        period: "05/2025 – 04/2026",
        role: "Frontend Developer",
        project: "University Admission & Registration System",
        body: "Built the team's reusable validated form library, raising team development efficiency by 15%.",
        award: "Project of the Year 01/2026",
      },
      {
        period: "05/2024 – 05/2025",
        role: "Full-Stack Developer",
        project: "Hospitality Management System · Team of 20",
        body: "Spring Boot REST APIs for reservation queuing, table booking and billing; JWT and role-based authorization; PostgreSQL schema design and optimization; responsive UIs and reusable forms with Next.js and React Hook Form; agreed API contracts via Postman; authored Detailed Design and Unit Test documents.",
      },
      {
        period: "05/2022 – 05/2024",
        role: "Frontend Developer",
        project: "Banking Transaction System",
        body: "Core deposit and loan modules; contributed to the internal design system; reviewed code and mentored junior developers.",
        award: "Project of the Year 01/2023 & 01/2024",
      },
    ],
    leadershipTitle: "Leadership & client work",
    leadership: [
      "Sub-leader and client-facing developer at ISB Vietnam.",
      "Work directly with clients from requirements to UAT, including Japanese clients.",
      "Read, clarify and confirm specs and business requirements in English (B1, Axcela 02/2025).",
      "Review code and mentor junior developers on frontend best practices.",
    ],
    educationTitle: "Education",
    education: ["HUTECH University of Technology", "Bachelor of Information Technology · 2018 – 04/2022"],
  },
  stack: {
    eyebrow: "04 — Architecture & Stack",
    title: "Technical stack, grouped by domain",
    subtitle: "Tools I have shipped to production with, as listed in my CV.",
    groups: {
      frontend: { title: "Frontend Architecture", note: "SPA and SSR apps, state management, validated forms, i18n." },
      backend: { title: "Backend & APIs", note: "REST APIs across .NET, Java and PHP; API contracts agreed via Postman." },
      data: { title: "Data & Security", note: "Relational schema design, query optimization, auth and role-based access." },
      quality: { title: "Testing & DevOps / AI Workflow", note: "Unit testing, design documentation, containerized dev environments, AI-assisted coding." },
    },
    familiarLabel: "Also familiar with",
    learningLabel: "Currently learning",
  },
  contact: {
    eyebrow: "05 — Contact",
    title: "Let's talk about your next Middle+ / Senior role.",
    body: "I'm open to Full-Stack or Frontend Engineer positions. Email is the fastest way to reach me.",
    copy: "Copy email",
    copied: "Email copied to clipboard",
    copyFailed: "Couldn't copy — please select the address manually",
    emailLabel: "Email",
    phoneLabel: "Phone",
    locationLabel: "Location",
    location: "Ho Chi Minh City, Vietnam",
  },
  footer: { note: "Built with React, TypeScript & Tailwind CSS." },
};
