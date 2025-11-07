import type { Supplier } from "../types/Users";

export const SupplierService = {
  supplierList: async (): Promise<Supplier[]> => {
    const spr: Supplier[] = [
      { id: 1, name: "ABC Suppliers", email: "abc@supplier.com", phone: "+94712345678", status: false, image: "jh", city: "Colombo", state: "Western", companyName: "ABC Trading Co.", address: "123 Main St" },
    ];
    return spr;
  },

  createSupplier: async (supplierData: Omit<Supplier, 'id'>): Promise<Supplier> => {
    // Simulate API call
    const newSupplier: Supplier = {
      id: Date.now(), // Simple ID generation for demo
      ...supplierData
    };
    console.log("Creating supplier:", newSupplier);
    return newSupplier;
  },

  updateSupplier: async (id: number, supplierData: Partial<Supplier>): Promise<Supplier> => {
    // Simulate API call
    const updatedSupplier: Supplier = {
      id,
      name: "",
      email: "",
      phone: "",
      status: true,
      companyName: "",
      ...supplierData
    } as Supplier;
    console.log("Updating supplier:", updatedSupplier);
    return updatedSupplier;
  },

  getSupplierById: async (id: number): Promise<Supplier | null> => {
    const suppliers = await SupplierService.supplierList();
    return suppliers.find(supplier => supplier.id === id) || null;
  }
};