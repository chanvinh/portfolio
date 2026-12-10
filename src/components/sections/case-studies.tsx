import { HiChevronDown } from "react-icons/hi";
import { caseStudies } from "@/data/portfolio";
import { useLocale } from "@/context/locale-context";
import { Section } from "@/components/layout/section";
import { TagList } from "@/components/ui/primitives";

export function CaseStudies() {
  const { t } = useLocale();
  const cs = t.caseStudies;

  return (
    <Section id="case-studies" eyebrow={cs.eyebrow} title={cs.title} subtitle={cs.subtitle}>
      <div className="space-y-4">
        {caseStudies.map((meta) => {
          const item = cs.items[meta.id];
          const columns = [
            { label: cs.contextLabel, body: <p>{item.context}</p> },
            { label: cs.ownershipLabel, body: <BulletList items={item.ownership} /> },
            { label: cs.impactLabel, body: <BulletList items={item.impact} /> },
          ];

          return (
            <article key={meta.id} className="rounded-xl border border-border bg-surface">
              {/* Native <details>: keyboard + screen-reader expand/collapse for free. */}
              <details className="group">
                <summary className="cursor-pointer list-none rounded-xl p-5 sm:p-7 [&::-webkit-details-marker]:hidden">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
                    <span>{item.domain}</span>
                    <span aria-hidden="true">·</span>
                    <span>{meta.period}</span>
                    {meta.award && <span className="text-accent">★ {meta.award}</span>}
                  </div>

                  <div className="mt-3 grid gap-4 lg:grid-cols-12 lg:gap-8">
                    <div className="lg:col-span-8">
                      <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm text-muted">
                        {item.role} · {cs.teamOf.replace("{n}", String(meta.team))}
                      </p>
                      <p className="mt-3 leading-relaxed">{item.summary}</p>
                    </div>
                    <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 lg:col-span-4 lg:flex-col lg:items-end">
                      <p className="font-mono text-sm text-accent lg:text-right">{item.headline}</p>
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm text-muted group-hover:text-foreground">
                        <span className="group-open:hidden">{cs.expand}</span>
                        <span className="hidden group-open:inline">{cs.collapse}</span>
                        <HiChevronDown
                          className="h-4 w-4 transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </summary>

                <div className="border-t border-border p-5 sm:p-7">
                  <div className="grid gap-8 text-sm leading-relaxed md:grid-cols-3">
                    {columns.map((col) => (
                      <div key={col.label}>
                        <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">
                          {col.label}
                        </h4>
                        {col.body}
                      </div>
                    ))}
                  </div>
                  <div className="mt-8">
                    <TagList items={meta.stack} label={cs.stackLabel} />
                  </div>
                </div>
              </details>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((text) => (
        <li key={text} className="flex gap-2.5">
          <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-muted" aria-hidden="true" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}
