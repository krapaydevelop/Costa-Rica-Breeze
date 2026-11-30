import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export default function BarNightclubPage() {
  return <DepartmentExperiencePage experience={departmentPages.barNightclub} colors={tokens.colors} />;
}
