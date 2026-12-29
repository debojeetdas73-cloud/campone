import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  CalendarDays,
  Calculator,
  ClipboardCheck,
  User,
  Shield,
  LogOut,
  GraduationCap,
  Lightbulb,
  Briefcase,
  ShoppingBag,
  Search,
  Download,
  AlertTriangle,
  Sparkles,
  Link as LinkIcon,
  Megaphone,
  Users,
  Store,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useProfile } from "@/hooks/use-profile";
import { useQueryClient } from "@tanstack/react-query";

const primary = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Notes", url: "/notes", icon: BookOpen },
  { title: "PYQ", url: "/pyq", icon: FileText },
  { title: "Notice Board", url: "/notice-board", icon: Megaphone },
  { title: "Exam Routine", url: "/exam-routine", icon: CalendarDays },
  { title: "Backlogs", url: "/backlogs", icon: AlertTriangle },
  { title: "Attendance", url: "/attendance", icon: ClipboardCheck },
  { title: "CGPA", url: "/cgpa", icon: Calculator },
] as const;


const community = [
  { title: "Clubs", url: "/clubs/", icon: Users },
  { title: "Events", url: "/events", icon: Sparkles },
  { title: "Projects", url: "/projects", icon: Lightbulb },
  { title: "Internships", url: "/internships", icon: Briefcase },
  { title: "Marketplace", url: "/marketplace", icon: ShoppingBag },
  { title: "Business Hub", url: "/business-hub", icon: Store },
  { title: "Books", url: "/books", icon: BookOpen },
  { title: "Lost & Found", url: "/lost-found", icon: Search },
  { title: "My Documents", url: "/documents", icon: FileText, },
  { title: "Downloads", url: "/downloads", icon: Download },
  { title: "Uni Links", url: "/university-links", icon: LinkIcon },
] as const;

/* Shared look for every menu button: soft rounded pill, tinted when active (works in light and dark) */
const navBtn =
  "h-10 gap-3 rounded-xl px-3 font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground data-[active=true]:bg-primary/10 data-[active=true]:font-semibold data-[active=true]:text-primary dark:data-[active=true]:bg-primary/15";

const groupLabel =
  "font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground/80";

export function AppSidebar() {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const { data } = useProfile();
  const navigate = useNavigate();
  const qc = useQueryClient();

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  const renderItems = (items: readonly { title: string; url: string; icon: typeof LayoutDashboard }[]) =>
    items.map((item) => {
      const active = pathname === item.url || pathname.startsWith(item.url + "/");
      return (
        <SidebarMenuItem key={item.url}>
          <SidebarMenuButton asChild isActive={active} className={navBtn}>
            <Link
              to={item.url}
              className="flex items-center gap-3"
              onClick={() => {
                if (isMobile) setOpenMobile(false);
              }}
            >
              <item.icon className="h-[18px] w-[18px]" />
              {!collapsed && <span>{item.title}</span>}
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>
      );
    });

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="h-16 justify-center border-b border-sidebar-border px-4 py-0">
        <Link to="/dashboard" className="flex items-center gap-3 font-display">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-md shadow-blue-600/30">
            <GraduationCap className="h-[18px] w-[18px]" />
          </span>
          {!collapsed && (
            <span className="text-xl font-extrabold tracking-tight">
              Camp<span className="text-primary">One</span>
            </span>
          )}
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-1 py-2">
        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel className={groupLabel}>Academic</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(primary)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel className={groupLabel}>Community</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(community)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup>
          {!collapsed && <SidebarGroupLabel className={groupLabel}>Account</SidebarGroupLabel>}
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname.startsWith("/profile")} className={navBtn}>
                  <Link
                    to="/profile"
                    className="flex items-center gap-3"
                    onClick={() => {
                      if (isMobile) setOpenMobile(false);
                    }}
                  >
                    <User className="h-[18px] w-[18px]" />
                    {!collapsed && <span>Profile</span>}
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              {data?.isAdmin && (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={pathname.startsWith("/admin")} className={navBtn}>
                    <Link
                      to="/admin"
                      className="flex items-center gap-3"
                      onClick={() => {
                        if (isMobile) setOpenMobile(false);
                      }}
                    >
                      <Shield className="h-[18px] w-[18px]" />
                      {!collapsed && <span>Admin</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
              {data?.isAdmin && (
                <SidebarMenuItem>
                  <SidebarMenuButton asChild isActive={pathname.startsWith("/admin/club-verification")} className={navBtn}>
                    <Link
                      to="/admin/club-verification"
                      className="flex items-center gap-3"
                      onClick={() => {
                        if (isMobile) setOpenMobile(false);
                      }}
                    >
                      <Shield className="h-[18px] w-[18px]" />
                      {!collapsed && <span>Club verification</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={signOut}
              className="h-10 gap-3 rounded-xl px-3 font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
            >
              <LogOut className="h-[18px] w-[18px]" />
              {!collapsed && <span>Sign out</span>}
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
