import React from 'react';
import { useThemeClasses } from '../../../hooks/useThemeClasses';
import { useTheme } from '../../../contexts/ThemeContext';

interface StatCardProps {
  title: string;
  activeCount: number;
  inactiveCount: number;
  color: 'primary' | 'secondary' | 'blue' | 'purple' | 'yellow' | 'red' | 'green' | 'pink';
  icon?: React.ReactNode;
  loading?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  activeCount,
  inactiveCount,
  color,
  icon,
  loading = false,
}) => {
  const themeClasses = useThemeClasses();
  const { theme } = useTheme();

  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return {
          text: themeClasses.primaryText,
          bg: themeClasses.lightBg,
          icon: theme === 'pink' ? 'text-pink-500' : 'text-emerald-500',
          gradient: theme === 'pink' 
            ? 'from-pink-50 to-pink-100 dark:from-pink-900/10 dark:to-pink-900/20' 
            : 'from-emerald-50 to-emerald-100 dark:from-emerald-900/10 dark:to-emerald-900/20',
          border: themeClasses.lightBorder,
        };
      case 'secondary':
        return {
          text: theme === 'pink' ? 'text-pink-400 dark:text-pink-300' : 'text-emerald-400 dark:text-emerald-300',
          bg: theme === 'pink' ? 'bg-pink-50 dark:bg-pink-900/10' : 'bg-emerald-50 dark:bg-emerald-900/10',
          icon: theme === 'pink' ? 'text-pink-400' : 'text-emerald-400',
          gradient: theme === 'pink' 
            ? 'from-pink-25 to-pink-50 dark:from-pink-900/5 dark:to-pink-900/10' 
            : 'from-emerald-25 to-emerald-50 dark:from-emerald-900/5 dark:to-emerald-900/10',
          border: theme === 'pink' ? 'border-pink-100 dark:border-pink-800' : 'border-emerald-100 dark:border-emerald-800',
        };
      case 'blue':
        return {
          text: 'text-blue-600 dark:text-blue-400',
          bg: 'bg-blue-100 dark:bg-blue-900/20',
          icon: 'text-blue-500',
          gradient: 'from-blue-50 to-blue-100 dark:from-blue-900/10 dark:to-blue-900/20',
          border: 'border-blue-200 dark:border-blue-800',
        };
      case 'purple':
        return {
          text: 'text-purple-600 dark:text-purple-400',
          bg: 'bg-purple-100 dark:bg-purple-900/20',
          icon: 'text-purple-500',
          gradient: 'from-purple-50 to-purple-100 dark:from-purple-900/10 dark:to-purple-900/20',
          border: 'border-purple-200 dark:border-purple-800',
        };
      case 'yellow':
        return {
          text: 'text-yellow-600 dark:text-yellow-400',
          bg: 'bg-yellow-100 dark:bg-yellow-900/20',
          icon: 'text-yellow-500',
          gradient: 'from-yellow-50 to-yellow-100 dark:from-yellow-900/10 dark:to-yellow-900/20',
          border: 'border-yellow-200 dark:border-yellow-800',
        };
      case 'red':
        return {
          text: 'text-red-600 dark:text-red-400',
          bg: 'bg-red-100 dark:bg-red-900/20',
          icon: 'text-red-500',
          gradient: 'from-red-50 to-red-100 dark:from-red-900/10 dark:to-red-900/20',
          border: 'border-red-200 dark:border-red-800',
        };
      case 'green':
        return {
          text: 'text-green-600 dark:text-green-400',
          bg: 'bg-green-100 dark:bg-green-900/20',
          icon: 'text-green-500',
          gradient: 'from-green-50 to-green-100 dark:from-green-900/10 dark:to-green-900/20',
          border: 'border-green-200 dark:border-green-800',
        };
      case 'pink':
        return {
          text: 'text-pink-600 dark:text-pink-400',
          bg: 'bg-pink-100 dark:bg-pink-900/20',
          icon: 'text-pink-500',
          gradient: 'from-pink-50 to-pink-100 dark:from-pink-900/10 dark:to-pink-900/20',
          border: 'border-pink-200 dark:border-pink-800',
        };
      default:
        return {
          text: themeClasses.grayText + ' dark:text-gray-400',
          bg: 'bg-gray-100 dark:bg-gray-900/20',
          icon: 'text-gray-500',
          gradient: 'from-gray-50 to-gray-100 dark:from-gray-900/10 dark:to-gray-900/20',
          border: 'border-gray-200 dark:border-gray-800',
        };
    }
  };

  const colorClasses = getColorClasses(color);
  const totalCount = activeCount + inactiveCount;
  const activePercentage = totalCount > 0 ? (activeCount / totalCount) * 100 : 0;

  if (loading) {
    return (
      <div className={`
        ${themeClasses.cardBg} 
        dark:bg-gray-800 
        p-6 
        rounded-xl 
        shadow-lg 
        border 
        border-gray-200 
        dark:border-gray-700 
        ${themeClasses.transition}
        animate-pulse
      `}>
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
          <div className="text-right space-y-2">
            <div className="w-12 h-8 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="w-8 h-3 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        </div>
        <div className="space-y-3">
          <div className="w-20 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
          <div className="flex space-x-4">
            <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
            <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
          <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`
      group
      ${themeClasses.cardBg} 
      dark:bg-gray-800 
      p-6 
      rounded-xl 
      shadow-lg 
      border 
      ${colorClasses.border}
      ${themeClasses.transition}
      hover:shadow-xl
      transform hover:-translate-y-1
      bg-gradient-to-br ${colorClasses.gradient}
      cursor-pointer
      overflow-hidden
      relative
    `}>
      {/* Background decoration */}
      <div className={`
        absolute top-0 right-0 w-20 h-20 
        ${colorClasses.bg} 
        rounded-full 
        transform translate-x-8 -translate-y-8 
        opacity-30 
        group-hover:scale-110
        ${themeClasses.transition}
      `}></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className={`
            inline-flex 
            items-center 
            justify-center 
            w-12 h-12 
            rounded-lg 
            ${colorClasses.bg}
            group-hover:scale-110
            ${themeClasses.transition}
          `}>
            {icon && (
              <div className={`w-6 h-6 ${colorClasses.icon}`}>
                {icon}
              </div>
            )}
          </div>
          <div className="text-right">
            <div className={`text-3xl font-bold ${colorClasses.text} group-hover:scale-105 ${themeClasses.transition}`}>
              {totalCount.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              Total Accounts
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
              {title}
            </span>
            <span className={`text-xs px-2 py-1 rounded-full font-medium ${colorClasses.bg} ${colorClasses.text}`}>
              {activePercentage.toFixed(0)}% Active
            </span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-1">
                <div className={`w-3 h-3 rounded-full shadow-sm ${
                  theme === 'pink' ? 'bg-pink-500' : 'bg-emerald-500'
                }`}></div>
                <span className={`text-sm font-bold ${
                  theme === 'pink' ? 'text-pink-600 dark:text-pink-400' : 'text-emerald-600 dark:text-emerald-400'
                }`}>
                  {activeCount.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Active
                </span>
              </div>
              
              <div className="w-px h-4 bg-gray-300 dark:bg-gray-600"></div>
              
              <div className="flex items-center space-x-1">
                <div className="w-3 h-3 bg-red-500 rounded-full shadow-sm"></div>
                <span className="text-sm font-bold text-red-600 dark:text-red-400">
                  {inactiveCount.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  Inactive
                </span>
              </div>
            </div>
          </div>

          {/* Enhanced Progress bar with theme colors */}
          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
              <span className="font-medium">Activity Status</span>
              <span className="font-bold">{activePercentage.toFixed(1)}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
              <div 
                className={`
                  h-2 rounded-full transition-all duration-1000 ease-out
                  ${theme === 'pink' 
                    ? 'bg-gradient-to-r from-pink-400 to-pink-600' 
                    : 'bg-gradient-to-r from-emerald-400 to-emerald-600'
                  }
                  shadow-sm
                  group-hover:shadow-md
                `}
                style={{ 
                  width: `${activePercentage}%`,
                  transition: 'width 1s ease-out'
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatCard;
