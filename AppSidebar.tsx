import { useAuth } from "@/contexts/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem,
  SidebarMenuButton, SidebarFooter, SidebarGroup, SidebarGroupLabel, SidebarGroupContent,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  LayoutDashboard, Users, Calendar, Megaphone, GraduationCap, Briefcase,
  Heart, Settings, LogOut, Shield, ArrowRight, FolderKanban, Rocket, ArrowLeftRight,
} from "lucide-react";
import logo from "@/assets/logo.webp";
import VisitorCounter from "@/components/VisitorCounter";

const AppSidebar = () => {
  const { profile, role, signOut } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const mainNav = [
    { title: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { title: "Alumni Directory", icon: Users, path: "/directory" },
    { title: "Events", icon: Calendar, path: "/events" },
    { title: "Announcements", icon: Megaphone, path: "/announcements" },
    { title: "Mentorship", icon: GraduationCap, path: "/mentorship" },
    { title: "Jobs & Internships", icon: Briefcase, path: "/jobs" },
    { title: "Referral Tracking", icon: ArrowRight, path: "/referrals" },
    { title: "Project Hub", icon: FolderKanban, path: "/projects" },
    { title: "Startups", icon: Rocket, path: "/startups" },
    { title: "Skill Exchange", icon: ArrowLeftRight, path: "/skill-exchange" },
    { title: "Fundraising", icon: Heart, path: "/fundraising" },
  ];

  const adminNav = role === "faculty_admin" ? [
    { title: "Admin Panel", icon: Shield, path: "/admin" },
  ] : [];

  const initials = profile
    ? `${profile.first_name?.[0] || ""}${profile.last_name?.[0] || ""}`.toUpperCase() || "U"
    : "U";

  const roleLabel = role === "faculty_admin" ? "Admin" : role === "alumni" ? "Alumni" : role === "student" ? "Student" : "Recruiter";

  return (
    <Sidebar>
      <SidebarHeader className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Presidency University" className="h-10 w-10 object-contain bg-white rounded-lg p-0.5" />
          <div>
            <h2 className="text-sm font-bold text-sidebar-foreground tracking-tight leading-none">Presidency University</h2>
            <p className="text-[10px] text-sidebar-foreground/60 font-medium mt-0.5">Alumni Connect</p>
          </div>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <SidebarMenuItem key={item.path}>
                    <SidebarMenuButton
                      isActive={isActive}
                      onClick={() => navigate(item.path)}
                      tooltip={item.title}
                      className="transition-all duration-200 hover:translate-x-0.5"
                    >
                      <item.icon className={`h-4 w-4 transition-colors ${isActive ? "text-primary" : ""}`} />
                      <span className={isActive ? "font-semibold" : ""}>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {adminNav.length > 0 && (
          <SidebarGroup>
            <SidebarGroupLabel>Administration</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {adminNav.map((item) => {
                  const isActive = location.pathname === item.path;
                  return (
                    <SidebarMenuItem key={item.path}>
                      <SidebarMenuButton
                        isActive={isActive}
                        onClick={() => navigate(item.path)}
                        tooltip={item.title}
                        className="transition-all duration-200 hover:translate-x-0.5"
                      >
                        <item.icon className={`h-4 w-4 transition-colors ${isActive ? "text-primary" : ""}`} />
                        <span className={isActive ? "font-semibold" : ""}>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-sidebar-accent text-sidebar-accent-foreground text-xs">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-sidebar-foreground truncate">
              {profile?.first_name} {profile?.last_name}
            </p>
            <p className="text-xs text-sidebar-foreground/60">{roleLabel}</p>
          </div>
          <button onClick={() => navigate("/profile")} className="p-1 hover:bg-sidebar-accent rounded">
            <Settings className="h-4 w-4 text-sidebar-foreground/60" />
          </button>
          <button onClick={signOut} className="p-1 hover:bg-sidebar-accent rounded">
            <LogOut className="h-4 w-4 text-sidebar-foreground/60" />
          </button>
        </div>
        <div className="mt-2 flex justify-center">
          <VisitorCounter variant="minimal" />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
