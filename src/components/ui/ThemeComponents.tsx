import React from 'react';
import { useThemeClasses, useThemeStyles } from '../../hooks/useThemeClasses';

// Example Dashboard Card Component using theme classes
export const ThemeCard: React.FC<{ 
  title: string; 
  children: React.ReactNode;
  className?: string;
}> = ({ title, children, className = '' }) => {
  const themeClasses = useThemeClasses();
  
  return (
    <div className={`
      p-6 rounded-lg shadow-md border
      ${themeClasses.cardBg} 
      ${themeClasses.primaryBorder} 
      ${themeClasses.transition}
      ${className}
    `}>
      <h3 className={`text-lg font-semibold mb-4 ${themeClasses.primaryText}`}>
        {title}
      </h3>
      {children}
    </div>
  );
};

// Example Dashboard Button Component
export const ThemeButton: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
}> = ({ children, onClick, variant = 'primary', className = '' }) => {
  const themeClasses = useThemeClasses();
  
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return themeClasses.primaryBtn;
      case 'secondary':
        return themeClasses.secondaryBtn;
      case 'outline':
        return `border ${themeClasses.outlineBtn}`;
      default:
        return themeClasses.primaryBtn;
    }
  };
  
  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-2 rounded-md font-medium
        ${getVariantClasses()}
        ${themeClasses.transition}
        ${className}
      `}
    >
      {children}
    </button>
  );
};

// Example Dashboard Header Component
export const ThemeHeader: React.FC<{
  title: string;
  children?: React.ReactNode;
}> = ({ title, children }) => {
  const themeClasses = useThemeClasses();
  
  return (
    <header className={`
      p-4 shadow-md
      ${themeClasses.headerBg}
      ${themeClasses.whiteText}
      ${themeClasses.transition}
    `}>
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold">{title}</h1>
        {children}
      </div>
    </header>
  );
};

// Example Sidebar Menu Item Component
export const ThemeSidebarItem: React.FC<{
  children: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
}> = ({ children, isActive = false, onClick }) => {
  const themeClasses = useThemeClasses();
  
  return (
    <div
      onClick={onClick}
      className={`
        p-3 rounded-md cursor-pointer
        ${isActive 
          ? `${themeClasses.primaryBg} ${themeClasses.whiteText}` 
          : `${themeClasses.whiteText} ${themeClasses.sidebarHover}`
        }
        ${themeClasses.transition}
      `}
    >
      {children}
    </div>
  );
};

// Example Form Input Component
export const ThemeInput: React.FC<{
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
}> = ({ type = 'text', placeholder, value, onChange, className = '' }) => {
  const themeClasses = useThemeClasses();
  
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`
        w-full px-3 py-2 border rounded-md
        ${themeClasses.input}
        ${themeClasses.transition}
        ${className}
      `}
    />
  );
};

// Example using CSS-in-JS with theme variables
export const ThemeCardWithInlineStyles: React.FC<{
  title: string;
  children: React.ReactNode;
}> = ({ title, children }) => {
  const themeStyles = useThemeStyles();
  
  return (
    <div 
      style={{
        ...themeStyles.card,
        padding: '1.5rem',
        borderRadius: '0.5rem',
        border: '1px solid',
        transition: 'all 0.3s ease'
      }}
    >
      <h3 
        style={{
          color: 'var(--primary-color)',
          fontSize: '1.125rem',
          fontWeight: '600',
          marginBottom: '1rem'
        }}
      >
        {title}
      </h3>
      {children}
    </div>
  );
};
