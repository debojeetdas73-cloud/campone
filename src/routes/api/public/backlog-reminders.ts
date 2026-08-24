import { createFileRoute } from "@tanstack/react-router";

type Milestone = "d7" | "d1" | "d0";

const LABEL: Record<Milestone, string> = {
  d7: "in 7 days",
  d1: "tomorrow",
  d0: "today",
};

function isoDay(offsetDays: number) {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export const Route = createFileRoute("/api/public/backlog-reminders")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const apikey = request.headers.get("apikey");
        const anon = process.env["SUPABASE_ANON_KEY"] ?? process.env["SUPABASE_PUBLISHABLE_KEY"];
        if (!anon || apikey !== anon) {
          return new Response("Unauthorized", { status: 401 });
        }

        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

        const targets: Array<{ milestone: Milestone; date: string }> = [
          { milestone: "d7", date: isoDay(7) },
          { milestone: "d1", date: isoDay(1) },
          { milestone: "d0", date: isoDay(0) },
        ];

        let sent = 0;

        for (const t of targets) {
          const { data: backlogs, error } = await supabaseAdmin
            .from("backlogs")
            .select("id, user_id, subject_name, semester_label, exam_date")
            .eq("status", "pending")
            .eq("exam_date", t.date);
          if (error) return new Response(error.message, { status: 500 });
          if (!backlogs?.length) continue;

          const { data: already } = await supabaseAdmin
            .from("backlog_reminders")
            .select("backlog_id")
            .eq("milestone", t.milestone)
            .in(
              "backlog_id",
              backlogs.map((b) => b.id),
            );
          const done = new Set((already ?? []).map((r) => r.backlog_id));

          for (const b of backlogs) {
            if (done.has(b.id)) continue;

            const { data: profile } = await supabaseAdmin
              .from("profiles")
              .select("university_id, college_id")
              .eq("user_id", b.user_id)
              .maybeSingle();
            if (!profile?.university_id) continue;

            const { error: notifyError } = await supabaseAdmin.from("notifications").insert({
              user_id: b.user_id,
              university_id: profile.university_id,
              college_id: profile.college_id,
              title: `Backlog exam ${LABEL[t.milestone]}: ${b.subject_name}`,
              body: `${b.subject_name} (${b.semester_label}) backlog exam is on ${b.exam_date}.`,
            });
            if (notifyError) continue;

            await supabaseAdmin
              .from("backlog_reminders")
              .insert({ backlog_id: b.id, user_id: b.user_id, milestone: t.milestone });
            sent += 1;
          }
        }

        return Response.json({ ok: true, sent });
      },
    },
  },
});
