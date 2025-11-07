export interface User{
  id: number,
    name: string,
    email: string,
    phone: string,
    status: boolean,
    image?: string | File,
    role: number,
    employeeId: string,
    username: string,
    password: string
}
export interface Employee{
    id: number,
    name: string,
    email: string,
    phone: string,
    address: string,
    image?: string | File,
    city: string,
    state: string,
    branchId: number,
    status: boolean,
    hireDate: string,
    salary: number
}
export interface Supplier {
    id: number;
  name: string;
  email: string;
  phone: string;
  image?: string | File,
    city: string,
    state: string,
  address?: string; 
  status: boolean;
  companyName: string;
}

export interface FormDataType {
  // Common fields
  name: string;
  email: string;
  phone: string;
  status: boolean;

  // Optional / conditional fields
  image?: string | File | null;
  hireDate?: string;
  salary?: string | number;
  role?: string | number;
  employeeId?: string;
  username?: string;
  password?: string;
  companyName?: string;
  supplyIngredients?: string | string[];
  address?: string;
  city?: string;
  state?: string;
  branchId?: number;
}