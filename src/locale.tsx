import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
type Language = "ru" | "en";
const Locale = createContext<{
  lang: Language;
  choose: (lang: Language) => void;
}>({ lang: "ru", choose: () => {} });
export function useLocale() {
  const { lang, choose } = useContext(Locale);
  return {
    lang,
    choose,
    t: (ru: string, en: string) => (lang === "en" ? en : ru),
  };
}
const key = "peakman.language";
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>("ru");
  useEffect(() => {
    try {
      if (localStorage.getItem(key) === "en") setLang("en");
    } catch {
      /* Storage is optional. */
    }
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === "en"
        ? "PeakMan — 30 days at your own pace"
        : "PeakMan — 30 дней в твоём ритме";
    document
      .querySelector("meta[name=description]")
      ?.setAttribute(
        "content",
        lang === "en"
          ? "A 30-day program for men on Telegram. Plan workouts, track sleep and build habits with PeakMan."
          : "План на 30 дней для мужчин в Telegram. Тренировки, сон, привычки и дневник самочувствия в PeakMan.",
      );
  }, [lang]);
  function choose(next: Language) {
    setLang(next);
    try {
      localStorage.setItem(key, next);
    } catch {
      /* Keep the in-memory selection. */
    }
  }
  return <Locale.Provider value={{ lang, choose }}>{children}</Locale.Provider>;
}
