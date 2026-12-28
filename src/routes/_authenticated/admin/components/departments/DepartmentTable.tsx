import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    UniversityOption,
    CollegeOption,
} from "./types";
import {
    Card,
    CardContent,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Eye, Pencil, Trash2 } from "lucide-react";
import type { DepartmentWithRelations } from "./types";

interface Props {
    departments: DepartmentWithRelations[];

    universities: UniversityOption[];

    colleges: CollegeOption[];

    search: string;

    selectedUniversity: string;

    selectedCollege: string;

    onSearchChange: (value: string) => void;

    onUniversityChange: (value: string) => void;

    onCollegeChange: (value: string) => void;

    onAdd: () => void;

    onEdit: (department: DepartmentWithRelations) => void;

    onDelete: (department: DepartmentWithRelations) => void;

    onView: (department: DepartmentWithRelations) => void;

    onPrint: () => void;


}

export default function DepartmentTable({
    departments,

    universities,
    colleges,

    search,
    selectedUniversity,
    selectedCollege,

    onSearchChange,
    onUniversityChange,
    onCollegeChange,

    onEdit,
    onDelete,
    onView,
    onPrint,
}: Props) {

    const filteredColleges = useMemo(() => {
        if (selectedUniversity === "all") {
            return [];
        }

        return colleges.filter(
            (college) =>
                college.university_id === selectedUniversity
        );
    }, [colleges, selectedUniversity]);

  
    const showUniversityColumn =
        selectedUniversity === "all";

    // Show College column if:
    // 1. All universities are selected (global view)
    // 2. A university is selected but "All Colleges" is selected
    const showCollegeColumn =
        selectedUniversity === "all" ||
        selectedCollege === "all";

    return (
        <>
            <div className="mb-6 flex flex-wrap items-center gap-3 justify-between">

                <div className="flex flex-wrap gap-3">

                    <Input
                        placeholder="Search Department..."
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="w-72"
                    />

                    <Select
                        value={selectedUniversity}
                        onValueChange={onUniversityChange}
                    >
                        <SelectTrigger className="w-64">
                            <SelectValue placeholder="All Universities" />
                        </SelectTrigger>

                        <SelectContent>

                            <SelectItem value="all">
                                All Universities
                            </SelectItem>

                            {universities.map((university) => (
                                <SelectItem
                                    key={university.id}
                                    value={university.id}
                                >
                                    {university.name}
                                </SelectItem>
                            ))}

                        </SelectContent>
                    </Select>

                    <Select
                        value={selectedCollege}
                        onValueChange={onCollegeChange}
                        disabled={selectedUniversity === "all"}
                    >
                        <SelectTrigger className="w-64">
                            <SelectValue placeholder="All Colleges" />
                        </SelectTrigger>

                        <SelectContent>

                            <SelectItem value="all">
                                All Colleges
                            </SelectItem>

                            <SelectItem value="university">
                                🏛 University Departments
                            </SelectItem>

                            {filteredColleges.map((college) => (
                                <SelectItem
                                    key={college.id}
                                    value={college.id}
                                >
                                    {college.name}
                                </SelectItem>
                            ))}

                        </SelectContent>
                    </Select>
                    <div className="flex items-center gap-2">

                        <Button
                            variant="outline"
                            onClick={onPrint}
                        >
                            🖨 Print
                        </Button>

                    </div>

                </div>
            </div>

          


            <Card className="border shadow-sm">
                <CardContent className="p-0">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="h-14 bg-muted/20 text-[15px] font-semibold text-black dark:text-white">
                                    Department
                                </TableHead>
                                {showCollegeColumn && (
                                    <TableHead className="h-14 bg-muted/20 text-[15px] font-semibold">
                                        College
                                    </TableHead>
                                )}

                                {showUniversityColumn && (
                                    <TableHead className="h-14 bg-muted/20 text-[15px] font-semibold">
                                        University
                                    </TableHead>
                                )}
                                <TableHead className="h-14 text-right bg-muted/20 text-[15px] font-semibold text-black dark:text-white">
                                    Actions
                                </TableHead>
                            </TableRow>
                        </TableHeader>

                        <TableBody>
                            {departments.length === 0 ? (
                                <TableRow>
                                    <TableCell
                                        colSpan={
                                            2 +
                                            (showCollegeColumn ? 1 : 0) +
                                            (showUniversityColumn ? 1 : 0)
                                        }
                                    >
                                        <div className="flex flex-col items-center gap-3">
                                            <div>
                                                {search || selectedUniversity !== "all" || selectedCollege !== "all"
                                                    ? "No departments match the selected filters."
                                                    : "No departments have been added yet."
                                                }
                                                <p className="text-sm text-muted-foreground">
                                                    Add your first department to get started.
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                    departments.map((department) => (
                                    <TableRow
                                        key={department.id}
                                        className="cursor-pointer h-20 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all"
                                        onClick={() => onView(department)}
                                    >
                                        <TableCell>
                                            <div className="flex flex-col">
                                                <span className="font-semibold">{department.name}</span>
                                                <span className="text-xs text-muted-foreground">
                                                    {department.code || "No code"}
                                                </span>
                                            </div>
                                        </TableCell>

                                        {showCollegeColumn && (
                                            <TableCell>
                                                {department.college?.name || "—"}
                                            </TableCell>
                                        )}

                                        {showUniversityColumn && (
                                            <TableCell>
                                                {department.university?.name || "—"}
                                            </TableCell>
                                        )}

                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-9 w-9 rounded-full"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onView(department);
                                                    }}
                                                    title="View"
                                                >
                                                    <Eye className="h-4 w-4" />
                                                </Button>

                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-9 w-9 rounded-full"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onEdit(department);
                                                    }}
                                                    title="Edit"
                                                >
                                                    <Pencil className="h-4 w-4" />
                                                </Button>

                                                <Button
                                                    variant="outline"
                                                    size="icon"
                                                    className="h-9 w-9 rounded-full border-red-200 text-red-600 hover:bg-red-50"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onDelete(department);
                                                    }}
                                                    title="Delete"
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>


                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </>
    );
}
