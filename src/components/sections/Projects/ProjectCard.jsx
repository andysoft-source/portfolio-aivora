import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "../../../contexts/ThemeContext";
import OptimizedImage from "../../ui/common/OptimizedImage";
import { getThemeFocusRing } from "../../../utils/accessibility";

const cardVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: "easeOut" },
    },
};

const ProjectCard = ({ project, onReadMore }) => {
    const { currentTheme } = useTheme();
    const isLight = currentTheme === "light";
    const visibleTech = project.technologies.main.slice(0, 4);

    const styles = isLight
        ? {
            card: "bg-white border-zinc-200/90 shadow-[0_1px_2px_rgba(24,24,27,0.04),0_12px_32px_rgba(24,24,27,0.06)] hover:border-teal-300/80 hover:shadow-[0_8px_28px_rgba(15,118,110,0.10)]",
            title: "text-zinc-900",
            summary: "text-zinc-600",
            tech: "border-zinc-200 bg-zinc-50 text-zinc-700",
            details:
                "border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 hover:bg-zinc-50",
            liveSite:
                "bg-teal-800 text-white hover:bg-teal-900",
            liveSiteMuted:
                "border border-zinc-200 bg-zinc-100 text-zinc-400 cursor-not-allowed",
        }
        : {
            card: "bg-zinc-900/80 border-white/[0.08] shadow-[0_1px_0_rgba(255,255,255,0.04)_inset,0_16px_40px_rgba(0,0,0,0.28)] hover:border-teal-400/30 hover:shadow-[0_18px_44px_rgba(0,0,0,0.38)]",
            title: "text-zinc-50",
            summary: "text-zinc-400",
            tech: "border-white/[0.08] bg-white/[0.04] text-zinc-300",
            details:
                "border-white/[0.10] bg-white/[0.03] text-zinc-200 hover:border-white/[0.16] hover:bg-white/[0.06]",
            liveSite:
                "bg-teal-500 text-zinc-950 hover:bg-teal-400",
            liveSiteMuted:
                "border border-white/[0.08] bg-white/[0.04] text-zinc-500 cursor-not-allowed",
        };

    return (
        <motion.article
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="h-full"
        >
            <div
                role="group"
                tabIndex={0}
                onClick={onReadMore}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onReadMore();
                    }
                }}
                aria-label={`${project.title} — press Enter or Space to open details`}
                className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 ${styles.card} ${getThemeFocusRing(currentTheme)}`}
            >
                <div className="relative overflow-hidden">
                    <OptimizedImage
                        src={project.image}
                        alt={project.title}
                        matchSource
                    />
                </div>

                <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <h3 className={`line-clamp-2 min-h-[3.125rem] text-[1.125rem] font-semibold leading-snug tracking-[-0.02em] ${styles.title}`}>
                        {project.title}
                    </h3>

                    <p className={`mt-2 line-clamp-2 min-h-[2.5rem] text-[13px] leading-5 ${styles.summary}`}>
                        {project.description.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                        {visibleTech.map((tech) => (
                            <span
                                key={tech}
                                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium leading-4 ${styles.tech}`}
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                        <button
                            type="button"
                            onClick={(e) => {
                                e.stopPropagation();
                                onReadMore();
                            }}
                            className={`inline-flex h-10 items-center justify-center rounded-lg border px-3 text-[13px] font-medium transition-colors duration-200 ${styles.details} ${getThemeFocusRing(currentTheme)}`}
                        >
                            Details
                        </button>
                        <a
                            href={project.url || "#"}
                            {...(project.url
                                ? { target: "_blank", rel: "noopener noreferrer" }
                                : { "aria-disabled": true, tabIndex: -1 })}
                            onClick={(e) => {
                                e.stopPropagation();
                                if (!project.url) e.preventDefault();
                            }}
                            className={`inline-flex h-10 items-center justify-center gap-1 rounded-lg px-3 text-[13px] font-medium transition-colors duration-200 ${
                                project.url ? styles.liveSite : styles.liveSiteMuted
                            } ${getThemeFocusRing(currentTheme)}`}
                            aria-label={
                                project.url
                                    ? `Visit ${project.title} live site`
                                    : `${project.title} live site not linked`
                            }
                        >
                            Live site
                            {project.url && <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />}
                        </a>
                    </div>
                </div>
            </div>
        </motion.article>
    );
};

ProjectCard.propTypes = {
    project: PropTypes.shape({
        title: PropTypes.string.isRequired,
        image: PropTypes.string.isRequired,
        description: PropTypes.shape({
            summary: PropTypes.string.isRequired
        }).isRequired,
        technologies: PropTypes.shape({
            main: PropTypes.arrayOf(PropTypes.string).isRequired,
            others: PropTypes.arrayOf(PropTypes.string),
            additional: PropTypes.arrayOf(PropTypes.string),
        }).isRequired,
        url: PropTypes.string.isRequired
    }).isRequired,
    onReadMore: PropTypes.func.isRequired
};

export default ProjectCard;
