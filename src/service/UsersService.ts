import type { User } from "../types/Users";

export const UserService = {
  userList: async (): Promise<User[]> => {
    const usr: User[] = [
      { id: 1, name: "Nimal", email: "nimal@example.com", image: "image1.jpg", phone: "+94779876543", status: true, role: 1, employeeId: "EMP001", username: "nimal_admin", password: "temp123" },
    ];
    return usr;
  },

  createUser: async (userData: Omit<User, 'id'>): Promise<User> => {
    // Simulate API call
    const newUser: User = {
      id: Date.now(), // Simple ID generation for demo
      ...userData
    };
    console.log("Creating user:", newUser);
    return newUser;
  },

  updateUser: async (id: number, userData: Partial<User>): Promise<User> => {
    // Simulate API call
    const updatedUser: User = {
      id,
      name: "",
      email: "",
      phone: "",
      status: true,
      role: 1,
      employeeId: "",
      username: "",
      password: "",
      ...userData
    } as User;
    console.log("Updating user:", updatedUser);
    return updatedUser;
  },

  getUserById: async (id: number): Promise<User | null> => {
    const users = await UserService.userList();
    return users.find(user => user.id === id) || null;
  }
};
