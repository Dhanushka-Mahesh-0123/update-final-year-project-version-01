# Theme System Guide

## Overview
This project uses a comprehensive theme system that allows switching between Pink and Green themes. All dashboard components should automatically change colors when the theme is toggled.

## How It Works

### 1. Theme Context
The `ThemeContext` provides:
- Current theme state (`pink` or `green`)
- `toggleTheme()` function to switch themes
- Automatic CSS custom properties updates
- localStorage persistence

### 2. CSS Custom Properties
When theme changes, these CSS variables are automatically updated:
```css
--primary-color        /* Main theme color (pink-500 or emerald-500) */
--primary-hover        /* Hover state color */
--secondary-color      /* Light background color */
--background-main      /* Main background */
--background-secondary /* Secondary background */
--sidebar-bg          /* Sidebar background */
--header-bg           /* Header background */
--card-bg            /* Card background */
--border-color       /* Border color */
--text-primary       /* Primary text color */
--button-primary     /* Primary button color */
/* ... and many more */
```

### 3. Theme Hooks
Use these hooks in your components:

#### `useTheme()`
```tsx
import { useTheme } from '../contexts/ThemeContext';

const { theme, toggleTheme } = useTheme();
```

#### `useThemeClasses()`
```tsx
import { useThemeClasses } from '../hooks/useThemeClasses';

const themeClasses = useThemeClasses();
// Returns object with theme-specific Tailwind classes
```

#### `useThemeStyles()`
```tsx
import { useThemeStyles } from '../hooks/useThemeClasses';

const themeStyles = useThemeStyles();
// Returns object with CSS-in-JS styles using CSS variables
```

## Usage Examples

### 1. Using Theme Classes (Recommended)
```tsx
import { useThemeClasses } from '../hooks/useThemeClasses';

const MyComponent = () => {
  const themeClasses = useThemeClasses();
  
  return (
    <div className={`
      p-6 rounded-lg
      ${themeClasses.cardBg}
      ${themeClasses.primaryBorder}
      ${themeClasses.transition}
    `}>
      <h2 className={themeClasses.primaryText}>Title</h2>
      <button className={themeClasses.primaryBtn}>
        Click me
      </button>
    </div>
  );
};
```

### 2. Using CSS Classes with Theme Variables
```tsx
const MyComponent = () => (
  <div className="theme-card theme-transition">
    <h2 className="theme-text-primary">Title</h2>
    <button className="theme-button-primary">Click me</button>
  </div>
);
```

### 3. Using Inline Styles with CSS Variables
```tsx
const MyComponent = () => (
  <div style={{
    backgroundColor: 'var(--card-bg)',
    borderColor: 'var(--border-color)',
    transition: 'all 0.3s ease'
  }}>
    <h2 style={{ color: 'var(--primary-color)' }}>Title</h2>
  </div>
);
```

## Available Theme Classes

### Background Classes
- `primaryBg` - Main theme background
- `secondaryBg` - Light theme background  
- `cardBg` - Card background (white)
- `headerBg` - Header background
- `sidebarBg` - Sidebar background

### Text Classes
- `primaryText` - Primary theme text color
- `whiteText` - White text
- `grayText` - Gray text
- `mutedText` - Muted/secondary text

### Button Classes
- `primaryBtn` - Primary button (colored background)
- `secondaryBtn` - Secondary button (light background)
- `outlineBtn` - Outline button (border only)

### Border Classes
- `primaryBorder` - Primary theme border
- `lightBorder` - Light theme border
- `focusBorder` - Focus state border

### Other Classes
- `transition` - Smooth transition for theme changes
- `input` - Themed input styles

## CSS Classes for Direct Use

These classes can be used directly in JSX without hooks:

```css
.theme-primary          /* Primary background */
.theme-secondary        /* Secondary background */
.theme-card            /* Card styling */
.theme-header          /* Header styling */
.theme-sidebar         /* Sidebar styling */
.theme-button-primary  /* Primary button */
.theme-button-secondary /* Secondary button */
.theme-input           /* Input styling */
.theme-text-primary    /* Primary text color */
.theme-border          /* Theme border */
.theme-background      /* Theme background */
.theme-transition      /* Smooth transitions */
```

## Converting Existing Components

### Before (Static colors):
```tsx
<div className="bg-pink-500 text-white border-pink-300">
  <h2 className="text-pink-600">Title</h2>
</div>
```

### After (Theme-responsive):
```tsx
import { useThemeClasses } from '../hooks/useThemeClasses';

const themeClasses = useThemeClasses();

<div className={`
  ${themeClasses.primaryBg} 
  ${themeClasses.whiteText} 
  ${themeClasses.primaryBorder}
  ${themeClasses.transition}
`}>
  <h2 className={themeClasses.primaryText}>Title</h2>
</div>
```

## Best Practices

1. **Always use theme classes** instead of hardcoded colors
2. **Add transitions** for smooth theme switching
3. **Test both themes** to ensure proper contrast
4. **Use semantic naming** (primary, secondary, etc.)
5. **Prefer hooks over CSS classes** for better TypeScript support

## Troubleshooting

### Colors not changing?
1. Make sure component uses theme classes or CSS variables
2. Check if CSS custom properties are being set
3. Ensure component re-renders when theme changes

### Missing transitions?
Add `${themeClasses.transition}` or `theme-transition` class

### TypeScript errors?
Make sure to import hooks from correct path:
```tsx
import { useThemeClasses } from '../hooks/useThemeClasses';
```

## Example Components
Check `/src/components/ui/ThemeComponents.tsx` for ready-to-use themed components.
