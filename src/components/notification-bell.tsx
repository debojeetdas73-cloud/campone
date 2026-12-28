import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { Bell, Check, Trash2, X } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { formatDistanceToNowStrict } from "date-fns";
import { toast } from "sonner";

type NotificationRoute =
  | "/notice-board"
  | "/exam-routine"
  | "/events"
  | "/notes"
  | "/pyq"
  | "/projects"
  | "/internships"
  | "/books"
  | "/marketplace"
  | "/lost-found"
  | "/downloads"
  | "/university-links"
  | "/clubs/my-applications";

function getNotificationRoute(title: string): NotificationRoute | null {
  const normalizedTitle = title.toLowerCase();
  if (normalizedTitle.includes("club application") || normalizedTitle.includes("your club")) return "/clubs/my-applications";
  if (normalizedTitle.includes("notice")) return "/notice-board";
  if (normalizedTitle.includes("exam routine")) return "/exam-routine";
  if (normalizedTitle.includes("event")) return "/events";
  if (normalizedTitle.includes("study notes")) return "/notes";
  if (normalizedTitle.includes("past paper")) return "/pyq";
  if (normalizedTitle.includes("student project")) return "/projects";
  if (normalizedTitle.includes("internship")) return "/internships";
  if (normalizedTitle.includes("book listing")) return "/books";
  if (normalizedTitle.includes("marketplace listing")) return "/marketplace";
  if (normalizedTitle.includes("lost-and-found")) return "/lost-found";
  if (normalizedTitle.includes("campus resource")) return "/downloads";
  if (normalizedTitle.includes("university link")) return "/university-links";
  return null;
}

