import { useState } from "react";
import { HiDownload, HiMenu, HiX } from "react-icons/hi";
import { profile } from "@/data/profile";
import { useLocale } from "@/context/locale-context";
import { LanguageSwitcher } from "@/components/ui/language-switcher";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { buttonStyles } from "@/components/ui/primitives";

export function Header({ activeSection }: { activeSection: string }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLocale();
  const close = () => setIsMenuOpen(false);

  const linkClass = (id: string) =>
    `rounded-md px-3 py-2 text-sm transition-colors ${
      activeSection === id ? "text-foreground" : "text-muted hover:text-foreground"
    }`;

  return (
    <header
      className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
      >
        {t.nav.skipToContent}
      </a>

      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
        aria-label="Main"
      >
        <a href="#top" className="flex items-center gap-2.5 rounded-md" onClick={close}>
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border font-mono text-[10px] font-medium">
            {profile.monogram}
          </span>
          <span className="hidden text-sm font-medium sm:inline">{profile.fullName}</span>
        </a>

        <ul className="hidden items-center lg:flex">
          {t.nav.links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={linkClass(link.id)}
                aria-current={activeSection === link.id ? "location" : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            download
            className={`${buttonStyles.secondary} hidden !py-1.5 sm:inline-flex`}
          >
            <HiDownload className="h-4 w-4" aria-hidden="true" />
            {t.nav.downloadCv}
          </a>
          <button
            type="button"
            className={`${buttonStyles.icon} lg:hidden`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
          >
            {isMenuOpen ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div id="mobile-menu" className="border-t border-border px-5 py-3 lg:hidden">
          <ul className="flex flex-col">
            {t.nav.links.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} onClick={close} className={`block ${linkClass(link.id)}`}>
                  {link.label}
                </a>
              </li>
            ))}
            <li className="sm:hidden">
              <a href={profile.resumeUrl} download onClick={close} className={`block ${linkClass("")}`}>
                {t.nav.downloadCv}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
