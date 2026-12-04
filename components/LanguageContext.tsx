"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Globe } from "lucide-react";

export type Language = "mm" | "en";

interface LanguageContextType {
  lang: Language;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "mm",
  toggleLang: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("mm");

  const toggleLang = () => {
    setLang((prev) => (prev === "mm" ? "en" : "mm"));
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

export function LanguageToggleButton() {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label="Switch language between Myanmar and English"
      className="fixed right-4 top-4 z-50 inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-accent)]/60 bg-[var(--theme-surface)]/95 px-3.5 py-1.5 text-xs font-semibold text-[var(--theme-accent-strong)] shadow-md backdrop-blur-md transition hover:scale-105 hover:border-[var(--theme-accent)] hover:bg-[var(--theme-soft)] active:scale-95"
    >
      <Globe className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
      <span className={lang === "mm" ? "text-stone-900 font-bold" : "text-stone-400"}>
        မြန်မာ
      </span>
      <span className="text-stone-300">|</span>
      <span className={lang === "en" ? "text-stone-900 font-bold" : "text-stone-400"}>
        EN
      </span>
    </button>
  );
}