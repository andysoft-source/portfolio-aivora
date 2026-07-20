import { motion } from 'framer-motion';
import { useTheme } from '../../../contexts/ThemeContext';
import { useToast } from './Toast';

function MoonIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M21 14.3A8.5 8.5 0 0 1 9.7 3 7 7 0 1 0 21 14.3Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SunIcon({ className = 'w-5 h-5' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.05 5.05l1.56 1.56M17.39 17.39l1.56 1.56M17.39 6.61l1.56-1.56M5.05 18.95l1.56-1.56"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ThemeSwitcherButton({
  isMobile = false,
  className = '',
  buttonSize = 'w-10 h-10',
}) {
  const { currentTheme, themes, toggleTheme, isLight, isTransitioning } = useTheme();
  const { toast } = useToast();
  const currentThemeData = themes[currentTheme];

  const handleToggle = () => {
    const nextTheme = isLight ? 'dark' : 'light';
    toggleTheme();
    toast.success(`Switched to ${themes[nextTheme].name} theme`, {
      duration: 2000
    });
  };

  return (
    <div className={`relative ${className}`}>
      <motion.button
        onClick={handleToggle}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Switch to ${isLight ? 'dark' : 'light'} theme`}
        title={`Current theme: ${currentThemeData.name}`}
        className={`
          relative ${buttonSize} rounded-xl backdrop-blur-md border
          transition-all duration-300 overflow-hidden
          ${isLight
            ? 'bg-white/90 border-zinc-200 text-zinc-700 hover:border-teal-300 hover:text-teal-700'
            : 'bg-zinc-900/90 border-zinc-700/60 text-zinc-100 hover:border-teal-500/50 hover:text-teal-300'
          }
          ${isTransitioning ? 'animate-pulse' : ''}
          ${isMobile ? '' : 'mr-2'}
        `}
      >
        <motion.span
          key={currentTheme}
          initial={{ opacity: 0, rotate: -40, scale: 0.8 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="relative z-10 flex items-center justify-center"
        >
          {isLight ? <SunIcon /> : <MoonIcon />}
        </motion.span>
      </motion.button>
    </div>
  );
}
