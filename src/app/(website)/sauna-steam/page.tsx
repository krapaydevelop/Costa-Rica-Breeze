import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages, getDepartmentMetadata } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export const metadata = getDepartmentMetadata("saunaSteam");

export default function SaunaSteamPage() {
  return <DepartmentExperiencePage experience={departmentPages.saunaSteam} colors={tokens.colors} />;
}
