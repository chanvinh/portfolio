import { useLocale } from "@/context/locale-context";
import { Section } from "@/components/layout/section";

export function Career() {
  const { t } = useLocale();
  const c = t.career;

  return (
    <Section id="experience" eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle}>
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-8">
          <h3 className="font-semibold">{c.company}</h3>
          <p className="mt-1 font-mono text-xs text-muted">{c.companyMeta}</p>

          <ol className="mt-8 border-l border-border">
            {c.items.map((item) => (
              <li key={item.period} className="relative pb-10 pl-6 last:pb-0">
                <span
                  className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] rounded-full border border-border bg-background"
                  aria-hidden="true"
                />
                <p className="font-mono text-xs text-muted">{item.period}</p>
                <p className="mt-1.5 font-medium">{item.role}</p>
                <p className="text-sm text-muted">{item.project}</p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed">{item.body}</p>
                {item.award && (
                  <p className="mt-2 font-mono text-xs text-accent">★ {item.award}</p>
                )}
              </li>
            ))}
          </ol>
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              {c.leadershipTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed">
              {c.leadership.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-border bg-surface p-5 sm:p-6">
            <h3 className="font-mono text-xs uppercase tracking-wider text-muted">
              {c.educationTitle}
            </h3>
            <p className="mt-4 text-sm font-medium">{c.education[0]}</p>
            <p className="text-sm text-muted">{c.education[1]}</p>
          </div>
        </aside>
      </div>
    </Section>
  );
}
