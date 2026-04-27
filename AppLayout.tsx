import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AppSidebar from "@/components/AppSidebar";
import campus1 from "@/assets/campus-1.jpg";
import campus2 from "@/assets/campus-2.jpg";
import campus3 from "@/assets/campus-3.jpg";
import campus4 from "@/assets/campus-4.jpg";
import { useLocation } from "react-router-dom";

const backgroundMap: Record<string, string> = {
  "/dashboard": campus1,
  "/directory": campus2,
  "/events": campus3,
  "/announcements": campus4,
  "/mentorship": campus1,
  "/jobs": campus3,
  "/referrals": campus4,
  "/projects": campus1,
  "/startups": campus3,
  "/skill-exchange": campus2,
  "/fundraising": campus2,
  "/profile": campus4,
  "/admin": campus1,
};

const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const location = useLocation();
  const bgImage = backgroundMap[location.pathname] || campus2;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <AppSidebar />
        <main className="flex-1 overflow-auto relative">
          <div className="fixed inset-0 -z-10">
            <img src={bgImage} alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-background/40 backdrop-blur-[1px]" />
          </div>
          <div className="flex items-center gap-2 border-b border-border p-4 lg:hidden">
            <SidebarTrigger />
          </div>
          <div className="p-6">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;
