import AxeBuilder from "@axe-core/playwright";
import { expect } from "@playwright/test";

export async function runAxe(page: any) {
  const results = await new AxeBuilder({ page }).analyze();
  const critical = results.violations.filter((v: any) => v.impact === "critical");
  const serious = results.violations.filter((v: any) => v.impact === "serious");
  if (critical.length > 0 || serious.length > 0) {
    const details = [...critical, ...serious]
      .map((v: any) => `${v.id}: ${v.nodes.map((n: any) => n.html).join(", ")}`)
      .join("\n");
    throw new Error(`Accessibility violations:\n${details}`);
  }
  return results;
}
