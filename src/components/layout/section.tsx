import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/primitives";

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export function Section({ id, eyebrow, title, subtitle, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="scroll-mt-16 border-t border-border"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-24">
        <header className="mb-10 max-w-2xl lg:mb-12">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2
            id={`${id}-title`}
            className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {title}
          </h2>
          {subtitle && <p className="mt-3 text-muted">{subtitle}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
