import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../../../contexts/ThemeContext';
import { getThemeFocusRing } from '../../../utils/accessibility';

const Button = ({
  as: Comp = "button",
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  children,
  className = "",
  onClick,
  ...props
}) => {
  const { currentTheme } = useTheme();

  const baseClasses = "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: {
      dark: "bg-teal-500 hover:bg-teal-400 text-zinc-950 shadow-lg shadow-teal-500/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0",
      light: "bg-teal-700 hover:bg-teal-800 text-white shadow-sm hover:shadow-md hover:-translate-y-0.5"
    },
    secondary: {
      dark: "border border-teal-400/70 text-teal-300 hover:bg-teal-500/10 hover:shadow-md",
      light: "border border-teal-700 text-teal-700 hover:bg-teal-50 hover:shadow-sm"
    },
    ghost: {
      dark: "text-teal-300 hover:bg-teal-500/10 hover:shadow-sm",
      light: "text-teal-700 hover:bg-teal-50 hover:shadow-sm"
    }
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm rounded-lg",
    md: "px-4 py-2 text-sm rounded-xl",
    lg: "px-6 py-3 text-base rounded-xl"
  };

  const variantClasses = variants[variant][currentTheme] || variants[variant].dark;
  const sizeClasses = sizes[size];
  const focusClasses = getThemeFocusRing(currentTheme);

  const buttonClasses = [
    baseClasses,
    variantClasses,
    sizeClasses,
    focusClasses,
    className
  ].join(" ");

  const handleClick = (e) => {
    if (disabled || loading || !onClick) return;
    onClick(e);
  };

  const buttonContent = (
    <>
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </>
  );

  if (Comp === "button") {
    return (
      <motion.button
        className={buttonClasses}
        disabled={disabled || loading}
        onClick={handleClick}
        whileTap={{ scale: disabled || loading ? 1 : 0.95 }}
        {...props}
      >
        {buttonContent}
      </motion.button>
    );
  }

  return (
    <Comp
      className={buttonClasses}
      onClick={handleClick}
      {...props}
    >
      {buttonContent}
    </Comp>
  );
};

export default Button;
