import { skillGroups, skillName, skills } from "../data/content"
import { useLang } from "../i18n/context"
import { ui } from "../i18n/ui"
import SectionHeading from "./SectionHeading"
import { skillIcons } from "./skillIcons"

export default function Skills() {
  const { lang, t } = useLang()

  return (
    <section id="skills" className="py-20 border-t border-border">
      <SectionHeading first={t(ui.skillsFirst)} ghost={t(ui.skillsGhost)} />
      <div className="space-y-10">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <h3 className="font-display font-semibold text-lg mb-4">
              <span className="text-accent mr-1.5">+</span>
              {t(group.label)}
            </h3>
            <ul className="grid sm:grid-cols-2 gap-3">
              {skills
                .filter((skill) => skill.group === group.id)
                .map((skill) => {
                  const Icon = skillIcons[skill.icon]
                  return (
                    <li
                      key={skill.name}
                      style={{ "--skill": skill.color } as React.CSSProperties}
                      className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/70 p-3.5 transition-colors duration-300 hover:border-[var(--skill)]"
                    >
                      <span className="w-12 h-12 rounded-xl bg-[#f4f4f2] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105">
                        <Icon size={24} style={{ color: skill.color }} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display font-semibold leading-tight">
                          {skillName(skill, lang)}
                        </span>
                        <span className="block text-xs text-text-dim mt-0.5">{t(skill.kind)}</span>
                      </span>
                    </li>
                  )
                })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
