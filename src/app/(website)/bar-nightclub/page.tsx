import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages, getDepartmentMetadata } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export const metadata = getDepartmentMetadata("barNightclub");

export default function BarNightclubPage() {
  return <DepartmentExperiencePage experience={departmentPages.barNightclub} colors={tokens.colors} />;
}
