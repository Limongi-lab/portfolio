import { createContext, useContext } from "react"

export type Lang = "pt" | "en" | "es"
export type L = Record<Lang, string>

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (text: L) => string }

export const LangContext = createContext<Ctx>({
  lang: "pt",
  setLang: () => {},
  t: (text) => text.pt,
})

export const useLang = () => useContext(LangContext)
