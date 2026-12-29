import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";

import { Badge } from "@/components/ui/badge";
import UniversityStats from "./UniversityStats";
import type { University } from "./types";
type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    university: University | null;

    onEdit: (university: University) => void;
    onDelete: (id: string) => void;
};

export default function UniversityDrawer({
    open,
    onOpenChange,
    university,
    onEdit,
    onDelete,
}: Props) {
    if (!university) return null;
    const { data: stats } = useQuery({
        queryKey: ["university-stats", university.id],

        enabled: !!university,

        queryFn: async () => {

            const [
                departments,
                colleges,
                profiles,
                notes,
                pyq,
            ] = await Promise.all([

                supabase
                    .from("departments")
                    .select("*", {
                        count: "exact",
                        head: true,
                    })
                    .eq("university_id", university.id),

                supabase
                    .from("colleges")
                    .select("*", {
                        count: "exact",
                        head: true,
                    })
                    .eq("university_id", university.id),

                supabase
                    .from("profiles")
                    .select("*", {
                        count: "exact",
                        head: true,
                    })
                    .eq("university_id", university.id),

                supabase
                    .from("notes")
                    .select("*", {
                        count: "exact",
                        head: true,
                    })
                    .eq("university_id", university.id),

                supabase
                    .from("pyqs")
                    .select("*", {
                        count: "exact",
                        head: true,
                    })
                    .eq("university_id", university.id),

            ]);

            return {

                departments: departments.count ?? 0,

                colleges: colleges.count ?? 0,

                students: profiles.count ?? 0,

                resources:
                    (notes.count ?? 0) +
                    (pyq.count ?? 0),

            };

        },

    });

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full overflow-y-auto sm:w-[520px] sm:max-w-[520px]">

                <SheetHeader>

                    <SheetTitle>
                        University Details
                    </SheetTitle>

                </SheetHeader>

                <div className="mt-6 flex flex-col items-center">

                    {university.logo_url ? (
                        <img
                            src={university.logo_url}
                            alt={university.name}
                            className="h-28 w-28 rounded-full border object-cover"
                        />
                    ) : (
                        <div className="h-28 w-28 rounded-full border bg-muted" />
                    )}

                    <h2 className="mt-4 text-2xl font-bold text-center">
                        {university.name}
                    </h2>

                    <p className="text-muted-foreground">
                        {university.short_name}
                    </p>

                    <Badge className="mt-3">
                        {university.institution_type}
                    </Badge>

                </div>

                <div className="mt-8 space-y-4">

                    <div className="flex justify-between">
                        <span className="font-medium">State</span>
                        <span>{university.state || "-"}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">City</span>
                        <span>{university.city || "-"}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">Website</span>
                        <span>{university.website || "-"}</span>
                    </div>

                    <div className="flex justify-between">
                        <span className="font-medium">Status</span>
                        <Badge>
                            {university.status}
                        </Badge>
                    </div>

                </div>
                <UniversityStats
                    departments={stats?.departments ?? 0}
                    colleges={stats?.colleges ?? 0}
                    resources={stats?.resources ?? 0}
                    students={stats?.students ?? 0}
                />

                <div className="mt-8 space-y-3">

                    <Button
                        className="w-full"
                        onClick={() => onEdit(university)}
                    >
                        Edit University
                    </Button>

                   
                    <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                            if (university.website) {
                                window.open(
                                    university.website,
                                    "_blank"
                                );
                            }
                        }}
                    >
                        Open Website
                    </Button>

                    <Button
                        variant="destructive"
                        className="w-full"
                        onClick={() => {

                            if (
                                confirm(
                                    `Delete "${university.name}"?`
                                )
                            ) {

                                onDelete(university.id);

                                onOpenChange(false);

                            }

                        }}
                    >
                        Delete University
                    </Button>

                </div>

            </SheetContent>
        </Sheet>
    );
}