import { DepartmentExperiencePage } from "@/components/department-experience-page";
import { departmentPages, getDepartmentMetadata } from "@/lib/department-pages";
import { tokens } from "@/lib/tokens";

export const metadata = getDepartmentMetadata("restaurant");

export default function RestaurantPage() {
  return <DepartmentExperiencePage experience={departmentPages.restaurant} colors={tokens.colors} />;
}
