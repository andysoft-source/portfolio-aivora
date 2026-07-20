import { motion } from "framer-motion";
import PropTypes from "prop-types";
import { useTheme } from "../../../contexts/ThemeContext";
import OptimizedImage from "../../ui/common/OptimizedImage";
import { getThemeFocusRing } from "../../../utils/accessibility";

// Clean animation variants without conflicts
const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        transition: { duration: 0.6, ease: "easeOut" } 
    },
};

const hoverVariants = {
    rest: { 
        y: 0, 
        scale: 1,
        transition: { duration: 0.3, ease: "easeOut" } 
    },
    hover: { 
        y: -8, 
        scale: 1.02,
        transition: { duration: 0.3, ease: "easeOut" }
    }
};

const ProjectCard = ({ project, onReadMore }) => {
    const { currentTheme } = useTheme();

    const extraTechnologies =
        project.technologies.others?.length > 0
            ? project.technologies.others
            : project.technologies.additional ?? [];

    // Get theme-specific colors and styles
    const getCardStyles = () => {
        if (currentTheme === 'light') {
            return {
                card: 'bg-white border-zinc-200 shadow-lg hover:shadow-xl hover:border-teal-200',
                cardTitle:
                    'text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-teal-800 via-zinc-800 to-emerald-800 bg-clip-text text-transparent',
                description: 'text-zinc-600',
                techBadge:
                    'inline-flex items-center rounded-full border border-teal-100 bg-teal-50/90 px-2.5 py-1 text-xs font-medium text-teal-900/85 transition-colors duration-200 hover:border-teal-200 hover:bg-teal-50 hover:text-teal-900',
                liveSite:
                    'rounded-xl border border-teal-600/30 bg-teal-700 py-2.5 text-sm font-medium text-white shadow-sm transition-colors duration-200 hover:bg-teal-800 hover:border-teal-700/40 active:scale-[0.99]',
            };
        }
        return {
            card: 'bg-zinc-900 border-zinc-800 shadow-lg hover:shadow-2xl hover:border-teal-500/30 shadow-black/20',
            cardTitle:
                'text-3xl md:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-teal-200 via-emerald-200 to-cyan-100 bg-clip-text text-transparent',
            description: 'text-zinc-300',
            techBadge:
                'inline-flex items-center rounded-full border border-teal-500/30 bg-teal-950/40 px-2.5 py-1 text-xs font-medium text-teal-200/95 transition-colors duration-200 hover:border-teal-400/40 hover:bg-teal-900/50 hover:text-teal-100',
            liveSite:
                'rounded-xl border border-teal-400/40 bg-teal-600 py-2.5 text-sm font-medium text-teal-50 shadow-sm transition-colors duration-200 hover:bg-emerald-600 hover:border-emerald-400/45 active:scale-[0.99]',
        };
    };

    const styles = getCardStyles();

    return (
        <>
            <motion.div
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                className="relative h-full group"
            >
                <motion.div
                    variants={hoverVariants}
                    initial="rest"
                    whileHover="hover"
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
                        className={`rounded-xl py-6 px-3 border flex flex-col h-full transition-all duration-300 cursor-pointer ${styles.card}`}
                        style={{ minHeight: "420px" }}
                    >
                        
                        {/* Project Image */}
                        <OptimizedImage
                            src={project.image}
                            alt={project.title}
                            className="rounded-lg mb-5"
                            aspectRatio="aspect-video"
                        />

                        {/* Project Title */}
                        <h3 className={`mb-5 w-full text-center ${styles.cardTitle}`}>
                            {project.title}
                        </h3>

                        {/* Tech stack: main + extra in one flowing row */}
                        <div className="mb-4 flex-1 flex flex-col">
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.main.map((tech, i) => (
                                    <span
                                        key={`main-${i}-${tech}`}
                                        className={styles.techBadge}
                                    >
                                        {tech}
                                    </span>
                                ))}
                                {extraTechnologies.map((tech, i) => (
                                    <span
                                        key={`extra-${i}-${tech}`}
                                        className={styles.techBadge}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="mt-auto w-full">
                            <a
                                href={project.url || "#"}
                                {...(project.url
                                    ? { target: "_blank", rel: "noopener noreferrer" }
                                    : { "aria-disabled": true })}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (!project.url) e.preventDefault();
                                }}
                                className={`flex w-full justify-center px-4 py-2.5 text-sm transition-all duration-200 ${styles.liveSite} ${getThemeFocusRing(currentTheme)}`}
                                aria-label={
                                    project.url
                                        ? `Visit ${project.title} live site`
                                        : `${project.title} live site not linked`
                                }
                            >
                                Live Site
                            </a>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </>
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
