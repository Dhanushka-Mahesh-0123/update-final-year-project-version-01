type BadgeVariant = "light" | "solid";
type BadgeSize = "sm" | "md";
type BadgeColor =
  | "primary"
  | "success"
  | "error"
  | "warning"
  | "info"
  | "light"
  | "dark";

interface BadgeProps {
  variant?: BadgeVariant; // Light or solid variant
  size?: BadgeSize; // Badge size
  color?: BadgeColor; // Badge color
  startIcon?: React.ReactNode; // Icon at the start
  endIcon?: React.ReactNode; // Icon at the end
  children: React.ReactNode; // Badge content
}

const Badge: React.FC<BadgeProps> = ({
  variant = "light",
  color = "primary",
  size = "md",
  startIcon,
  endIcon,
  children,
}) => {
  const baseStyles =
    "inline-flex items-center px-2.5 py-0.5 justify-center gap-1 rounded-full font-medium";

  // Define size styles
  const sizeStyles = {
    sm: "text-theme-xs", // Smaller padding and font size
    md: "text-sm", // Default padding and font size
  };

  // Define color styles for variants
  const variants = {
    light: {
      primary:
        "bg-pink-border text-pink-secondary pink:bg-pink-border pink:text-pink-secondary green:bg-green-border green:text-green-secondary",
      success:
        "bg-success-50 text-success-600 pink:bg-success-50 pink:text-success-600 green:bg-success-50 green:text-success-600",
      error:
        "bg-error-50 text-error-600 pink:bg-error-50 pink:text-error-600 green:bg-error-50 green:text-error-600",
      warning:
        "bg-warning-50 text-warning-600 pink:bg-warning-50 pink:text-warning-600 green:bg-warning-50 green:text-warning-600",
      info: "bg-blue-light-50 text-blue-light-500 pink:bg-blue-light-50 pink:text-blue-light-500 green:bg-blue-light-50 green:text-blue-light-500",
      light: "bg-pink-hover text-pink-text pink:bg-pink-hover pink:text-pink-text green:bg-green-hover green:text-green-text",
      dark: "bg-pink-text text-white pink:bg-pink-text pink:text-white green:bg-green-text green:text-white",
    },
    solid: {
      primary: "bg-pink-secondary text-white pink:bg-pink-secondary pink:text-white green:bg-green-secondary green:text-white",
      success: "bg-success-500 text-white pink:text-white green:text-white",
      error: "bg-error-500 text-white pink:text-white green:text-white",
      warning: "bg-warning-500 text-white pink:text-white green:text-white",
      info: "bg-blue-light-500 text-white pink:text-white green:text-white",
      light: "bg-pink-text-light text-white pink:bg-pink-text-light pink:text-white green:bg-green-text-light green:text-white",
      dark: "bg-pink-text text-white pink:bg-pink-text pink:text-white green:bg-green-text green:text-white",
    },
  };

  // Get styles based on size and color variant
  const sizeClass = sizeStyles[size];
  const colorStyles = variants[variant][color];

  return (
    <span className={`${baseStyles} ${sizeClass} ${colorStyles}`}>
      {startIcon && <span className="mr-1">{startIcon}</span>}
      {children}
      {endIcon && <span className="ml-1">{endIcon}</span>}
    </span>
  );
};

export default Badge;
