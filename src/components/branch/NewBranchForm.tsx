import Input from "../form/input/InputField";
import Label from "../form/Label";
import Select from "../form/Select";
import ComponentCard from "../common/ComponentCard";
import { useState } from "react";
import TextArea from "../form/input/TextArea";
import Switch from "../form/switch/Switch";
import { EnvelopeIcon } from "../../assets/icons";
import PhoneInput from "../form/group-input/PhoneInput";
import { useDropzone } from "react-dropzone";
import { useThemeClasses } from "../../hooks/useThemeClasses";

export default function NewBranchForm() {
  const themeClasses = useThemeClasses();

  const [branchFormData, setBranchFormData] = useState({
    name: "",
    state: "",
    city: "",
    address: "",
    type: "",
    status: true,
    email: "",
    phone: "",
    image: null as File | null
  });
  const onDrop = (acceptedFiles: File[]) => {
    console.log("Files dropped:", acceptedFiles);
    if (acceptedFiles.length > 0) {
      setBranchFormData(prev => ({
        ...prev,
        image: acceptedFiles[0]
      }));
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [],
      "image/jpeg": [],
      "image/webp": [],
    },
  });

  const handleSwitchChange = (checked: boolean) => {
    setBranchFormData(prev => ({
      ...prev,
      status: checked
    }));
  };

  const countries = [{ code: "+94", label: "SL" }];

  const handlePhoneNumberChange = (phoneNumber: string) => {
    setBranchFormData(prev => ({
      ...prev,
      phone: phoneNumber
    }));
  };

  const options = [
    { value: 1, label: "MAIN" },
    { value: 2, label: "INTERNAL" },
    { value: 3, label: "EXTERNAL" },
  ];

  const handleSelectChange = (value: string) => {
    setBranchFormData(prev => ({
      ...prev,
      type: value
    }));
  };

  const handleInputChange = (field: string, value: string) => {
    setBranchFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Branch Form Data:", branchFormData);
    // You can add API call here to submit the data
  };
  return (
    <form onSubmit={handleSubmit} className={`${themeClasses.transition}`}>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-6">
          <ComponentCard title="Branch Info">
            <div className="space-y-6">
              <div>
                <Label htmlFor="name">Branch Name</Label>
                <Input 
                  type="text" 
                  id="name" 
                  placeholder="Enter branch name"
                  value={branchFormData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="state">State</Label>
                <Input 
                  type="text" 
                  id="state" 
                  placeholder="Enter state"
                  value={branchFormData.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input 
                  type="text" 
                  id="city" 
                  placeholder="Enter city"
                  value={branchFormData.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                />
              </div>
              {/* Default TextArea */}
              <div>
                <Label>Address</Label>
                <TextArea
                  value={branchFormData.address}
                  onChange={(value) => handleInputChange('address', value)}
                  rows={1}
                  placeholder="Enter branch address"
                />
              </div>

              <div>
                <Label>Type</Label>
                <Select
                  options={options}
                  placeholder="Select an option"
                  onChange={handleSelectChange}
                  className="dark:bg-dark-900"
                />
              </div>
              <div>
                <Label>Status</Label>
                <Switch
                  label="Active"
                  defaultChecked={branchFormData.status}
                  onChange={handleSwitchChange}
                />
              </div>
            </div>
          </ComponentCard>
          <ComponentCard title="Contact Info">
            <div className="space-y-6">
              <div>
                <Label>Email</Label>
                <div className="relative">
                  <Input
                    placeholder="example@gmail.com"
                    type="email"
                    className="pl-[62px]"
                    value={branchFormData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                  />
                  <span className={`
                    absolute left-0 top-1/2 -translate-y-1/2 border-r px-3.5 py-3
                    ${themeClasses.lightBorder}
                    ${themeClasses.mutedText}
                  `}>
                    <EnvelopeIcon className="size-6" />
                  </span>
                </div>
              </div>
              <div>
                <Label>Phone</Label>
                <PhoneInput
                  selectPosition="start"
                  countries={countries}
                  placeholder="76 664-0384"
                  onChange={handlePhoneNumberChange}
                />
              </div>
            </div>
          </ComponentCard>
        </div>
        <div className="space-y-6">
          <ComponentCard title="Branch Image Upload">
            <div className={`
              transition border border-dashed cursor-pointer rounded-xl
              ${themeClasses.lightBorder}
              ${themeClasses.transition}
              hover:${themeClasses.primaryBorder}
            `}>
              <div
                {...getRootProps()}
                className={`
                  dropzone rounded-xl border-dashed p-7 lg:p-10
                  ${isDragActive
                    ? `${themeClasses.primaryBorder} ${themeClasses.secondaryBg}`
                    : `${themeClasses.lightBorder} ${themeClasses.lightBg}`
                  }
                  ${themeClasses.transition}
                `}
                id="demo-upload"
              >
                {/* Hidden Input */}
                <input {...getInputProps()} />

                <div className="dz-message flex flex-col items-center m-0!">
                  {/* Icon Container */}
                  <div className="mb-[22px] flex justify-center">
                    <div className={`
                      flex h-[68px] w-[68px] items-center justify-center rounded-full
                      ${themeClasses.secondaryBg}
                      ${themeClasses.mutedText}
                    `}>
                      <svg
                        className="fill-current"
                        width="29"
                        height="28"
                        viewBox="0 0 29 28"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          clipRule="evenodd"
                          d="M14.5019 3.91699C14.2852 3.91699 14.0899 4.00891 13.953 4.15589L8.57363 9.53186C8.28065 9.82466 8.2805 10.2995 8.5733 10.5925C8.8661 10.8855 9.34097 10.8857 9.63396 10.5929L13.7519 6.47752V18.667C13.7519 19.0812 14.0877 19.417 14.5019 19.417C14.9161 19.417 15.2519 19.0812 15.2519 18.667V6.48234L19.3653 10.5929C19.6583 10.8857 20.1332 10.8855 20.426 10.5925C20.7188 10.2995 20.7186 9.82463 20.4256 9.53184L15.0838 4.19378C14.9463 4.02488 14.7367 3.91699 14.5019 3.91699ZM5.91626 18.667C5.91626 18.2528 5.58047 17.917 5.16626 17.917C4.75205 17.917 4.41626 18.2528 4.41626 18.667V21.8337C4.41626 23.0763 5.42362 24.0837 6.66626 24.0837H22.3339C23.5766 24.0837 24.5839 23.0763 24.5839 21.8337V18.667C24.5839 18.2528 24.2482 17.917 23.8339 17.917C23.4197 17.917 23.0839 18.2528 23.0839 18.667V21.8337C23.0839 22.2479 22.7482 22.5837 22.3339 22.5837H6.66626C6.25205 22.5837 5.91626 22.2479 5.91626 21.8337V18.667Z"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Text Content */}
                  <h4 className={`
                    mb-3 font-semibold text-theme-xl
                    ${themeClasses.grayText}
                  `}>
                    {isDragActive
                      ? "Drop Files Here"
                      : "Drag & Drop Files Here"}
                  </h4>

                  <span className={`
                    text-center mb-5 block w-full max-w-[290px] text-sm
                    ${themeClasses.mutedText}
                  `}>
                    Drag and drop your PNG, JPG, WebP, SVG images here or browse
                  </span>

                  <span className={`
                    font-medium underline text-theme-sm
                    ${themeClasses.primaryText}
                  `}>
                    Browse File
                  </span>

                  {branchFormData.image && (
                    <div className={`
                      mt-4 p-2 rounded-lg
                      ${themeClasses.secondaryBg}
                      ${themeClasses.primaryText}
                    `}>
                      Selected: {branchFormData.image.name}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </ComponentCard>
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-8 flex justify-end space-x-4">
        <button
          type="button"
          className={`
            px-6 py-3 rounded-lg font-medium border
            ${themeClasses.grayText}
            ${themeClasses.lightBorder}
            ${themeClasses.transition}
            hover:${themeClasses.secondaryBg}
          `}
        >
          Cancel
        </button>
        <button
          type="submit"
          className={`
            px-6 py-3 rounded-lg font-medium
            ${themeClasses.primaryBtn}
            ${themeClasses.transition}
          `}
        >
          Create Branch
        </button>
      </div>
    </form>
  );
}
