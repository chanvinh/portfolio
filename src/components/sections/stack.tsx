import { familiarWith, learning, stackGroups } from "@/data/portfolio";
import { useLocale } from "@/context/locale-context";
import { Section } from "@/components/layout/section";
import { TagList } from "@/components/ui/primitives";

export function Stack() {
  const { t } = useLocale();
  const s = t.stack;

  return (
    <Section id="stack" eyebrow={s.eyebrow} title={s.title} subtitle={s.subtitle}>
      <div className="grid gap-4 md:grid-cols-2">
        {stackGroups.map((group) => {
          const text = s.groups[group.id];
          return (
            <div key={group.id} className="rounded-xl border border-border bg-surface p-5 sm:p-6">
              <h3 className="font-semibold">{text.title}</h3>
              <p className="mt-1 text-sm text-muted">{text.note}</p>
              <div className="mt-5">
                <TagList items={group.items} label={text.title} />
              </div>
            </div>
          );
        })}
      </div>

      <dl className="mt-8 space-y-2 text-sm">
        <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
          <dt className="shrink-0 font-mono text-xs uppercase leading-5 tracking-wider text-muted sm:w-48">
            {s.familiarLabel}
          </dt>
          <dd className="text-muted">{familiarWith}</dd>
        </div>
        <div className="flex flex-col gap-1 sm:flex-row sm:gap-3">
          <dt className="shrink-0 font-mono text-xs uppercase leading-5 tracking-wider text-muted sm:w-48">
            {s.learningLabel}
          </dt>
          <dd className="text-muted">{learning}</dd>
        </div>
      </dl>
    </Section>
  );
}
