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
      <div className="flex min-h-screen">
        <SidebarNav />
        <SidebarInset className="flex-1 min-w-0">
          <div className="flex flex-col min-h-screen w-full">
            <ResponsiveHeader />
            <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
              <div className="h-full w-full">
                {children}
              </div>
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
