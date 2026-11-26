export const ROLES = ["super_admin", "manager", "department_staff"] as const;
export type Role = (typeof ROLES)[number];

export function isAdminRole(role: Role | null): boolean {
  return role === "super_admin" || role === "manager";
}
