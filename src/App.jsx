import { lazy, Suspense, useEffect } from "react";
import { motion } from "framer-motion";
import { ThemeProvider, useTheme } from "./contexts/ThemeContext";
import { UIProvider } from "./contexts/UIContext";
import { ScrollProgressBar } from "./components/ui/animations/ScrollAnimations/ScrollEffects";
import ErrorBoundary from "./components/ui/common/ErrorBoundary";
import useKeyboardShortcuts from "./hooks/useKeyboardShortcuts";
import { createSkipLink } from "./utils/accessibility";
import { ToastProvider } from "./components/ui/common/Toast";

const Navbar = lazy(() => import("./components/layout/Navbar"));
const Hero = lazy(() => import("./components/sections/Hero/Hero"));
const Projects = lazy(() => import("./components/sections/Projects"));
const Experience = lazy(() => import("./components/sections/Experience"));
const SkillsVisualization = lazy(() => import("./components/sections/Skills"));
const Chatbot = lazy(() => import("./components/sections/Chatbot"));
const FloatingNavigation = lazy(() => import("./components/layout/FloatingNavigation"));

function AppContent() {
  const { isLight } = useTheme();

  useKeyboardShortcuts();

  useEffect(() => {
    const skipLink = createSkipLink();
    document.body.insertBefore(skipLink, document.body.firstChild);

    return () => {
      if (skipLink.parentNode) {
        skipLink.parentNode.removeChild(skipLink);
      }
    };
  }, []);

  const getBackgroundGradient = () => {
    if (isLight) {
      return 'bg-white bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(13,148,136,0.08),rgba(255,255,255,0))]';
    }
    return 'bg-zinc-950 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(45,212,191,0.12),rgba(9,9,11,0))]';
  };

  return (
    <div className={`overflow-x-hidden antialiased transition-colors duration-500 ${isLight ? 'text-zinc-600' : 'text-zinc-300'
      }`}>
      <ScrollProgressBar />

      <div className="fixed top-0 -z-20 h-full w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className={`absolute top-0 h-screen w-screen transition-all duration-500 ${getBackgroundGradient()}`}
        >
          <div
            className={`absolute inset-0 bg-[url("./assets/grid.svg")] ${isLight ? 'opacity-[0.04]' : 'opacity-[0.08]'
              }`}
          />
        </motion.div>
      </div>

      <Navbar />

      <main id="main-content" className="container mx-auto px-4 md:px-8 pb-32 md:pb-24" tabIndex="-1">
        <ErrorBoundary sectionName="hero section">
          <section id="hero">
            <Hero />
          </section>
        </ErrorBoundary>

        <ErrorBoundary sectionName="chatbot section">
          <section id="chatbot">
            <Chatbot />
          </section>
        </ErrorBoundary>

        <div className="space-y-8 md:space-y-8">
          <ErrorBoundary sectionName="experience section">
            <section id="experience">
              <Experience />
            </section>
          </ErrorBoundary>

          <ErrorBoundary sectionName="skills section">
            <section id="skills">
              <SkillsVisualization />
            </section>
          </ErrorBoundary>

          <ErrorBoundary sectionName="projects section">
            <section id="projects">
              <Projects />
            </section>
          </ErrorBoundary>
        </div>
      </main>

      <FloatingNavigation />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <UIProvider>
        <ToastProvider>
          <Suspense
            fallback={
              <div className="flex h-screen items-center justify-center bg-zinc-950">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                  className="h-12 w-12 rounded-full border-4 border-t-teal-400 border-transparent"
                />
              </div>
            }
          >
            <AppContent />
          </Suspense>
        </ToastProvider>
      </UIProvider>
    </ThemeProvider>
  );
}

export default App;
