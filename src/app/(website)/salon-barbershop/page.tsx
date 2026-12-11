import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages, getDepartmentMetadata } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export const metadata = getDepartmentMetadata("salonBarbershop");

export default function SalonBarbershopPage() {
  return <DepartmentExperiencePage experience={departmentPages.salonBarbershop} colors={tokens.colors} />;
}
