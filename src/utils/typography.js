export const getHeadingClasses = (level = 'section', theme = 'dark') => {
  const baseClasses = "font-bold bg-clip-text text-transparent";

  const gradients = {
    dark: 'bg-gradient-to-r from-teal-300 to-emerald-400',
    light: 'bg-gradient-to-r from-teal-800 to-zinc-800',
  };

  const sizes = {
    hero: 'text-5xl md:text-7xl',
    section: 'text-3xl md:text-4xl',
    subsection: 'text-2xl md:text-3xl',
    card: 'text-xl md:text-2xl'
  };

  const gradient = gradients[theme] || gradients.dark;
  const size = sizes[level] || sizes.section;

  return `${baseClasses} ${size} ${gradient}`;
};

export const headingStyles = {
  hero: {
    dark: 'text-5xl md:text-7xl font-bold bg-gradient-to-r from-teal-300 to-emerald-400 bg-clip-text text-transparent',
    light: 'text-5xl md:text-7xl font-bold bg-gradient-to-r from-teal-800 to-zinc-800 bg-clip-text text-transparent'
  },
  section: {
    dark: 'text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-300 to-emerald-400 bg-clip-text text-transparent',
    light: 'text-3xl md:text-4xl font-bold bg-gradient-to-r from-teal-800 to-zinc-800 bg-clip-text text-transparent'
  },
  subsection: {
    dark: 'text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-300 to-emerald-400 bg-clip-text text-transparent',
    light: 'text-2xl md:text-3xl font-bold bg-gradient-to-r from-teal-800 to-zinc-800 bg-clip-text text-transparent'
  },
  card: {
    dark: 'text-xl md:text-2xl font-bold bg-gradient-to-r from-teal-300 to-emerald-400 bg-clip-text text-transparent',
    light: 'text-xl md:text-2xl font-bold bg-gradient-to-r from-teal-800 to-zinc-800 bg-clip-text text-transparent'
  }
};

export const getHeadingSpacing = (level = 'section') => {
  const spacing = {
    hero: 'mb-6 md:mb-8',
    section: 'mb-6 md:mb-8',
    subsection: 'mb-4 md:mb-6',
    card: 'mb-3 md:mb-4'
  };

  return spacing[level] || spacing.section;
};

export const getCompleteHeadingClasses = (level = 'section', theme = 'dark') => {
  const headingClass = headingStyles[level]?.[theme] || headingStyles[level]?.dark || headingStyles.section.dark;
  const spacingClass = getHeadingSpacing(level);

  return `${headingClass} ${spacingClass}`;
};
