import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export default function SalonBarbershopPage() {
  return <DepartmentExperiencePage experience={departmentPages.salonBarbershop} colors={tokens.colors} />;
}
