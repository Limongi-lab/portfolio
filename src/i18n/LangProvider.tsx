import { useEffect, useState, type ReactNode } from "react"
import { LangContext, type L, type Lang } from "./context"

function initialLang(): Lang {
  const stored = localStorage.getItem("lang")
  if (stored === "pt" || stored === "en" || stored === "es") return stored
  const browser = navigator.language.toLowerCase()
  if (browser.startsWith("pt")) return "pt"
  if (browser.startsWith("es")) return "es"
  return "en"
}

const titles: L = {
  pt: "Rafael Limongi | Desenvolvedor Fullstack",
  en: "Rafael Limongi | Fullstack Developer",
  es: "Rafael Limongi | Desarrollador Fullstack",
}

const htmlLang: Record<Lang, string> = { pt: "pt-BR", en: "en", es: "es" }

export default function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useEffect(() => {
    localStorage.setItem("lang", lang)
    document.documentElement.lang = htmlLang[lang]
    document.title = titles[lang]
  }, [lang])

  return (
    <LangContext.Provider value={{ lang, setLang, t: (text) => text[lang] }}>
      {children}
    </LangContext.Provider>
  )
}
