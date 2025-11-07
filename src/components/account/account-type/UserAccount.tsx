import Input from "../../form/input/InputField";
import Label from "../../form/Label";
import type { FormDataType } from "../../../types/Users";

interface UserAccountProps {
  formData: FormDataType;
  handleInputChange: (field: string, value: string) => void;
}

const UserAccount = ({ formData, handleInputChange }: UserAccountProps) => (
  <>
    <div>
      <Label htmlFor="role">Role</Label>
      <Input
        type="text"
        id="role"
        placeholder="Enter role"
        value={formData.role || ""}
        onChange={(e) => handleInputChange("role", e.target.value)}
      />
    </div>
    <div>
      <Label htmlFor="employeeId">Employee ID</Label>
      <Input
        type="text"
        id="employeeId"
        placeholder="Enter employee ID"
        value={formData.employeeId || ""}
        onChange={(e) => handleInputChange("employeeId", e.target.value)}
      />
    </div>
    <div>
      <Label htmlFor="username">Username</Label>
      <Input
        type="text"
        id="username"
        placeholder="Enter username"
        value={formData.username || ""}
        onChange={(e) => handleInputChange("username", e.target.value)}
      />
    </div>
    <div>
      <Label htmlFor="password">Password</Label>
      <Input
        type="password"
        id="password"
        placeholder="Enter password"
        value={formData.password || ""}
        onChange={(e) => handleInputChange("password", e.target.value)}
      />
    </div>
  </>
);

export default UserAccount;
