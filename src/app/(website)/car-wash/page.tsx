import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages, getDepartmentMetadata } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export const metadata = getDepartmentMetadata("carWash");

export default function CarWashPage() {
  return <DepartmentExperiencePage experience={departmentPages.carWash} colors={tokens.colors} />;
}
