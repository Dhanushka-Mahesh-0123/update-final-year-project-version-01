import { Search } from "lucide-react";
import { useState } from "react";
import { ACCOUNT_TYPES, STATUSES } from "../../service/OtherService";
import { useThemeClasses } from "../../hooks/useThemeClasses";
import Select from "../form/Select";
import Input from "../form/input/InputField";
import Label from "../form/Label";

interface FiltersAndControlProps {
  onSearchChange?: (searchTerm: string) => void;
  onAccountTypeChange?: (accountType: string) => void;
  onStatusChange?: (status: string) => void;
}

const FiltersAndControl: React.FC<FiltersAndControlProps> = ({
  onSearchChange,
  onAccountTypeChange,
  onStatusChange,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [accountTypeFilter, setAccountTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const themeClasses = useThemeClasses();

  // Transform ACCOUNT_TYPES to match Select component's expected format (number values)
  const accountTypeOptions = [
    { value: 0, label: "All Account Types" },
    ...ACCOUNT_TYPES.map(type => ({
      value: type.key,
      label: type.label
    }))
  ];

  // Transform STATUSES to match Select component's expected format (number values)
  const statusOptions = [
    { value: 0, label: "All Status" },
    ...STATUSES.map(status => ({
      value: status.key,
      label: status.label
    }))
  ];

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange?.(value);
  };

  const handleAccountTypeChange = (value: string) => {
    setAccountTypeFilter(value);
    onAccountTypeChange?.(value);
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value);
    onStatusChange?.(value);
  };


  return (
    <div className={`p-6 ${themeClasses.cardBg} rounded-lg shadow-sm border border-gray-200`}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Search Field */}
        <div className="space-y-2">
          <Label htmlFor="search">Search Accounts</Label>
          <div className="relative">
            <Search 
              size={18} 
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${themeClasses.mutedText}`} 
            />
            <Input
              id="search"
              type="text"
              placeholder="Search by name, email..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="pl-10"
            />
          </div>
        </div>

        {/* Account Type Filter */}
        <div className="space-y-2">
          <Label htmlFor="accountType">Account Type</Label>
          <Select
            defaultValue={accountTypeFilter}
            options={accountTypeOptions}
            onChange={handleAccountTypeChange}
            placeholder="Select account type"
          />
        </div>

        {/* Status Filter */}
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select
            defaultValue={statusFilter}
            options={statusOptions}
            onChange={handleStatusChange}
            placeholder="Select status"
          />
        </div>
      </div>
    </div>
  );
};

export default FiltersAndControl;
