import type { LocaleData } from "./types";

export const en: LocaleData = {
  meta: {
    description:
      "Personal portfolio showcasing projects, skills, and experience.",
  },
  nav: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Experiences", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact Now", href: "#contact" },
  ],
  header: {
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  profile: {
    role: "Full-Stack Software Engineer",
    location: "Ho Chi Minh City, Vietnam",
    hero: {
      greeting: {
        before: "Hi! I'm Chan Vinh, A ",
        highlight: "Full-Stack Software Engineer",
        after: " Based in Vietnam",
      },
      subtitle: {
        line1: "A problem solver and enjoy",
        line2: {
          before: "building better ",
          highlight: "web experiences.",
        },
      },
      resumeButton: "My Resume",
    },
    about: {
      sectionLabel: "About me & Skills",
      introTitle: "Hi! I'm {name}, A {role}",
      intro:
        "Full-Stack Software Engineer with 4+ years delivering enterprise web applications for banking, healthcare, education and finance clients, including Japanese clients. Strong in React/Next.js + TypeScript on the frontend and ASP.NET Core, Java Spring Boot and PHP Laravel REST APIs. I work directly with clients from requirements to UAT, act as sub-leader, and mentor junior developers. Three-time Project of the Year winner at ISB Vietnam.",
      expertiseTitle: "Client communication & continuous learning",
      expertise:
        "I read, clarify and confirm specs and business requirements with clients in English, and have experience working with Japanese clients. Currently learning Microservices architecture, CI/CD with GitHub Actions, and AWS.",
      techStackTitle: "My tech stack",
    },
  },
  experience: {
    title: "Experiences",
    subtitle: "5 enterprise projects at ISB Vietnam (IVC) across banking, hospitality, education, healthcare and finance, as sub-leader and client-facing developer.",
    techStackLabel: "Tech stack:",
    productivityLabel: "Productivity Tools:",
    items: {
      fis: {
        role: "Financial Information System · Full-Stack Developer · Team of 7 · 06/2026 - Present",
        highlights: [
          "Owned the PDF generation, rendering and digital signature modules end-to-end (Vue.js/Quasar frontend, ASP.NET Core services).",
          "Built ASP.NET Core APIs and SQL Server queries for document metadata, versioning, approval status and signature audit history.",
          "Structured frontend state with Pinia and built reusable Quasar components for document lists, previews and approval screens.",
          "Turned stakeholders' compliance and document-workflow rules into technical design; diagnosed and hot-fixed defects during client UAT.",
          "Wrote Vitest unit tests for document-state and signing logic; adopted GitHub Copilot for service code and test-case generation, cutting feature delivery time by 20%.",
        ],
      },
      pubcare: {
        role: "Pubcare — Clinic Queue Management SaaS · Full-Stack Developer · Team of 5 · 04/2026 - Present",
        highlights: [
          "Built patient queuing, online appointment booking and automated notifications with Next.js and Laravel.",
          "Implemented RBAC and strict validation for medical-staff APIs; refactored frontend state management.",
          "Designed MySQL tables for patients, appointments, queue tickets and staff roles; implemented Laravel migrations, Eloquent models and request validation.",
          "Built real-time queue status screens for reception and doctors, and multi-step booking forms with React Hook Form.",
          "Set up a Docker-based local environment so every developer runs the same stack; wrote Jest tests for booking and queue components.",
          "Led client requirement discussions and resolved critical UAT blockers before release.",
        ],
      },
      ucaro: {
        role: "University Admission & Registration System · Frontend Developer · Team of 10 · 05/2025 - 04/2026 · ★ Project of the Year",
        highlights: [
          "Built responsive, SEO-friendly multi-step admission and registration flows with persistent state.",
          "Created a reusable validated form component library (React Hook Form + Yup), raising team development efficiency by 15% and reducing form submission errors.",
          "Integrated REST APIs for application submission, document upload, application status tracking and result lookup.",
          "Implemented multi-language support (i18n) and applied Next.js SSR/SSG, code splitting and lazy-loaded routes.",
          "Maintained unit test coverage with Jest and consistent frontend coding standards.",
        ],
      },
      nehop: {
        role: "Hospitality Management System · Full-Stack Developer · Team of 20 · 05/2024 - 05/2025",
        highlights: [
          "Authored Detailed Design (DD) and Unit Test (UT) documents for end-to-end features.",
          "Developed Spring Boot REST APIs for reservation queuing, table booking and billing.",
          "Implemented JWT authentication and role-based authorization for staff, managers and admins in Spring Boot.",
          "Designed and optimized PostgreSQL schemas and queries for data consistency and performance.",
          "Built responsive UIs and reusable form components with Next.js and React Hook Form.",
          "Agreed API contracts with the frontend team using Postman collections.",
        ],
      },
      "core-banking": {
        role: "Banking Transaction System · Frontend Developer · Team of 15 · 05/2022 - 05/2024 · ★ Project of the Year 2023 & 2024",
        highlights: [
          "Developed core banking modules (deposit and loan processing) with Next.js and TypeScript.",
          "Handled secure asynchronous transaction flows and API side effects with Redux Saga.",
          "Built data-heavy screens (transaction lists, filters, pagination, approval flows) and permission-based UI rendering.",
          "Contributed reusable components to the internal design system used across teams.",
          "Wrote Jest and React Testing Library tests for transaction forms and validation rules.",
          "Reviewed code and mentored junior developers on frontend best practices.",
        ],
      },
    },
  },
  projects: {
    title: "Personal Projects",
    subtitle: "Side projects I built solo, end-to-end.",
    techStackLabel: "Tech stack:",
    items: {
      "document-template-library": {
        role: "Document Template Library · Full-Stack Developer",
        highlights: [
          "Built a web app to pick Word templates (contracts, reports), edit them in a rich-text editor and export back to .docx.",
          "Wrote an Express API that converts DOCX→HTML (mammoth) and HTML→DOCX, with per-user file storage protected against path traversal; unit-tested with the Node.js test runner.",
        ],
      },
      "tutor-app": {
        role: "Tutor Marketplace Platform · Full-Stack Developer",
        highlights: [
          "Built a tutor-hiring platform with student, tutor and admin roles: booking requests, lessons, materials, assignments, submissions and notifications on a 17-model Prisma schema.",
          "Implemented NextAuth login, email verification, role-protected routes and Zod-validated API inputs.",
          "Integrated an LLM API for AI grading suggestions and lesson-plan drafts from uploaded PDFs, with rate limiting.",
        ],
      },
    },
  },
  contact: {
    title: "Contact",
    subtitle:
      "Have a project in mind or want to connect? I'd love to hear from you.",
    info: {
      email: "Email",
      phone: "Phone",
      location: "Location",
    },
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@example.com",
      messagePlaceholder: "Tell me about your project...",
      submit: "Send Message",
      submitted: "Message Sent!",
    },
  },
  footer: {
    copyright: "Portfolio. Built with React & Tailwind CSS.",
  },
};
