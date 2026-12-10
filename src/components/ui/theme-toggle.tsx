import { useState } from "react";
import { HiMoon, HiSun } from "react-icons/hi";
import { useLocale } from "@/context/locale-context";
import { buttonStyles } from "@/components/ui/primitives";

// Same key as the pre-paint script in index.html.
const THEME_KEY = "portfolio-theme";

export function ThemeToggle() {
  const { t } = useLocale();
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggle = () => {
    const next = !isDark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    setIsDark(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={buttonStyles.icon}
      aria-label={isDark ? t.nav.switchToLight : t.nav.switchToDark}
    >
      {isDark ? <HiSun className="h-4 w-4" /> : <HiMoon className="h-4 w-4" />}
    </button>
  );
}
