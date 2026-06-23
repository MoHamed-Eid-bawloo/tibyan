import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

import { getLocaleFromPath, localeConfig, type Locale } from "./locale";
import { localizedPath } from "./paths";

interface LocaleContextValue {
  locale: Locale;
  dir: "rtl" | "ltr";
  lang: string;
  t: (path?: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const locale = getLocaleFromPath(pathname);
  const config = localeConfig[locale];

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir: config.dir,
      lang: config.lang,
      t: (path = "") => localizedPath(locale, path),
    }),
    [locale, config.dir, config.lang],
  );

  return (
    <LocaleContext.Provider value={value}>
      <div dir={config.dir} lang={config.lang}>
        {children}
      </div>
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
