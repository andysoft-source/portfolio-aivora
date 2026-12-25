import { motion, AnimatePresence } from "framer-motion"
import { useState, useRef, useEffect } from "react"
import PropTypes from "prop-types"
import { ArrowUpRight, X } from "lucide-react"
import { useTheme } from "../../../contexts/ThemeContext"
import { getThemeFocusRing } from "../../../utils/accessibility"
import OptimizedImage from "../../ui/common/OptimizedImage"

const modalVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.28, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: { duration: 0.18, ease: "easeIn" },
  },
}

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
  exit: { opacity: 0 },
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "features", label: "Features" },
  { id: "tech", label: "Tech Stack" },
]

export default function ProjectModal({ project, onClose }) {
  const { currentTheme } = useTheme()
  const isLight = currentTheme === "light"
  const [activeTab, setActiveTab] = useState("overview")
  const modalRef = useRef(null)
  const firstFocusableRef = useRef(null)

  const extraTechnologies =
    project?.technologies.others?.length > 0
      ? project.technologies.others
      : project?.technologies.additional ?? []

  const styles = isLight
    ? {
        modal:
          "bg-white border-zinc-200/90 shadow-[0_24px_64px_rgba(24,24,27,0.16)]",
        title: "text-zinc-900",
        text: "text-zinc-600",
        muted: "text-zinc-500",
        divider: "border-zinc-200",
        tab: "text-zinc-500 hover:text-zinc-800",
        tabActive: "text-zinc-900",
        tabLine: "bg-teal-800",
        chip: "border-zinc-200 bg-zinc-50 text-zinc-700",
        feature: "border-zinc-200 bg-zinc-50",
        index: "text-teal-800",
        close: "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-800",
        liveSite: "bg-teal-800 text-white hover:bg-teal-900",
        ghost:
          "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50",
      }
    : {
        modal:
          "bg-zinc-900 border-white/[0.08] shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_28px_72px_rgba(0,0,0,0.48)]",
        title: "text-zinc-50",
        text: "text-zinc-300",
        muted: "text-zinc-400",
        divider: "border-white/[0.08]",
        tab: "text-zinc-500 hover:text-zinc-200",
        tabActive: "text-zinc-50",
        tabLine: "bg-teal-400",
        chip: "border-white/[0.08] bg-white/[0.04] text-zinc-300",
        feature: "border-white/[0.08] bg-white/[0.03]",
        index: "text-teal-300",
        close: "text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100",
        liveSite: "bg-teal-500 text-zinc-950 hover:bg-teal-400",
        ghost:
          "border-white/[0.10] bg-white/[0.03] text-zinc-200 hover:border-white/[0.16] hover:bg-white/[0.06]",
      }

  useEffect(() => {
    if (!project) return

    setActiveTab("overview")

    const handleEscape = (e) => {
      if (e.key === "Escape") onClose()
    }

    document.addEventListener("keydown", handleEscape)
    document.body.style.overflow = "hidden"

    const focusTimer = window.setTimeout(() => {
      firstFocusableRef.current?.focus()
    }, 80)

    return () => {
      document.removeEventListener("keydown", handleEscape)
      document.body.style.overflow = ""
      window.clearTimeout(focusTimer)
    }
  }, [project, onClose])

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose()
  }

  if (!project) return null

  return (
    <AnimatePresence>
      <motion.div
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
        onClick={handleBackdropClick}
      >
        <motion.div
          ref={modalRef}
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={`relative flex h-[min(88vh,720px)] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border ${styles.modal}`}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          aria-describedby="modal-description"
        >
          <div className={`flex items-start justify-between gap-4 border-b px-5 py-4 ${styles.divider}`}>
            <div className="min-w-0">
              <h2
                id="modal-title"
                className={`line-clamp-2 text-[1.125rem] font-semibold leading-snug tracking-[-0.02em] ${styles.title}`}
              >
                {project.title}
              </h2>
              <p
                id="modal-description"
                className={`mt-1.5 line-clamp-2 text-[13px] leading-5 ${styles.muted}`}
              >
                {project.description.summary}
              </p>
            </div>
            <button
              ref={firstFocusableRef}
              type="button"
              onClick={onClose}
              className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg transition-colors ${styles.close} ${getThemeFocusRing(currentTheme)}`}
              aria-label="Close project details"
            >
              <X className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          <div
            className={`flex flex-shrink-0 gap-1 overflow-x-auto border-b px-3 scrollbar-hide ${styles.divider}`}
            role="tablist"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative h-11 flex-shrink-0 px-3 text-[13px] font-medium transition-colors ${
                    selected ? styles.tabActive : styles.tab
                  } ${getThemeFocusRing(currentTheme)}`}
                  aria-selected={selected}
                  role="tab"
                >
                  {tab.label}
                  {selected && (
                    <span className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full ${styles.tabLine}`} />
                  )}
                </button>
              )
            })}
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
            <div className="px-5 py-5">
              {activeTab === "overview" && (
                <div className="space-y-5">
                  <div className="overflow-hidden rounded-xl">
                    <OptimizedImage
                      src={project.image}
                      alt={project.title}
                      matchSource
                    />
                  </div>
                  <div>
                    <h3 className={`mb-2 text-[13px] font-medium uppercase tracking-[0.12em] ${styles.muted}`}>
                      About
                    </h3>
                    <p className={`text-[15px] leading-6 ${styles.text}`}>
                      {project.description.detailed || project.description.summary}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "features" && (
                <div className="space-y-3">
                  <h3 className={`text-[13px] font-medium uppercase tracking-[0.12em] ${styles.muted}`}>
                    Highlights
                  </h3>
                  <ul className="space-y-2">
                    {project.description.features.map((feature, index) => (
                      <li
                        key={feature}
                        className={`flex gap-3 rounded-xl border px-3.5 py-3 ${styles.feature}`}
                      >
                        <span className={`w-5 flex-shrink-0 pt-0.5 text-[12px] font-semibold tabular-nums ${styles.index}`}>
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <p className={`text-[14px] leading-6 ${styles.text}`}>{feature}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === "tech" && (
                <div className="space-y-5">
                  <div>
                    <h3 className={`mb-3 text-[13px] font-medium uppercase tracking-[0.12em] ${styles.muted}`}>
                      Primary
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.main.map((tech) => (
                        <span
                          key={tech}
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium leading-4 ${styles.chip}`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  {extraTechnologies.length > 0 && (
                    <div>
                      <h3 className={`mb-3 text-[13px] font-medium uppercase tracking-[0.12em] ${styles.muted}`}>
                        Also used
                      </h3>
                      <div className="flex flex-wrap gap-1.5">
                        {extraTechnologies.map((tech) => (
                          <span
                            key={tech}
                            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium leading-4 ${styles.chip}`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className={`flex flex-shrink-0 items-center gap-2 border-t px-5 py-4 ${styles.divider}`}>
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-10 flex-1 items-center justify-center gap-1 rounded-lg px-3 text-[13px] font-medium transition-colors ${styles.liveSite} ${getThemeFocusRing(currentTheme)}`}
                aria-label={`Visit ${project.title} live site`}
              >
                Live site
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex h-10 flex-1 items-center justify-center rounded-lg border px-3 text-[13px] font-medium transition-colors ${styles.ghost} ${getThemeFocusRing(currentTheme)}`}
                aria-label={`View ${project.title} source code`}
              >
                Source
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className={`inline-flex h-10 items-center justify-center rounded-lg border px-4 text-[13px] font-medium transition-colors ${styles.ghost} ${getThemeFocusRing(currentTheme)} ${
                project.url || project.github ? "" : "flex-1"
              }`}
              aria-label="Close modal"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

ProjectModal.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    description: PropTypes.shape({
      summary: PropTypes.string.isRequired,
      detailed: PropTypes.string,
      features: PropTypes.arrayOf(PropTypes.string).isRequired,
    }).isRequired,
    technologies: PropTypes.shape({
      main: PropTypes.arrayOf(PropTypes.string).isRequired,
      additional: PropTypes.arrayOf(PropTypes.string),
      others: PropTypes.arrayOf(PropTypes.string),
    }).isRequired,
    url: PropTypes.string,
    github: PropTypes.string,
    year: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    stats: PropTypes.shape({
      stars: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      forks: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      downloads: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    }),
  }),
  onClose: PropTypes.func.isRequired,
}
