export function assertDepartmentOwnership(
  role: string,
  actorDepartmentId: string | null,
  targetDepartmentId: string | null,
): void {
  if (role !== "department_staff") return;
  if (!actorDepartmentId) {
    throw new Error("Your account has no department assigned; contact a manager.");
  }
  if (!targetDepartmentId || targetDepartmentId !== actorDepartmentId) {
    throw new Error("You can only modify content for your own department.");
  }
}
