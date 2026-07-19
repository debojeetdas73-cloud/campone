import type { ReactNode } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { useProfile } from "@/hooks/use-profile";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { NotificationBell } from "@/components/notification-bell";
import { GlobalSearch } from "@/components/global-search";
import { Link } from "@tanstack/react-router";

export function AppShell({ children, title }: { children: ReactNode; title?: string }) {
  const { data } = useProfile();
  const initials = (data?.profile?.full_name ?? data?.profile?.email ?? "?")
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 border-b border-border/60 bg-background/90 backdrop-blur sticky top-0 z-30 flex items-center gap-3 px-4">
            <SidebarTrigger />
            {title && <h1 className="font-display text-base font-semibold">{title}</h1>}
            <div className="flex-1" />
            <GlobalSearch />
            <NotificationBell />
            <Link to="/profile" className="rounded-full">
              <Avatar className="h-8 w-8">
                {data?.profile?.avatar_url && <AvatarImage src={data.profile.avatar_url} />}
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
            </Link>
          </header>
          <main className="flex-1 overflow-y-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}
