import Header from '@/components/layout/header';
import AppSidebar from '@/components/layout/app-sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { ActivityProvider } from '@/hooks/use-activity';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <ActivityProvider>
          <div className="flex h-full flex-col">
            <Header />
            <main className="flex-1 overflow-y-auto p-4 pt-0 md:p-6 md:pt-0">
              {children}
            </main>
          </div>
        </ActivityProvider>
      </SidebarInset>
    </SidebarProvider>
  );
}
