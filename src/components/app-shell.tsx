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
      {/* Page ground: soft tint in light mode so white cards stand out, plain background in dark mode.
          min-h-dvh (not min-h-screen) so the page fits phones whose browser bar grows and shrinks. */}
      <div className="min-h-dvh flex w-full bg-muted/40 dark:bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Slightly shorter bar on phones; right-side items can shrink instead of overflowing */}
          <header className="h-14 sm:h-16 border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/70 sticky top-0 z-30 flex items-center gap-2 sm:gap-3 px-3 sm:px-6">
            <SidebarTrigger className="h-10 w-10 sm:h-9 sm:w-9 shrink-0 rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground" />
            {title && (
              <h1 className="min-w-0 font-display text-base sm:text-lg font-bold tracking-tight truncate">
                {title}
              </h1>
            )}
            <div className="flex-1" />
            {/* min-w-0 + shrink lets the search collapse on narrow screens */}
            <div className="min-w-0 shrink">
              <GlobalSearch />
            </div>
            <div className="shrink-0">
              <NotificationBell />
            </div>
            <Link
              to="/profile"
              aria-label="Open profile"
              className="shrink-0 rounded-full outline-none ring-2 ring-border transition hover:ring-primary/60 focus-visible:ring-primary"
            >
              <Avatar className="h-9 w-9">
                {data?.profile?.avatar_url && <AvatarImage src={data.profile.avatar_url} />}
                <AvatarFallback className="bg-gradient-to-br from-blue-600 to-sky-400 text-xs font-semibold text-white">
                  {initials}
                </AvatarFallback>
              </Avatar>
            </Link>
          </header>
          <main className="flex-1 min-w-0 overflow-y-auto">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}