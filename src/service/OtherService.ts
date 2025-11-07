export const STATUSES = [
  { key: 1, label: "ACTIVE" },
  { key: 2, label: "INACTIVE" },
];

export const getStatusLabel = (key:number) => {
  const status = STATUSES.find(item => item.key === key);
  return status ? status.label : null; // fallback if key not found
};

export const USER_ROLES = [
  { key: 1, label: "SUPER_ADMIN" },
  { key: 2, label: "ADMIN" },
  { key: 3, label: "MANAGER" },
  { key: 4, label: "EMPLOYEE" },
  { key: 5, label: "CASHIER" },
  { key: 6, label: "SUPPLIER" },
];

export const ACCOUNT_TYPES = [
  { key: 1, label: "EMPLOYEE" },
  { key: 2, label: "USER" },
  { key: 3, label: "SUPPLIER" },
];

export const getUserRoleLabel = (key:number) => {
  const role = USER_ROLES.find(item => item.key === key);
  return role ? role.label : null; // fallback if key not found
}