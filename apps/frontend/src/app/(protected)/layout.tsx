import { AppSidebar } from "@/modules/shell/components/app-sidebar";
import { SidebarInset, SidebarProvider } from "@/ui/sidebar";

export default function ProtectedLayout({ children }: LayoutProps<"/">) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
