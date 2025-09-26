import { ResponsiveHeader } from "@/components/dashboard/responsive-header";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex">
        <SidebarNav />
        <SidebarInset>
          <ResponsiveHeader />
          <div className="p-4 sm:p-6 lg:p-8">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
