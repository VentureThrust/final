
import { ResponsiveHeader } from '@/components/dashboard/responsive-header';
import { SidebarNav } from '@/components/dashboard/sidebar-nav';
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="min-h-screen">
        <SidebarNav />
        <SidebarInset>
          <div className="flex flex-col min-h-screen w-full">
            <ResponsiveHeader />
            <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
              {children}
            </main>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}

    