"use client";

import type React from "react";
import { createContext, useState, useContext, useEffect } from "react";

type Theme = "pink" | "green";

type ThemeContextType = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [theme, setTheme] = useState<Theme>("pink");
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    // This code will only run on the client side
    const savedTheme = localStorage.getItem("theme") as Theme | null;
    const initialTheme = savedTheme && (savedTheme === "pink" || savedTheme === "green") ? savedTheme : "pink"; // Default to pink theme

    setTheme(initialTheme);
    setIsInitialized(true);
  }, []);

  useEffect(() => {
    if (isInitialized) {
      localStorage.setItem("theme", theme);
      // Remove all theme classes first
      document.documentElement.classList.remove("pink", "green");
      
      // Add the current theme class
      document.documentElement.classList.add(theme);
      
      // Set CSS custom properties for comprehensive theme support
      const root = document.documentElement;
      
      if (theme === "pink") {
        // Pink theme colors
        root.style.setProperty('--primary-color', '#ec4899'); // pink-500
        root.style.setProperty('--primary-hover', '#db2777'); // pink-600
        root.style.setProperty('--primary-light', '#f9a8d4'); // pink-300
        root.style.setProperty('--primary-dark', '#be185d'); // pink-700
        root.style.setProperty('--secondary-color', '#fdf2f8'); // pink-50
        root.style.setProperty('--accent-color', '#f472b6'); // pink-400
        root.style.setProperty('--background-main', '#fefcfe'); // almost white with pink tint
        root.style.setProperty('--background-secondary', '#fdf2f8'); // pink-50
        root.style.setProperty('--sidebar-bg', '#ec4899'); // pink-500
        root.style.setProperty('--sidebar-hover', '#db2777'); // pink-600
        root.style.setProperty('--header-bg', '#ec4899'); // pink-500
        root.style.setProperty('--card-bg', '#ffffff');
        root.style.setProperty('--border-color', '#f9a8d4'); // pink-300
        root.style.setProperty('--text-primary', '#1f2937'); // gray-800
        root.style.setProperty('--text-secondary', '#6b7280'); // gray-500
        root.style.setProperty('--text-white', '#ffffff');
        root.style.setProperty('--button-primary', '#ec4899');
        root.style.setProperty('--button-primary-hover', '#db2777');
        root.style.setProperty('--button-secondary', '#f9a8d4');
        root.style.setProperty('--status-success', '#10b981'); // emerald-500
        root.style.setProperty('--status-warning', '#f59e0b'); // amber-500
        root.style.setProperty('--status-error', '#ef4444'); // red-500
        root.style.setProperty('--input-border', '#f9a8d4');
        root.style.setProperty('--input-focus', '#ec4899');
      } else {
        // Green theme colors
        root.style.setProperty('--primary-color', '#10b981'); // emerald-500
        root.style.setProperty('--primary-hover', '#059669'); // emerald-600
        root.style.setProperty('--primary-light', '#6ee7b7'); // emerald-300
        root.style.setProperty('--primary-dark', '#047857'); // emerald-700
        root.style.setProperty('--secondary-color', '#ecfdf5'); // emerald-50
        root.style.setProperty('--accent-color', '#34d399'); // emerald-400
        root.style.setProperty('--background-main', '#fefffe'); // almost white with green tint
        root.style.setProperty('--background-secondary', '#ecfdf5'); // emerald-50
        root.style.setProperty('--sidebar-bg', '#10b981'); // emerald-500
        root.style.setProperty('--sidebar-hover', '#059669'); // emerald-600
        root.style.setProperty('--header-bg', '#10b981'); // emerald-500
        root.style.setProperty('--card-bg', '#ffffff');
        root.style.setProperty('--border-color', '#6ee7b7'); // emerald-300
        root.style.setProperty('--text-primary', '#1f2937'); // gray-800
        root.style.setProperty('--text-secondary', '#6b7280'); // gray-500
        root.style.setProperty('--text-white', '#ffffff');
        root.style.setProperty('--button-primary', '#10b981');
        root.style.setProperty('--button-primary-hover', '#059669');
        root.style.setProperty('--button-secondary', '#6ee7b7');
        root.style.setProperty('--status-success', '#10b981'); // emerald-500
        root.style.setProperty('--status-warning', '#f59e0b'); // amber-500
        root.style.setProperty('--status-error', '#ef4444'); // red-500
        root.style.setProperty('--input-border', '#6ee7b7');
        root.style.setProperty('--input-focus', '#10b981');
      }
    }
  }, [theme, isInitialized]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "pink" ? "green" : "pink"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
