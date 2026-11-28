export function assertCanToggleActive(
  actor: { id: string },
  target: { id: string; role: string },
  active: boolean,
  otherActiveSaCount: number,
): void {
  if (target.id === actor.id) {
    throw new Error("You cannot deactivate your own account.");
  }
  if (target.role === "super_admin" && !active && otherActiveSaCount === 0) {
    throw new Error("Cannot deactivate the last active super administrator.");
  }
}
