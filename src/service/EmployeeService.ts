import type { Employee } from "../types/Users";

export const EmployeeService = {
  employeeList: async (): Promise<Employee[]> => {
    const emp: Employee[] = [
      { id: 1, name: "Dhanushka", email: "dhanushka@example.com", phone: "+94766640384", address: "123 Main St", image: "image1.jpg", city: "Colombo", state: "Western", branchId: 1, status: true, hireDate: "2024-01-15", salary: 50000 },
      { id: 2, name: "Kasun", email: "kasun@example.com", phone: "+94771234567", address: "456 Elm St", image: "image2.jpg", city: "Kandy", state: "Central", branchId: 2, status: true, hireDate: "2023-06-10", salary: 45000 },
    ];
    return emp;
  },

  createEmployee: async (employeeData: Omit<Employee, 'id'>): Promise<Employee> => {
    // Simulate API call
    const newEmployee: Employee = {
      id: Date.now(), // Simple ID generation for demo
      ...employeeData
    };
    console.log("Creating employee:", newEmployee);
    return newEmployee;
  },

  updateEmployee: async (id: number, employeeData: Partial<Employee>): Promise<Employee> => {
    // Simulate API call
    const updatedEmployee: Employee = {
      id,
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      branchId: 1,
      status: true,
      hireDate: "",
      salary: 0,
      ...employeeData
    } as Employee;
    console.log("Updating employee:", updatedEmployee);
    return updatedEmployee;
  },

  getEmployeeById: async (id: number): Promise<Employee | null> => {
    const employees = await EmployeeService.employeeList();
    return employees.find(emp => emp.id === id) || null;
  }
};
