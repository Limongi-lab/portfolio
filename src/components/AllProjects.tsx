import { useState } from "react"
import type { IconType } from "react-icons"
import {
  FaArrowLeft,
  FaArrowUpRightFromSquare,
  FaBrain,
  FaGithub,
  FaGlobe,
  FaMugHot,
  FaNetworkWired,
  FaTerminal,
} from "react-icons/fa6"
import { allProjects, githubProfile, projectCategories, type ProjectCategory } from "../data/projects"
import { useLang } from "../i18n/context"
import { ui } from "../i18n/ui"

const categoryIcons: Record<ProjectCategory, IconType> = {
  ai: FaBrain,
  web: FaGlobe,
  networks: FaNetworkWired,
  java: FaMugHot,
  python: FaTerminal,
}

export default function AllProjects() {
  const { t } = useLang()
  const [filter, setFilter] = useState<ProjectCategory | "all">("all")
  const shown = allProjects.filter((p) => filter === "all" || p.categories.includes(filter))

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
      active
        ? "bg-accent border-accent text-[#111]"
        : "border-border text-text-dim hover:border-accent hover:text-text"
    }`

  return (
    <main className="max-w-6xl mx-auto px-6 lg:px-10 pt-28 pb-16">
      <a
        href="#projetos"
        className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2 text-sm font-medium text-text-dim hover:border-accent hover:text-accent transition-colors"
      >
        <FaArrowLeft size={12} aria-hidden="true" />
        {t(ui.backToPortfolio)}
      </a>

      <h1 className="ghost-title mt-8 mb-5">
        {t(ui.allFirst)}
        <span className="ghost">{t(ui.allGhost)}</span>
      </h1>
      <p className="text-text-dim max-w-xl leading-relaxed">{t(ui.allIntro)}</p>
      <a
        href={githubProfile}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 mt-5 text-sm font-medium text-accent hover:underline underline-offset-4"
      >
        <FaGithub size={15} aria-hidden="true" />
        {t(ui.githubProfile)}
      </a>

      <div className="flex flex-wrap items-center gap-2 mt-10 mb-8" role="group">
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")} className={chip(filter === "all")}>
          {t(ui.filterAll)} ({allProjects.length})
        </button>
        {projectCategories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className={chip(filter === id)}
          >
            {t(label)} ({allProjects.filter((p) => p.categories.includes(id)).length})
          </button>
        ))}
      </div>

      <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {shown.map((project) => {
          const Icon = categoryIcons[project.categories[0]]
          return (
            <li
              key={project.id}
              className="flex flex-col rounded-2xl border border-border bg-surface/70 overflow-hidden transition-colors hover:border-accent"
            >
              <div
                className={`aspect-[16/9] flex items-center justify-center ${
                  project.imageFit === "contain" ? "bg-white" : "bg-surface-2"
                }`}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={t(project.name)}
                    loading="lazy"
                    className={`w-full h-full ${
                      project.imageFit === "contain" ? "object-contain" : "object-cover object-top"
                    }`}
                  />
                ) : (
                  <Icon size={44} className="text-accent opacity-80" aria-hidden="true" />
                )}
              </div>

              <div className="flex flex-col flex-1 p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-display font-semibold text-lg leading-tight">{t(project.name)}</h2>
                  {project.featured && (
                    <span className="rounded-full bg-lime px-2.5 py-0.5 text-[11px] font-semibold text-[#111]">
                      {t(ui.featured)}
                    </span>
                  )}
                  {project.badge && (
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-[11px] text-text-dim">
                      {t(project.badge)}
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-dim leading-relaxed mt-3">{t(project.description)}</p>
                <ul className="flex flex-wrap gap-1.5 mt-4">
                  {project.stack.map((tech) => (
                    <li key={tech} className="rounded-full border border-border px-2.5 py-0.5 text-xs text-text-dim">
                      {tech}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 mt-auto pt-5">
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border px-3.5 py-2 text-sm font-medium hover:border-accent hover:text-accent transition-colors"
                  >
                    <FaGithub size={14} aria-hidden="true" />
                    {t(ui.linkRepo)}
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-accent text-[#111] px-3.5 py-2 text-sm font-semibold hover:brightness-110 transition"
                    >
                      {t(ui.linkLive)}
                      <FaArrowUpRightFromSquare size={11} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
