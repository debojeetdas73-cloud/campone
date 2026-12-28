import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
    Building2,
    Users,
    BookOpen,
    GraduationCap,
    FileText,
    ClipboardList,
    CalendarDays,
} from "lucide-react";

import { Card } from "@/components/ui/card";

import { College } from "./types";

interface CollegeStatisticsProps {
    college: College;

    onOpenDepartments?: (
        universityId: string,
        collegeId: string
    ) => void;
}

export default function CollegeStatistics({
    college,
    onOpenDepartments,
}: CollegeStatisticsProps) {

    const { data: stats } = useQuery({
        queryKey: ["college-statistics", college.id],
        queryFn: async () => {
            const [
                departments,
                students,
                notes,
                pyqs,
                events,
            ] = await Promise.all([
                supabase
                    .from("departments")
                    .select("*", { count: "exact", head: true })
                    .eq("college_id", college.id),

                supabase
                    .from("profiles")
                    .select("*", { count: "exact", head: true })
                    .eq("college_id", college.id),

                supabase
                    .from("notes")
                    .select("*", { count: "exact", head: true })
                    .eq("college_id", college.id),

                supabase
                    .from("pyqs")
                    .select("*", { count: "exact", head: true })
                    .eq("college_id", college.id),

                supabase
                    .from("events")
                    .select("*", { count: "exact", head: true })
                    .eq("college_id", college.id),

            ]);

            return {
                departments: departments.count ?? 0,
                students: students.count ?? 0,
                notes: notes.count ?? 0,
                pyqs: pyqs.count ?? 0,
                events: events.count ?? 0,
            };
        },
    });

    const cards = [
        {
            title: "Departments",
            count: stats?.departments ?? 0,
            icon: Building2,
            color: "text-blue-500",
            route: "departments",
        },
        {
            title: "Students",
            count: stats?.departments ?? 0,
            icon: Users,
            color: "text-green-500",
            route: "students",
        },
        {
            title: "Notes",
            count: stats?.notes ?? 0,
            icon: FileText,
            color: "text-cyan-500",
            route: "notes",
        },
        {
            title: "PYQs",
            count: stats?.pyqs ?? 0,
            icon: ClipboardList,
            color: "text-pink-500",
            route: "pyqs",
        },
        {
            title: "Events",
            count: stats?.events ?? 0,
            icon: CalendarDays,
            color: "text-red-500",
            route: "events",
        },
    ];

    return (
        <div>

            <h2 className="text-xl font-semibold mb-4">

                Statistics

            </h2>

            <div className="grid grid-cols-2 gap-4">

                {cards.map((item) => {

                    const Icon = item.icon;

                    return (

                        <Card
                            key={item.title}
                            className="cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1 hover:border-primary"
                            onClick={() => {

                                switch (item.route) {

                                    case "departments":

                                        if (!college.university_id) {
                                            return;
                                        }

                                        onOpenDepartments?.(
                                            college.university_id,
                                            college.id
                                        );

                                        break;

                                    default:

                                        console.log(item.route);

                                }

                            }}
                        >

                            <div className="flex items-center justify-between p-5">

                                <div>

                                    <p className="text-sm text-muted-foreground">

                                        {item.title}

                                    </p>

                                    <h2 className="mt-2 text-3xl font-bold">

                                        {item.count}

                                    </h2>

                                </div>

                                <Icon
                                    className={`h-10 w-10 ${item.color}`}
                                />

                            </div>

                        </Card>

                    );

                })}

            </div>

        </div>
    );
}