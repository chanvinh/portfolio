import { useEffect, useState } from "react";
import { HiCheck, HiClipboardCopy } from "react-icons/hi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "@/data/profile";
import { useLocale } from "@/context/locale-context";
import { buttonStyles, Eyebrow } from "@/components/ui/primitives";

type CopyState = "idle" | "copied" | "failed";

export function Contact() {
  const { t } = useLocale();
  const c = t.contact;
  const [copyState, setCopyState] = useState<CopyState>("idle");

  useEffect(() => {
    if (copyState === "idle") return;
    const timer = setTimeout(() => setCopyState("idle"), 2500);
    return () => clearTimeout(timer);
  }, [copyState]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  const details = [
    { label: c.phoneLabel, value: profile.phone, href: profile.phoneHref },
    { label: c.locationLabel, value: c.location },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-3xl">
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h2 id="contact-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {c.title}
          </h2>
          <p className="mt-4 text-muted">{c.body}</p>
        </div>

        <div className="mt-10 flex flex-col gap-3 rounded-xl border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <a
            href={`mailto:${profile.email}`}
            className="break-all rounded-md font-mono text-base hover:text-accent sm:text-lg"
          >
            {profile.email}
          </a>
          <button type="button" onClick={copyEmail} className={buttonStyles.primary}>
            {copyState === "copied" ? (
              <HiCheck className="h-4 w-4" aria-hidden="true" />
            ) : (
              <HiClipboardCopy className="h-4 w-4" aria-hidden="true" />
            )}
            {c.copy}
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <dl className="flex flex-col gap-4 text-sm sm:flex-row sm:gap-10">
            {details.map((d) => (
              <div key={d.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted">{d.label}</dt>
                <dd className="mt-1">
                  {d.href ? (
                    <a href={d.href} className="rounded-md hover:text-accent">{d.value}</a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex gap-1">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={buttonStyles.icon}>
              <FaGithub className="h-[18px] w-[18px]" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={buttonStyles.icon}>
              <FaLinkedin className="h-[18px] w-[18px]" />
            </a>
          </div>
        </div>
      </div>

      {/* Toast: the live region stays mounted so screen readers announce changes. */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
      >
        {copyState !== "idle" && (
          <p className="rounded-lg border border-border bg-surface px-4 py-2.5 text-sm shadow-lg">
            {copyState === "copied" ? c.copied : c.copyFailed}
          </p>
        )}
      </div>
    </section>
  );
}