export function NotificationBell() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    let receivedAuthState = false;
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      receivedAuthState = true;
      setUserId(session?.user.id ?? null);
      setAuthError(null);
      setAuthReady(true);
    });

    supabase.auth.getUser().then(({ data, error }) => {
      if (!mounted || receivedAuthState) return;
      setUserId(data.user?.id ?? null);
      setAuthError(error?.message ?? null);
      setAuthReady(true);
    });

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const q = useQuery({
    queryKey: ["notifications", userId],
    enabled: userId !== null,
    queryFn: async () => {
      if (!userId) return [];
      const { data, error } = await supabase
        .from("notifications")
        .select("id, title, body, created_at, read_at")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  useEffect(() => {
    if (!userId) return;

    const channel = supabase
      .channel(`notifications-live-${userId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "notifications",
          filter: `user_id=eq.${userId}`,
        },
        () => {
          qc.invalidateQueries({ queryKey: ["notifications", userId] });
        },
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [qc, userId]);

  const markReadMutation = useMutation({
    mutationFn: async (ids: string[]) => {
      if (!userId) throw new Error("You must be signed in to update notifications.");
      const { error } = await supabase
        .from("notifications")
        .update({ read_at: new Date().toISOString() })
        .in("id", ids)
        .eq("user_id", userId);
      if (error) throw error;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["notifications", userId] });
    },
    onError: (error) => {
      toast.error("Couldn't update notification", { description: error.message });
    },
  });

  const clearAllMutation = useMutation({
    mutationFn: async () => {
      if (!userId) throw new Error("You must be signed in to clear notifications.");
      const { error } = await supabase
        .from("notifications")
        .delete()
        .eq("user_id", userId);
      if (error) throw error;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["notifications", userId] });
    },
    onError: (error) => {
      toast.error("Couldn't clear notifications", { description: error.message });
    },
  });

  const deleteNotificationMutation = useMutation({
    mutationFn: async (id: string) => {
      if (!userId) throw new Error("You must be signed in to remove notifications.");
      const { error } = await supabase
        .from("notifications")
        .delete()
        .eq("id", id)
        .eq("user_id", userId);
      if (error) throw error;
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["notifications", userId] });
    },
    onError: (error) => {
      toast.error("Couldn't remove notification", { description: error.message });
    },
  });

  const unread = q.data?.filter((n) => !n.read_at).length ?? 0;

  function markAllRead() {
    const ids = q.data?.filter((n) => !n.read_at).map((n) => n.id) ?? [];
    if (ids.length) markReadMutation.mutate(ids);
  }

  function markRead(id: string) {
    markReadMutation.mutate([id]);
  }

  function openNotification(notification: { id: string; title: string }) {
    const route = getNotificationRoute(notification.title);
    if (route) {
      setOpen(false);
      void navigate({ to: route });
    }
    markRead(notification.id);
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (nextOpen && userId) void q.refetch();
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="relative h-9 w-9 rounded-md hover:bg-accent flex items-center justify-center text-muted-foreground"
          aria-label={unread > 0 ? `Notifications, ${unread} unread` : "Notifications"}
        >
          <Bell className="h-4 w-4" />
          {unread > 0 && (
            <span className="absolute top-1 right-1 h-4 min-w-4 px-1 rounded-full bg-destructive text-destructive-foreground text-[10px] font-semibold flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 p-0">
        <div className="p-3 border-b border-border flex items-center justify-between gap-2">
          <div className="font-display font-semibold text-sm">Notifications</div>
          {q.data && q.data.length > 0 && (
            <div className="flex items-center">
              {unread > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllRead}
                  disabled={markReadMutation.isPending || clearAllMutation.isPending}
                  className="h-7 px-2 text-xs"
                >
                  <Check className="h-3 w-3 mr-1" /> Mark all
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => clearAllMutation.mutate()}
                disabled={markReadMutation.isPending || clearAllMutation.isPending}
                className="h-7 px-2 text-xs text-destructive hover:text-destructive"
              >
                <Trash2 className="h-3 w-3 mr-1" /> Clear all
              </Button>
            </div>
          )}
        </div>
        <div className="max-h-96 overflow-y-auto">
          {authError ? (
            <div className="p-8 text-center text-sm text-destructive">
              Couldn't connect to your account: {authError}
            </div>
          ) : !authReady || (userId && q.isLoading) ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              Loading notifications...
            </div>
          ) : !userId ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              Sign in to see your notifications.
            </div>
          ) : q.isError ? (
            <div className="p-8 text-center text-sm text-destructive">
              <p>Couldn't load notifications.</p>
              <Button variant="ghost" size="sm" onClick={() => void q.refetch()} className="mt-2">
                Try again
              </Button>
            </div>
          ) : q.data?.length === 0 ? (
            <div className="p-8 text-center text-sm text-muted-foreground">
              No notifications yet.
            </div>
          ) : (
            q.data?.map((n) => (
              <div
                key={n.id}
                className={`flex items-start gap-1 border-b border-border p-2 transition hover:bg-accent/50 ${!n.read_at ? "bg-primary/5" : ""}`}
              >
                <button
                  onClick={() => openNotification(n)}
                  disabled={markReadMutation.isPending || clearAllMutation.isPending || deleteNotificationMutation.isPending}
                  className="min-w-0 flex-1 p-1 text-left"
                >
                  <div className="flex items-start gap-2">
                    {!n.read_at && (
                      <span className="h-2 w-2 rounded-full bg-primary mt-1.5 shrink-0" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium line-clamp-1">{n.title}</div>
                      {n.body && (
                        <div className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
                          {n.body}
                        </div>
                      )}
                      <div className="text-[10px] text-muted-foreground mt-1">
                        {formatDistanceToNowStrict(new Date(n.created_at), { addSuffix: true })}
                      </div>
                    </div>
                  </div>
                </button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove notification: ${n.title}`}
                  title="Remove notification"
                  onClick={() => deleteNotificationMutation.mutate(n.id)}
                  disabled={markReadMutation.isPending || clearAllMutation.isPending || deleteNotificationMutation.isPending}
                  className="h-7 w-7 shrink-0 text-muted-foreground hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            ))
          )}
        </div>
      </PopoverContent>
    </Popover>
  );
}
