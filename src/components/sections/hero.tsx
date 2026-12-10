import { HiArrowRight } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";
import { useLocale } from "@/context/locale-context";
import { buttonStyles, Eyebrow } from "@/components/ui/primitives";

export function Hero() {
  const { t } = useLocale();
  const { hero } = t;

  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-10 lg:py-28">
        <div className="lg:col-span-7">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1
            id="hero-title"
            className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl"
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">{hero.lead}</p>

          <p className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {hero.availability}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#case-studies" className={buttonStyles.primary}>
              {hero.primaryCta}
              <HiArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#contact" className={buttonStyles.secondary}>
              {hero.secondaryCta}
            </a>
            <span className="mx-1 hidden h-5 w-px bg-border sm:block" aria-hidden="true" />
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={buttonStyles.icon}>
              <FaGithub className="h-[18px] w-[18px]" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={buttonStyles.icon}>
              <FaLinkedin className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>

        {/* Bento: tall portrait fills column 1 rows 1–2; metrics auto-flow around it. */}
        <div className="grid grid-cols-2 gap-3 self-center lg:col-span-5">
          {/* Image is absolute so the metric cards, not the photo, set the row heights. */}
          <figure className="relative row-span-2 overflow-hidden rounded-xl border border-border bg-surface">
            <img
              src={profile.avatar}
              alt={profile.fullName}
              width={600}
              height={800}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </figure>
          {hero.metrics.map((metric) => (
            <dl
              key={metric.label}
              className="flex min-h-[8.5rem] flex-col justify-between rounded-xl border border-border bg-surface p-4 sm:p-5"
            >
              <dt className="order-2 text-sm text-muted">{metric.label}</dt>
              <dd
                className={`order-1 font-semibold tracking-tight ${
                  metric.value.length > 4 ? "text-[15px] sm:text-xl" : "text-3xl"
                }`}
              >
                {metric.value}
              </dd>
            </dl>
          ))}
        </div>
      </div>
    </section>
  );
}
