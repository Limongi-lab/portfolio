import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import { FaArrowUpRightFromSquare, FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6"
import type { Certificate } from "../data/content"
import { useLang } from "../i18n/context"
import { ui } from "../i18n/ui"

type Props = {
  items: Certificate[]
  index: number | null
  onClose: () => void
  onChange: (index: number) => void
}

const navButton =
  "w-11 h-11 rounded-full bg-surface/90 border border-border text-text flex items-center justify-center hover:border-accent hover:text-accent transition-colors"

export default function CertificateLightbox({ items, index, onClose, onChange }: Props) {
  const { t } = useLang()
  const dialog = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const open = index !== null

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement as HTMLElement | null
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButton.current?.focus()
    return () => {
      document.body.style.overflow = overflow
      previous?.focus()
    }
  }, [open])

  useEffect(() => {
    if (index === null) return
    const total = items.length
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      else if (e.key === "ArrowLeft") onChange((index + total - 1) % total)
      else if (e.key === "ArrowRight") onChange((index + 1) % total)
      else if (e.key === "Tab" && dialog.current) {
        const focusable = Array.from(
          dialog.current.querySelectorAll<HTMLElement>("button, a[href]"),
        )
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [index, items.length, onClose, onChange])

  if (index === null) return null
  const cert = items[index]
  if (!cert?.image) return null
  const total = items.length

  return createPortal(
    <div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={t(cert.title)}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-black/85 backdrop-blur-sm p-4 sm:p-8"
    >
      <button
        ref={closeButton}
        type="button"
        onClick={onClose}
        aria-label={t(ui.close)}
        className={`${navButton} absolute right-4 top-4`}
      >
        <FaXmark size={16} />
      </button>

      {total > 1 && (
        <>
          <button
            type="button"
            onClick={() => onChange((index + total - 1) % total)}
            aria-label={t(ui.certPrev)}
            className={`${navButton} absolute left-3 sm:left-6 top-1/2 -translate-y-1/2`}
          >
            <FaChevronLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => onChange((index + 1) % total)}
            aria-label={t(ui.certNext)}
            className={`${navButton} absolute right-3 sm:right-6 top-1/2 -translate-y-1/2`}
          >
            <FaChevronRight size={14} />
          </button>
        </>
      )}

      <img
        key={cert.image}
        src={cert.image}
        alt={`${t(ui.certAlt)}: ${t(cert.title)}`}
        className="max-h-[78vh] max-w-full sm:max-w-[min(92vw,1200px)] w-auto object-contain rounded-lg bg-white shadow-2xl shadow-black/60"
      />

      <div className="text-center max-w-xl">
        <p className="font-display font-semibold text-white leading-snug">{t(cert.title)}</p>
        <p className="text-sm text-white/70 mt-1">
          {t(cert.issuer)}
          <span className="mx-2 text-white/40">|</span>
          {index + 1} / {total}
        </p>
        <a
          href={cert.image}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 mt-3 text-xs text-white/70 hover:text-accent transition-colors"
        >
          {t(ui.certNewTab)}
          <FaArrowUpRightFromSquare size={10} aria-hidden="true" />
        </a>
      </div>
    </div>,
    document.body,
  )
}
