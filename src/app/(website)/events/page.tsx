import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export default function EventsPage() {
  return <DepartmentExperiencePage experience={departmentPages.events} colors={tokens.colors} />;
}
