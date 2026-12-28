import { useEffect, useState } from "react"
import About from "./components/About"
import AllProjects from "./components/AllProjects"
import BackToTop from "./components/BackToTop"
import Certificates from "./components/Certificates"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Journey from "./components/Journey"
import MiniNetwork from "./components/MiniNetwork"
import type { Mode } from "./components/ModeSwitch"
import Nav from "./components/Nav"
import NetworkMode from "./components/network/NetworkMode"
import ProfileCard from "./components/ProfileCard"
import Projects from "./components/Projects"
import ScrollProgress from "./components/ScrollProgress"
import Skills from "./components/Skills"
import Stars from "./components/Stars"
import LangProvider from "./i18n/LangProvider"

const allProjectsHash = "#todos-projetos"

function App() {
  const [mode, setMode] = useState<Mode>("classic")
  const [page, setPage] = useState(() => (window.location.hash === allProjectsHash ? "projects" : "home"))

  useEffect(() => {
    const onHash = () => setPage(window.location.hash === allProjectsHash ? "projects" : "home")
    window.addEventListener("hashchange", onHash)
    return () => window.removeEventListener("hashchange", onHash)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mode === "network" ? "hidden" : ""
    window.scrollTo({ top: 0 })
  }, [mode])

  useEffect(() => {
    const id = window.location.hash.slice(1)
    const frame = requestAnimationFrame(() => {
      const target = page === "home" && id ? document.getElementById(id) : null
      if (target) target.scrollIntoView()
      else window.scrollTo({ top: 0 })
    })
    return () => cancelAnimationFrame(frame)
  }, [page])

  const changeMode = (next: Mode) => {
    if (next === "network" && window.location.hash === allProjectsHash) {
      window.history.replaceState(null, "", window.location.pathname)
      setPage("home")
    }
    setMode(next)
  }

  return (
    <LangProvider>
      <div className="relative min-h-screen">
        <Stars />
        <div className="relative z-10">
          <Nav mode={mode} page={page} onModeChange={changeMode} />
          {mode === "network" ? (
            <NetworkMode onClassic={() => setMode("classic")} />
          ) : page === "projects" ? (
            <>
              <ScrollProgress />
              <AllProjects />
              <div className="max-w-6xl mx-auto px-6 lg:px-10">
                <Footer />
              </div>
              <BackToTop />
            </>
          ) : (
            <>
              <ScrollProgress />
              <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-24 lg:pt-0 grid lg:grid-cols-[300px_1fr] gap-x-16">
                <div className="lg:py-28">
                  <div className="lg:sticky lg:top-28 max-w-sm mx-auto lg:max-w-none">
                    <ProfileCard />
                  </div>
                </div>
                <main className="content-col min-w-0 max-w-3xl">
                  <Hero onNetwork={() => changeMode("network")} />
                  <About />
                  <Skills />
                  <Projects />
                  <Journey />
                  <Certificates />
                  <MiniNetwork onNetwork={() => changeMode("network")} />
                  <Contact />
                </main>
              </div>
              <div className="max-w-6xl mx-auto px-6 lg:px-10">
                <Footer />
              </div>
              <BackToTop />
            </>
          )}
        </div>
      </div>
    </LangProvider>
  )
}

export default App
