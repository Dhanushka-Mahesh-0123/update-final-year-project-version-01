
import Input from "../../form/input/InputField";
import Label from "../../form/Label";
import DatePicker from "../../form/date-picker";
import type { FormDataType } from "../../../types/Users";

interface EmployeeAccountProps {
  formData: FormDataType;
  handleInputChange: (field: string, value: string) => void;
}

const EmployeeAccount = ({ formData, handleInputChange }: EmployeeAccountProps) => (
  <>
    <div>
      <Label htmlFor="address">Address</Label>
      <Input
        type="text"
        id="address"
        placeholder="Enter address"
        value={formData.address || ""}
        onChange={(e) => handleInputChange("address", e.target.value)}
      />
    </div>
    <div>
      <Label htmlFor="city">City</Label>
      <Input
        type="text"
        id="city"
        placeholder="Enter city"
        value={formData.city || ""}
        onChange={(e) => handleInputChange("city", e.target.value)}
      />
    </div>
    <div>
      <Label htmlFor="state">State</Label>
      <Input
        type="text"
        id="state"
        placeholder="Enter state"
        value={formData.state || ""}
        onChange={(e) => handleInputChange("state", e.target.value)}
      />
    </div>
    <div>
      <Label htmlFor="branchId">Branch ID</Label>
      <Input
        type="number"
        id="branchId"
        placeholder="Enter branch ID"
        value={formData.branchId || ""}
        onChange={(e) => handleInputChange("branchId", e.target.value)}
      />
    </div>
    <div>
      <Label htmlFor="hireDate">Hire Date</Label>
      <DatePicker
        id="hireDate"
        placeholder="Select a date"
        defaultDate={formData.hireDate || ""}
        onChange={(_dates, currentDateString) => {
          handleInputChange("hireDate", currentDateString || "");
        }}
      />
    </div>
    <div>
      <Label htmlFor="salary">Salary</Label>
      <Input
        type="number"
        id="salary"
        placeholder="Enter salary"
        value={formData.salary || ""}
        onChange={(e) => handleInputChange("salary", e.target.value)}
      />
    </div>
  </>
);

export default EmployeeAccount;
