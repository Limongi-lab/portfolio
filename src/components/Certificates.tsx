import { useCallback, useRef, useState } from "react"
import { FaChevronLeft, FaChevronRight, FaMagnifyingGlassPlus } from "react-icons/fa6"
import { certificates } from "../data/content"
import { useLang } from "../i18n/context"
import { ui } from "../i18n/ui"
import CertificateLightbox from "./CertificateLightbox"
import SectionHeading from "./SectionHeading"

const arrowClass =
  "w-11 h-11 rounded-full border border-border bg-surface flex items-center justify-center text-text-dim hover:border-accent hover:text-accent transition-colors"

export default function Certificates() {
  const { t } = useLang()
  const trackRef = useRef<HTMLUListElement>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const close = useCallback(() => setOpenIndex(null), [])

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" })
  }

  return (
    <section id="certificados" className="py-20 border-t border-border">
      <SectionHeading first={t(ui.certsFirst)} ghost={t(ui.certsGhost)} />

      <ul
        ref={trackRef}
        className="no-scrollbar flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
      >
        {certificates.map((cert, index) => (
          <li
            key={cert.title.pt}
            className="snap-start shrink-0 w-64 rounded-2xl border border-border bg-surface/70 overflow-hidden transition-colors hover:border-accent"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`${t(ui.certEnlarge)}: ${t(cert.title)}`}
              className="group block w-full text-left"
            >
              {cert.image && (
                <span className="relative block h-40 bg-surface-2 overflow-hidden">
                  <img
                    src={cert.image}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/40 transition-colors">
                    <span className="w-11 h-11 rounded-full bg-accent text-[#111] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 group-focus-visible:opacity-100 group-focus-visible:scale-100 transition-all duration-200">
                      <FaMagnifyingGlassPlus size={16} aria-hidden="true" />
                    </span>
                  </span>
                </span>
              )}
              <span className="block p-4">
                <span className="block text-xs text-accent2 mb-1">{t(cert.issuer)}</span>
                <span className="block font-display font-medium text-sm leading-snug">{t(cert.title)}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className="flex gap-2 justify-end mt-5">
        <button onClick={() => scroll(-1)} aria-label={t(ui.certPrev)} className={arrowClass}>
          <FaChevronLeft size={13} />
        </button>
        <button onClick={() => scroll(1)} aria-label={t(ui.certNext)} className={arrowClass}>
          <FaChevronRight size={13} />
        </button>
      </div>

      <CertificateLightbox items={certificates} index={openIndex} onClose={close} onChange={setOpenIndex} />
    </section>
  )
}
