import { useTheme } from '../contexts/ThemeContext';

export const useThemeClasses = () => {
  const { theme } = useTheme();
  
  return {
    // Background classes
    primaryBg: theme === 'pink' ? 'bg-pink-500' : 'bg-emerald-500',
    primaryBgHover: theme === 'pink' ? 'hover:bg-pink-600' : 'hover:bg-emerald-600',
    secondaryBg: theme === 'pink' ? 'bg-pink-50' : 'bg-emerald-50',
    lightBg: theme === 'pink' ? 'bg-pink-100' : 'bg-emerald-100',
    cardBg: 'bg-white',
    headerBg: theme === 'pink' ? 'bg-pink-500' : 'bg-emerald-500',
    sidebarBg: theme === 'pink' ? 'bg-pink-500' : 'bg-emerald-500',
    sidebarHover: theme === 'pink' ? 'hover:bg-pink-600' : 'hover:bg-emerald-600',
    
    // Text classes
    primaryText: theme === 'pink' ? 'text-pink-600' : 'text-emerald-600',
    primaryTextDark: theme === 'pink' ? 'text-pink-700' : 'text-emerald-700',
    whiteText: 'text-white',
    grayText: 'text-gray-800',
    mutedText: 'text-gray-500',
    
    // Button classes
    primaryBtn: theme === 'pink' 
      ? 'bg-pink-500 hover:bg-pink-600 text-white focus:ring-pink-500' 
      : 'bg-emerald-500 hover:bg-emerald-600 text-white focus:ring-emerald-500',
    secondaryBtn: theme === 'pink' 
      ? 'bg-pink-100 hover:bg-pink-200 text-pink-700' 
      : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-700',
    outlineBtn: theme === 'pink' 
      ? 'border-pink-500 text-pink-500 hover:bg-pink-50' 
      : 'border-emerald-500 text-emerald-500 hover:bg-emerald-50',
      
    // Border classes
    primaryBorder: theme === 'pink' ? 'border-pink-300' : 'border-emerald-300',
    lightBorder: theme === 'pink' ? 'border-pink-200' : 'border-emerald-200',
    focusBorder: theme === 'pink' ? 'focus:border-pink-500' : 'focus:border-emerald-500',
    
    // Form input classes
    input: theme === 'pink' 
      ? 'border-pink-200 focus:border-pink-500 focus:ring-pink-500' 
      : 'border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500',
    
    // Status classes
    successBg: 'bg-emerald-100',
    successText: 'text-emerald-700',
    warningBg: 'bg-amber-100',
    warningText: 'text-amber-700',
    errorBg: 'bg-red-100',
    errorText: 'text-red-700',
    
    // Common transition
    transition: 'transition-colors duration-300 ease-in-out',
    
    // Utility classes for direct CSS variable usage
    cssVars: {
      primaryColor: 'var(--primary-color)',
      primaryHover: 'var(--primary-hover)',
      secondaryColor: 'var(--secondary-color)',
      backgroundColor: 'var(--background-secondary)',
      borderColor: 'var(--border-color)',
      textPrimary: 'var(--text-primary)',
    }
  };
};

// CSS-in-JS helper for inline styles using CSS variables
export const useThemeStyles = () => {
  return {
    primaryButton: {
      backgroundColor: 'var(--primary-color)',
      color: 'var(--text-white)',
      borderColor: 'var(--primary-color)',
    },
    secondaryButton: {
      backgroundColor: 'var(--secondary-color)',
      color: 'var(--primary-color)',
      borderColor: 'var(--border-color)',
    },
    card: {
      backgroundColor: 'var(--card-bg)',
      borderColor: 'var(--border-color)',
    },
    header: {
      backgroundColor: 'var(--header-bg)',
      color: 'var(--text-white)',
    },
    sidebar: {
      backgroundColor: 'var(--sidebar-bg)',
      color: 'var(--text-white)',
    },
    input: {
      borderColor: 'var(--input-border)',
    },
    inputFocus: {
      borderColor: 'var(--input-focus)',
      boxShadow: `0 0 0 1px var(--input-focus)`,
    }
  };
};
