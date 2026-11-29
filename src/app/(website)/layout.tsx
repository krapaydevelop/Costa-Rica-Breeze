import { SiteFooter } from "@/components/layout/site-footer";

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      {children}
      <SiteFooter />
    </div>
  );
}
