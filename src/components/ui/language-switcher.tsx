import { useLocale } from "@/context/locale-context";
import type { Locale } from "@/locales";

const languages: Locale[] = ["en", "vi"];

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      className="flex items-center rounded-lg border border-border p-0.5"
      role="group"
      aria-label={t.nav.language}
    >
      {languages.map((code) => {
        const isActive = locale === code;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={isActive}
            className={`rounded-md px-2 py-1 font-mono text-xs uppercase transition-colors ${
              isActive
                ? "bg-foreground/10 text-foreground"
                : "text-muted hover:text-foreground"
            }`}
          >
            {code}
          </button>
        );
      })}
    </div>
  );
}
