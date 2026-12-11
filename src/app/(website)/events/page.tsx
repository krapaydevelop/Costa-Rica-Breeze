import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages, getDepartmentMetadata } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export const metadata = getDepartmentMetadata("events");

export default function EventsPage() {
  return <DepartmentExperiencePage experience={departmentPages.events} colors={tokens.colors} />;
}
