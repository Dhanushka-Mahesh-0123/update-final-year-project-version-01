import React from "react";
import { useThemeClasses } from "../../hooks/useThemeClasses";
import StatCard from "../ui/card/StatCard";
import {
  UserCircleIcon,
  UserIcon,
  GroupIcon,
  BoxIcon,
} from "../../assets/icons";

interface UserCounts {
  totalCountActive: number;
  totalCountInactive: number;
  employeeCountActive: number;
  employeeCountInactive: number;
  userCountActive: number;
  userCountInactive: number;
  supplierCountActive: number;
  supplierCountInactive: number;
}

interface StatisticsCardsProps {
  userCounts?: UserCounts;
}

export const StatisticsCards: React.FC<StatisticsCardsProps> = ({
  userCounts = {
    totalCountActive: 65,
    totalCountInactive: 23,
    employeeCountActive: 54,
    employeeCountInactive: 3,
    userCountActive: 13,
    userCountInactive: 2,
    supplierCountActive: 11,
    supplierCountInactive: 0,
  },
}) => {
  const themeClasses = useThemeClasses();

  return (
    <div className={`${themeClasses.transition}`}>
      {/* Statistics Header */}
      <div className="mb-6">
        <h2
          className={`text-2xl font-bold ${themeClasses.grayText} dark:text-white mb-2`}
        >
          Account Statistics
        </h2>
        <p className={`${themeClasses.mutedText} dark:text-gray-400`}>
          Overview of all account types and their current status
        </p>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Users"
          activeCount={userCounts.totalCountActive}
          inactiveCount={userCounts.totalCountInactive}
          color="primary"
          icon={<UserCircleIcon />}
        />

        <StatCard
          title="Employees"
          activeCount={userCounts.employeeCountActive}
          inactiveCount={userCounts.employeeCountInactive}
          color="secondary"
          icon={<GroupIcon />}
        />

        <StatCard
          title="System Users"
          activeCount={userCounts.userCountActive}
          inactiveCount={userCounts.userCountInactive}
          color="blue"
          icon={<UserIcon />}
        />

        <StatCard
          title="Suppliers"
          activeCount={userCounts.supplierCountActive}
          inactiveCount={userCounts.supplierCountInactive}
          color="purple"
          icon={<BoxIcon />}
        />
      </div>
    </div>
  );
};
