import Input from "../../form/input/InputField";
import Label from "../../form/Label";
import type { FormDataType } from "../../../types/Users";
import TextArea from "../../form/input/TextArea";

interface SupplierAccountProps {
  formData: FormDataType;
  handleInputChange: (field: string, value: string) => void;
}

const SupplierAccount = ({ formData, handleInputChange }: SupplierAccountProps) => (
  <>
    <div>
                <Label htmlFor="state">State</Label>
                <Input
                  type="text"
                  id="state"
                  placeholder="Enter state"
                  value={formData.state}
                  onChange={(e) => handleInputChange("state", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  type="text"
                  id="city"
                  placeholder="Enter city"
                  value={formData.city}
                  onChange={(e) => handleInputChange("city", e.target.value)}
                />
              </div>
              {/* Default TextArea */}
              <div>
                <Label>Address</Label>
                <TextArea
                  value={formData.address}
                  onChange={(value) => handleInputChange("address", value)}
                  rows={1}
                  placeholder="Enter branch address"
                />
              </div>
    <div>
      <Label htmlFor="companyName">Company Name</Label>
      <Input
        type="text"
        id="companyName"
        placeholder="Enter company name"
        value={formData.companyName || ""}
        onChange={(e) => handleInputChange("companyName", e.target.value)}
      />
    </div>
    {/* <div>
      <Label htmlFor="supplyIngredients">Supply Ingredient List</Label>
      <textarea
        id="supplyIngredients"
        placeholder="Enter supply ingredients (comma separated)"
        value={formData.supplyIngredients || ""}
        onChange={(e) => handleInputChange("supplyIngredients", e.target.value)}
        rows={3}
        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
      />
    </div> */}
  </>
);

export default SupplierAccount;
