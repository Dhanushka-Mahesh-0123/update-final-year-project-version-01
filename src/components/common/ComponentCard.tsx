import React from "react";
import { useThemeClasses } from "../../hooks/useThemeClasses";

interface ComponentCardProps {
  title: string;
  children: React.ReactNode;
  className?: string; // Additional custom classes for styling
  desc?: string; // Description text
}

const ComponentCard: React.FC<ComponentCardProps> = ({
  title,
  children,
  className = "",
  desc = "",
}) => {
  const themeClasses = useThemeClasses();

  return (
    <div
      className={`
        rounded-2xl border
       ${themeClasses.secondaryBg}
        ${themeClasses.primaryBorder}
        ${themeClasses.transition}
        ${className}
      `}
    >
      {/* Card Header */}
      <div className="px-6 py-5">
        <h3 className={`
          text-base font-medium
          ${themeClasses.grayText}
        `}>
          {title}
        </h3>
        {desc && (
          <p className={`
            mt-1 text-sm
            ${themeClasses.mutedText}
          `}>
            {desc}
          </p>
        )}
      </div>

      {/* Card Body */}
      <div className={`
        p-4 border-t sm:p-6
        ${themeClasses.lightBorder}
      `}>
        <div className="space-y-6">{children}</div>
      </div>
    </div>
  );
};

export default ComponentCard;
