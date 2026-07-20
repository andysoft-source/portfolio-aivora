import { motion } from "framer-motion";
import { HERO_CONTENT } from "../../../constants/constants";
import { useTheme } from "../../../contexts/ThemeContext";
import { useTypingAnimation } from "../../../hooks/useTypingAnimation";
import {
    containerVariants,
    cursorGlowVariants,
    floatingShapeVariants,
    floatingShapeVariantsReduced,
    itemVariants,
    titleVariants
} from "./animations";

export default function Hero() {
    const { currentTheme } = useTheme();
    const typedRole = useTypingAnimation(HERO_CONTENT.roles, 150, 100, 2000);

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shapeVariants = prefersReducedMotion ? floatingShapeVariantsReduced : floatingShapeVariants;

    return (
        <section className="relative py-16 md:py-24 px-4 overflow-hidden">
            {/* Floating Geometric Shapes Background with Beautiful Animations */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Enhanced background glow with subtle scale animation */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl ${currentTheme === 'light'
                        ? 'bg-gradient-to-r from-blue-100/40 to-teal-100/40'
                        : 'bg-gradient-to-r from-teal-500/10 to-emerald-500/10'
                        }`}
                />

                {/* Original floating geometric shapes */}
                <motion.div
                    variants={shapeVariants}
                    animate="animate"
                    className="absolute top-20 left-10 w-20 h-20 bg-gradient-to-r from-teal-500/20 to-emerald-500/20 rounded-full blur-sm will-change-transform"
                />
                <motion.div
                    variants={shapeVariants}
                    animate="animate"
                    style={{ animationDelay: "2s" }}
                    className="absolute top-40 right-20 w-16 h-16 bg-gradient-to-r from-blue-500/15 to-cyan-500/15 rotate-45 blur-sm will-change-transform"
                />
                <motion.div
                    variants={shapeVariants}
                    animate="animate"
                    style={{ animationDelay: "4s" }}
                    className="absolute bottom-20 left-1/4 w-12 h-12 bg-gradient-to-r from-pink-500/20 to-teal-500/20 rounded-full blur-sm will-change-transform"
                />
                <motion.div
                    variants={shapeVariants}
                    animate="animate"
                    style={{ animationDelay: "6s" }}
                    className="absolute bottom-40 right-1/3 w-24 h-24 bg-gradient-to-r from-indigo-500/15 to-teal-500/15 rotate-12 blur-sm will-change-transform"
                />

                {/* Additional smaller floating elements */}
                <motion.div
                    variants={shapeVariants}
                    animate="animate"
                    style={{ animationDelay: "1s" }}
                    className="absolute top-32 left-1/3 w-8 h-8 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 rounded-full blur-sm will-change-transform"
                />
                <motion.div
                    variants={shapeVariants}
                    animate="animate"
                    style={{ animationDelay: "5s" }}
                    className="absolute bottom-32 right-1/4 w-6 h-6 bg-gradient-to-r from-teal-400/25 to-pink-400/25 rotate-45 blur-sm will-change-transform"
                />
            </div>

            <div className="max-w-6xl mx-auto relative z-10">
                <motion.div
                    style={{ marginTop: '50px' }}
                    initial="hidden"
                    animate="visible"
                    variants={containerVariants}
                    className="grid lg:grid-cols-3 gap-12 items-start"
                >
                    {/* Main Content - Left Side */}
                    <div className="lg:col-span-2 space-y-8">
                        <motion.div variants={titleVariants} className="space-y-4">
                            <h1 className={`text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r bg-clip-text text-transparent ${currentTheme === 'light'
                                ? 'from-gray-900 via-gray-700 to-gray-800'
                                : 'from-zinc-50 via-teal-200 to-emerald-200'
                                }`}>
                                {HERO_CONTENT.name}
                            </h1>

                            <div className={`text-2xl md:text-3xl font-medium h-12 flex items-center ${currentTheme === 'light' ? 'text-gray-700' : 'text-teal-300'
                                }`}>
                                <span className="mr-3">{typedRole}</span>
                                <motion.span
                                    variants={cursorGlowVariants}
                                    animate="blink"
                                    className={`inline-block w-1 h-8 rounded-full ${currentTheme === 'light' ? 'bg-gray-600' : 'bg-teal-400'
                                        }`}
                                />
                            </div>
                        </motion.div>

                        <motion.p
                            variants={itemVariants}
                            className={`text-lg md:text-xl leading-relaxed ${currentTheme === 'light' ? 'text-gray-600' : 'text-neutral-300'
                                }`}
                        >
                            {HERO_CONTENT.summary}
                        </motion.p>
                    </div>

                    {/* Skills & Info Card - Right Side */}
                    <motion.div
                        variants={itemVariants}
                        style={{ marginTop: '50px' }}
                        className={`rounded-2xl p-8 border backdrop-blur-sm ${currentTheme === 'light'
                            ? 'bg-white/80 border-gray-200 shadow-xl shadow-gray-200/20'
                            : 'bg-neutral-800/80 border-neutral-700 shadow-xl shadow-black/20'
                            }`}
                    >
                        <h3 className={`text-xl font-bold mb-6 flex items-center gap-2 ${currentTheme === 'light' ? 'text-gray-900' : 'text-white'
                            }`}>
                            <span className="text-2xl">🚀</span>
                            Core Expertise
                        </h3>

                        <div className="space-y-3">
                            {HERO_CONTENT.highlights.map((skill, index) => (
                                <motion.div
                                    key={skill}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                                    className={`group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 cursor-pointer ${currentTheme === 'light'
                                        ? 'hover:bg-gray-100'
                                        : 'hover:bg-teal-400/10'
                                        }`}
                                    whileHover={{ x: 5 }}
                                >
                                    <div className={`w-2 h-2 rounded-full ${currentTheme === 'light' ? 'bg-gray-400' : 'bg-teal-400'
                                        }`} />
                                    <span className={`text-sm font-medium ${currentTheme === 'light' ? 'text-gray-700' : 'text-neutral-300'
                                        }`}>
                                        {skill}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}