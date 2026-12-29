import { Button } from "@/components/ui/button";
import DepartmentStatistics from "./DepartmentStatistics";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import type { DepartmentWithRelations } from "./types";

interface Props {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    department: DepartmentWithRelations | null;
    onEdit: (department: DepartmentWithRelations) => void;
    onDelete: (department: DepartmentWithRelations) => void;
}

export default function DepartmentDrawer({
    open,
    onOpenChange,
    department,
    onEdit,
    onDelete,
}: Props) {
    if (!department) return null;
    console.log("Drawer opened:", department.name);
    const statistics = useQuery({
        queryKey: [
            "department-statistics",
            department.id,
        ],

        queryFn: async () => {


            const studentQuery = supabase
                .from("profiles")
                .select("*", {
                    count: "exact",
                    head: true,
                })
                .eq("department_id", department.id);

            if (department.college_id) {
                studentQuery.eq(
                    "college_id",
                    department.college_id
                );
            } else {
                studentQuery.is(
                    "college_id",
                    null
                );
            }

            const [

                students,

                semesters,

                subjects,

                notes,

                pyqs,

            ] = await Promise.all([

                studentQuery,

                supabase
                    .from("semesters")
                    .select("*", {
                        count: "exact",
                        head: true,
                    })
                    .eq("department_id", department.id),

                supabase
                    .from("subjects")
                    .select("*", {
                        count: "exact",
                        head: true,
                    })
                    .eq("department_id", department.id),

                supabase
                    .from("notes")
                    .select("*", {
                        count: "exact",
                        head: true,
                    })
                    .eq("department_id", department.id),

                supabase
                    .from("pyqs")
                    .select("*", {
                        count: "exact",
                        head: true,
                    })
                    .eq("department_id", department.id),

            ]);

            return {

                students:
                    students.count ?? 0,

                semesters:
                    semesters.count ?? 0,

                subjects:
                    subjects.count ?? 0,

                notes:
                    notes.count ?? 0,

                pyqs:
                    pyqs.count ?? 0,

            };

        },

    });

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent className="w-full overflow-y-auto sm:w-[520px] sm:max-w-[520px]">
                <SheetHeader>
                    <SheetTitle>
                        {department.name}
                    </SheetTitle>

                    <p className="text-sm text-muted-foreground">
                        Department
                    </p>
                </SheetHeader>

                <div className="mt-6">

                    <DepartmentStatistics
                        students={
                            statistics.data?.students ?? 0
                        }

                        semesters={
                            statistics.data?.semesters ?? 0
                        }

                        subjects={
                            statistics.data?.subjects ?? 0
                        }

                        notes={
                            statistics.data?.notes ?? 0
                        }

                        pyqs={
                            statistics.data?.pyqs ?? 0
                        }

                        onStudents={() => { }}
                        onSemesters={() => { }}
                        onSubjects={() => { }}
                        onNotes={() => { }}
                        onPyqs={() => { }}
                    />

                </div>

                <div className="mt-8 space-y-3">
                    <Button className="w-full" onClick={() => onEdit(department)}>
                        Edit department
                    </Button>

                    <Button
                        variant="destructive"
                        className="w-full"
                        onClick={() => {
                            if (confirm(`Delete "${department.name}"?`)) {
                                onDelete(department);
                                onOpenChange(false);
                            }
                        }}
                    >
                        Delete department
                    </Button>
                </div>
            </SheetContent>
        </Sheet>
    );
}
