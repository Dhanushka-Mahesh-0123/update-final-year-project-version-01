import Input from "../form/input/InputField";
import Label from "../form/Label";
import Select from "../form/Select";
import ComponentCard from "../common/ComponentCard";
import { useState } from "react";
import Switch from "../form/switch/Switch";
import { EnvelopeIcon } from "../../assets/icons";
import { useThemeClasses } from "../../hooks/useThemeClasses";
import FileInput from "../form/input/FileInput";
import { ACCOUNT_TYPES } from "../../service/OtherService";
import { UserService } from "../../service/UsersService";
import { SupplierService } from "../../service/SupplierService";
import { EmployeeService } from "../../service/EmployeeService";
import type { FormDataType, User, Employee, Supplier } from "../../types/Users";
import EmployeeAccount from "./account-type/EmployeeAccount";
import UserAccount from "./account-type/UserAccount";
import SupplierAccount from "./account-type/SupplierAccount";
// import { u } from "framer-motion/client";

export default function AccountCreateForm() {
  const themeClasses = useThemeClasses();
  const [userType, setUserType] = useState<number | undefined>();
  const [isUpdateMode, setIsUpdateMode] = useState(false);
  const [suggestions, setSuggestions] = useState<
    (User | Employee | Supplier)[]
  >([]);
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [formErrors, setFormErrors] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  const [formData, setFormData] = useState<FormDataType>({
    name: "",
    email: "",
    phone: "",
    status: true,
    image: null,
    hireDate: "",
    salary: "",
    role: "",
    employeeId: "",
    username: "",
    password: "",
    companyName: "",
    supplyIngredients: "",
    address: "",
    city: "",
    state: "",
    branchId: undefined,
  });

  const userTypeOptions = ACCOUNT_TYPES.map((role) => ({
    value: role.key, // numeric key used as value
    label: role.label, // display text
  }));

  const handleUserTypeChange = (value: string) => {
    const numericValue = parseInt(value);
    setUserType(numericValue);
    setIsUpdateMode(false);
    setSelectedUserId(null);
    // Reset form when changing user type
    clearFormData();
  };

  const handleInputChange = async (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));

    // Only show suggestions when typing in "name"
    if (field === "name" && userType && value.length > 0) {
      let usersList: (User | Employee | Supplier)[] = [];

      try {
        switch (
          userType // safer than using ACCOUNT_TYPES[index]
        ) {
          case ACCOUNT_TYPES[0].key: // Employee
            usersList = await EmployeeService.employeeList();
            break;
          case ACCOUNT_TYPES[1].key: // User
            usersList = await UserService.userList();
            break;
          case ACCOUNT_TYPES[2].key: // Supplier
            usersList = await SupplierService.supplierList();
            break;
          default:
            usersList = [];
        }

        // Filter results
        const filtered = usersList.filter((user) =>
          user.name?.toLowerCase().includes(value.toLowerCase())
        );

        setSuggestions(filtered);
        setShowSuggestions(filtered.length > 0);
      } catch (error) {
        console.error("Error fetching user list:", error);
        setSuggestions([]);
        setShowSuggestions(false);
      }
    } else if (field === "name") {
      setShowSuggestions(false);
    } else if (field === "email" && userType && value.length > 0) {
      if (!validateEmail(formData.email)) {
        return;
      }
    } else if (field === "phone" && userType && value.length > 0) {
      if (!validatePhone(formData.phone)) {
        return;
      }
    }
  };

  const handleSuggestionClick = (user: User | Employee | Supplier) => {
    // Map the selected user data to form data based on user type
    if (userType === ACCOUNT_TYPES[0].key) {
      // Employee
      const employee = user as Employee;
      setFormData({
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
        status: employee.status,
        image: employee.image || null,
        address: employee.address || "",
        city: employee.city || "",
        state: employee.state || "",
        branchId: employee.branchId || undefined,
        hireDate: employee.hireDate || "",
        salary: employee.salary?.toString() || "",
      });
    } else if (userType === ACCOUNT_TYPES[1].key) {
      // User
      const userData = user as User;
      setFormData({
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        status: userData.status,
        image: userData.image || null,
        role: userData.role?.toString() || "",
        employeeId: userData.employeeId || "",
        username: userData.username || "",
        password: userData.password || "",
      });
    } else if (userType === ACCOUNT_TYPES[2].key) {
      // Supplier
      const supplier = user as Supplier;
      setFormData({
        name: supplier.name,
        email: supplier.email,
        phone: supplier.phone,
        status: supplier.status,
        image: supplier.image || null,
        address: supplier.address || "",
        city: supplier.city || "",
        state: supplier.state || "",
        companyName: supplier.companyName || "",
        // supplyIngredients: Array.isArray(supplier.supplyIngredients)
        //   ? supplier.supplyIngredients.join(", ")
        //   : supplier.supplyIngredients || ""
      });
    }

    setShowSuggestions(false);
    setIsUpdateMode(true);
    setSelectedUserId(user.id);
  };

  const handleSwitchChange = (checked: boolean) => {
    setFormData((prev) => ({ ...prev, status: checked }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setFormData((prev) => ({ ...prev, image: file }));
  };

  const clearFormData = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      status: true,
      image: null,
      hireDate: "",
      salary: "",
      role: "",
      employeeId: "",
      username: "",
      password: "",
      companyName: "",
      supplyIngredients: "",
      address: "",
      city: "",
      state: "",
      branchId: undefined,
    });
  };

  const handleCancel = () => {
    clearFormData();
    setUserType(undefined);
    setIsUpdateMode(false);
    setShowSuggestions(false);
    setSelectedUserId(null);
    setPhoneError("");
    setEmailError("");
    setFormErrors("");
  };

  const validatePhone = (phone: string) => {
    const val = phone.trim();

    if (!val) {
      setPhoneError("Phone number is required");
      return false;
    }

    if (!/^[0-8]{8}$/.test(val)) {
      setPhoneError("Phone number must be exactly 9 digits");
      return false;
    }

    if (!val.startsWith("7")) {
      setPhoneError("Phone number must start with 7");
      return false;
    }

    const validPrefixes = [
      "70",
      "71",
      "72",
      "73",
      "74",
      "75",
      "76",
      "77",
      "78",
    ];
    if (!validPrefixes.includes(val.substring(0, 2))) {
      setPhoneError("Please enter a valid Sri Lankan mobile number");
      return false;
    }

    setPhoneError("");
    return true;
  };

  // Validate Email
  const validateEmail = (email: string) => {
    const val = email.trim();

    if (!val) {
      setEmailError("Email is required");
      return false;
    }

    // Simple RFC 5322-based regex (covers most real emails)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
      setEmailError("Please enter a valid email address");
      return false;
    }

    setEmailError("");
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!userType) {
      alert("Please select an account type");
      return;
    }
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      formData.image === null
    ) {
      setFormErrors("Please fill in all required fields");
      return;
    }

    try {
      if (isUpdateMode && selectedUserId) {
        // Update existing account
        switch (userType) {
          case ACCOUNT_TYPES[0].key: // Employee
            if (
              !formData.state ||
              !formData.city ||
              !formData.address ||
              !formData.hireDate ||
              !formData.salary ||
              formData.branchId === undefined
            ) {
              setFormErrors("Please fill in all required fields");
              return;
            }

            await EmployeeService.updateEmployee(selectedUserId, {
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              status: formData.status,
              image: formData.image || undefined,
              address: formData.address || "",
              city: formData.city || "",
              state: formData.state || "",
              branchId: formData.branchId || 1,
              hireDate: formData.hireDate || "",
              salary: Number(formData.salary) || 0,
            });
            break;
          case ACCOUNT_TYPES[1].key: // User
            if (
              !formData.password ||
              !formData.role ||
              !formData.username ||
              formData.employeeId
            ) {
              setFormErrors("Please fill in all required fields");
              return;
            }

            await UserService.updateUser(selectedUserId, {
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              status: formData.status,
              image: formData.image || undefined,
              role: Number(formData.role) || 1,
              employeeId: formData.employeeId || "",
              username: formData.username || "",
              password: formData.password || "",
            });
            break;
          case ACCOUNT_TYPES[2].key: // Supplier
            if (
              !formData.city ||
              !formData.address ||
              !formData.state ||
              !formData.companyName
            ) {
              setFormErrors("Please fill in all required fields");
              return;
            }

            await SupplierService.updateSupplier(selectedUserId, {
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              status: formData.status,
              image: formData.image || undefined,
              address: formData.address || "",
              city: formData.city || "",
              state: formData.state || "",
              companyName: formData.companyName || "",
              // supplyIngredients:
              //   typeof formData.supplyIngredients === "string" &&
              //   formData.supplyIngredients
              //     ? formData.supplyIngredients
              //         .split(",")
              //         .map((item: string) => item.trim())
              //     : []
            });
            break;
        }
        alert(
          `Updated ${
            ACCOUNT_TYPES.find((type) => type.key === userType)?.label
          } account successfully!`
        );
      } else {
        // Create new account
        switch (userType) {
          case ACCOUNT_TYPES[0].key: // Employee
            if (
              !formData.state ||
              !formData.city ||
              !formData.address ||
              !formData.hireDate ||
              !formData.salary ||
              formData.branchId === undefined
            ) {
              setFormErrors("Please fill in all required fields");
              return;
            }

            await EmployeeService.createEmployee({
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              status: formData.status,
              address: formData.address || "",
              city: formData.city || "",
              state: formData.state || "",
              branchId: formData.branchId || 1,
              hireDate: formData.hireDate || "",
              salary: Number(formData.salary) || 0,
              image: formData.image || undefined,
            });
            break;
          case ACCOUNT_TYPES[1].key: // User
            if (
              !formData.password ||
              !formData.role ||
              !formData.username ||
              formData.employeeId
            ) {
              setFormErrors("Please fill in all required fields");
              return;
            }

            await UserService.createUser({
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              status: formData.status,
              role: Number(formData.role) || 1,
              employeeId: formData.employeeId || "",
              username: formData.username || "",
              password: formData.password || "",
              image: formData.image || undefined,
            });
            break;
          case ACCOUNT_TYPES[2].key: // Supplier
            if (
              !formData.city ||
              !formData.address ||
              !formData.state ||
              !formData.companyName
            ) {
              setFormErrors("Please fill in all required fields");
              return;
            }

            await SupplierService.createSupplier({
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              status: formData.status,
              image: formData.image || undefined,
              companyName: formData.companyName || "",
              city: formData.city || "",
              state: formData.state || "",
              address: formData.address || "",
            });
            break;
        }
        alert(
          `Created ${
            ACCOUNT_TYPES.find((type) => type.key === userType)?.label
          } account successfully!`
        );
      }

      // Reset form after successful submission
      handleCancel();
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred while submitting the form");
    }
  };

  const getAccountTypeLabel = () => {
    if (!userType) return "Account";
    const accountType = ACCOUNT_TYPES.find((type) => type.key === userType);
    return accountType ? accountType.label : "Account";
  };

  return (
    <form
      className={`${themeClasses.transition} max-w-7xl mx-auto p-6`}
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard title="Account Info">
            <div>
              <Label>New Account For</Label>
              <Select
                options={userTypeOptions}
                placeholder="Select user type"
                onChange={handleUserTypeChange}
                defaultValue={userType?.toString()}
              />
            </div>
            {userType && (
              <div className="relative">
                <Label htmlFor="name">Name</Label>
                <Input
                  type="text"
                  id="name"
                  placeholder="Enter new name or search existing..."
                  value={formData.name}
                  autoComplete="off"
                  onChange={(e) => handleInputChange("name", e.target.value)}
                />
                {showSuggestions && (
                  <div className="absolute z-10 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                    {suggestions.map((user, index) => (
                      <div
                        key={index}
                        onClick={() => handleSuggestionClick(user)}
                        className="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer text-gray-800 dark:text-gray-200"
                      >
                        {user.name} - {user.email}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </ComponentCard>
          <ComponentCard title="Image and Contact Info">
            <div className="space-y-6">
              <div>
                <Label>Email</Label>
                <div className="relative">
                  <Input
                    placeholder="example@gmail.com"
                    type="email"
                    className="pl-[62px]"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                  />
                  <span
                    className={`
                    absolute left-0 top-1/2 -translate-y-1/2 border-r px-3.5 py-3
                    ${themeClasses.lightBorder}
                    ${themeClasses.mutedText}
                  `}
                  >
                    <EnvelopeIcon className="size-6" />
                  </span>
                </div>
                {/* Error message (React syntax) */}
                {emailError && (
                  <p className="text-red-500 text-sm mt-1">{emailError}</p>
                )}
              </div>
              <div>
                <Label>Phone</Label>
                <div className="relative">
                  <span
                    className={`absolute left-3 top-1/2 -translate-y-1/2 ${themeClasses.mutedText} text-sm font-medium`}
                  >
                    +94
                  </span>
                  <Input
                    type="tel"
                    placeholder="76 664-0384"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="pl-12"
                  />
                </div>
                {/* Error message (React syntax) */}
                {phoneError && (
                  <p className="text-red-500 text-sm mt-1">{phoneError}</p>
                )}
              </div>
              <div>
                <Label>Upload file</Label>
                <FileInput
                  key={`file-${userType}-${
                    isUpdateMode ? selectedUserId : "new"
                  }`}
                  className="custom-class"
                  onChange={handleFileChange}
                />
                {formData.image && (
                  <div
                    className={`mt-2 p-2 rounded-md ${themeClasses.lightBg} border ${themeClasses.lightBorder}`}
                  >
                    <p
                      className={`text-sm ${themeClasses.primaryText} font-medium`}
                    >
                      📁 Selected:{" "}
                      {formData.image instanceof File
                        ? formData.image.name
                        : formData.image}
                    </p>
                    {formData.image instanceof File && (
                      <p className={`text-xs ${themeClasses.mutedText} mt-1`}>
                        Size: {(formData.image.size / 1024).toFixed(2)} KB
                      </p>
                    )}
                  </div>
                )}
              </div>
              <div>
                <Label>Status</Label>
                <Switch
                  key={`status-${userType}-${
                    isUpdateMode ? selectedUserId : "new"
                  }`}
                  label="Active"
                  defaultChecked={formData.status}
                  onChange={handleSwitchChange}
                />
              </div>
            </div>
          </ComponentCard>
        </div>
        <div className="space-y-1">
          {/* Account type specific fields */}
          {userType && (
            <ComponentCard
              title={`${getAccountTypeLabel()} Specific Information`}
            >
              {userType === ACCOUNT_TYPES[0].key && (
                <EmployeeAccount
                  formData={formData}
                  handleInputChange={handleInputChange}
                />
              )}
              {userType === ACCOUNT_TYPES[1].key && (
                <UserAccount
                  formData={formData}
                  handleInputChange={handleInputChange}
                />
              )}
              {userType === ACCOUNT_TYPES[2].key && (
                <SupplierAccount
                  formData={formData}
                  handleInputChange={handleInputChange}
                />
              )}
            </ComponentCard>
          )}
        </div>
      </div>

      {/* Submit Button */}
      {userType && (
        <div className="mt-8 flex justify-end space-x-4">
          {/* Error message (React syntax) */}
          {formErrors && (
            <p className="text-red-500 text-sm mt-1">{formErrors}</p>
          )}
          <button
            type="button"
            onClick={handleCancel}
            className={`px-6 py-3 rounded-lg font-medium border ${themeClasses.grayText} ${themeClasses.lightBorder} ${themeClasses.transition} hover:bg-gray-100 dark:hover:bg-gray-800`}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={`px-6 py-3 rounded-lg font-medium ${themeClasses.primaryBtn} ${themeClasses.transition} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isUpdateMode
              ? `Update ${getAccountTypeLabel()}`
              : `Create ${getAccountTypeLabel()}`}
          </button>
        </div>
      )}
    </form>
  );
}
