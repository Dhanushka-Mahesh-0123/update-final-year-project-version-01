import { useTheme } from "../../contexts/ThemeContext";

export const ThemeToggleButton: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center justify-center text-pink-text transition-colors bg-pink-primary border border-pink-border rounded-full hover:bg-pink-hover h-11 w-11 pink:bg-pink-primary pink:text-pink-text pink:border-pink-border pink:hover:bg-pink-hover green:bg-green-primary green:text-green-text green:border-green-border green:hover:bg-green-hover"
    >
      {/* Pink theme icon (heart/flower) */}
      <svg
        className={`${theme === "pink" ? "block" : "hidden"}`}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 21.35L10.55 20.03C5.4 15.36 2 12.28 2 8.5C2 5.42 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.09C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.42 22 8.5C22 12.28 18.6 15.36 13.45 20.04L12 21.35Z"
          fill="currentColor"
        />
      </svg>
      
      {/* Green theme icon (leaf) */}
      <svg
        className={`${theme === "green" ? "block" : "hidden"}`}
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17 5.75,17C7.75,17 10,15.5 10,13.5L17,8Z"
          fill="currentColor"
        />
      </svg>
    </button>
  );
};
