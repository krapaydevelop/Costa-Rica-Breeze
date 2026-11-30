import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export default function SaunaSteamPage() {
  return <DepartmentExperiencePage experience={departmentPages.saunaSteam} colors={tokens.colors} />;
}
