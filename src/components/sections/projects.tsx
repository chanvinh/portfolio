import { FaGithub } from "react-icons/fa";
import { projects } from "@/data/portfolio";
import { useLocale } from "@/context/locale-context";
import { Section } from "@/components/layout/section";
import { TagList } from "@/components/ui/primitives";

export function Projects() {
  const { t } = useLocale();
  const p = t.projects;

  return (
    <Section id="projects" eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle}>
      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((meta) => {
          const item = p.items[meta.id];
          return (
            <article
              key={meta.id}
              className="flex flex-col rounded-xl border border-border bg-surface p-5 sm:p-7"
            >
              <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.summary}</p>

              <dl className="mt-6 space-y-3 text-sm">
                {item.points.map((point) => (
                  <div key={point.label} className="grid gap-1 sm:grid-cols-[5.5rem_1fr] sm:gap-3">
                    <dt className="font-mono text-xs uppercase leading-5 tracking-wider text-accent">
                      {point.label}
                    </dt>
                    <dd className="leading-relaxed">{point.text}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6">
                <TagList items={meta.stack} />
              </div>

              <a
                href={meta.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center gap-2 self-start rounded-md pt-6 font-mono text-xs text-muted transition-colors hover:text-foreground"
              >
                <FaGithub className="h-4 w-4" aria-hidden="true" />
                {p.source}
                <span className="sr-only">: {item.title}</span>
              </a>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
