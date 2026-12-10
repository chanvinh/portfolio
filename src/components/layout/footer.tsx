import { profile } from "@/data/profile";
import { useLocale } from "@/context/locale-context";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-8 font-mono text-xs text-muted sm:flex-row sm:justify-between sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.fullName}
        </p>
        <p>{t.footer.note}</p>
      </div>
    </footer>
  );
}
