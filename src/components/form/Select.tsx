import { useState } from "react";
import { useThemeClasses } from "../../hooks/useThemeClasses";

interface Option {
  value: number;
  label: string;
}

interface SelectProps {
  options: Option[];
  placeholder?: string;
  onChange: (value: string) => void;
  className?: string;
  defaultValue?: string;
}

const Select: React.FC<SelectProps> = ({
  options,
  placeholder = "Select an option",
  onChange,
  className = "",
  defaultValue = "",
}) => {
  const themeClasses = useThemeClasses();
  const [selectedValue, setSelectedValue] = useState<string>(defaultValue);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (value: string) => {
    setSelectedValue(value);
    onChange(value);
    setIsOpen(false);
  };

  const selectedOption = options.find(option => option.value.toString() === selectedValue);

  return (
    <div className="relative">
      {/* Dropdown Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`h-11 w-full flex items-center justify-between rounded-lg border-2 px-4 py-2.5 text-sm ${themeClasses.input} ${themeClasses.cardBg} ${themeClasses.transition} focus:outline-none focus:ring-2 focus:ring-opacity-50 hover:shadow-md ${
          selectedValue
            ? "text-gray-800"
            : "text-gray-400"
        } ${className}`}
      >
        <span>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        
        {/* Dropdown Arrow */}
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={`${themeClasses.transition} ${isOpen ? 'transform rotate-180' : ''}`}
        >
          <path
            d="M4 6L8 10L12 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Dropdown Options */}
      {isOpen && (
        <div className={`absolute top-full left-0 right-0 mt-1 bg-white border-2 rounded-lg shadow-lg z-50 ${themeClasses.primaryBorder} ${themeClasses.transition}`}>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value.toString())}
              className={`w-full text-left px-4 py-3 text-sm text-gray-800 hover:${themeClasses.secondaryBg} ${themeClasses.transition} first:rounded-t-md last:rounded-b-md`}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
      
      {/* Overlay to close dropdown when clicking outside */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default Select;
