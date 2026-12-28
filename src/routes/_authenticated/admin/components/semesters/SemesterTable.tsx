import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Pencil,
    Trash2,
    Plus,
    Printer,
} from "lucide-react";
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
import type {
    SemesterWithRelations,
    DepartmentOption,
} from "./types";

interface Props {
    departments: DepartmentOption[];
    semesters: SemesterWithRelations[];

    universities: UniversityOption[];

    colleges: CollegeOption[];

    search: string;

    selectedUniversity: string;

    selectedCollege: string;

    onSearchChange: (value: string) => void;

    onUniversityChange: (value: string) => void;

    onCollegeChange: (value: string) => void;

    onAdd: () => void;

    onEdit: (semester: SemesterWithRelations) => void;
    onDelete: (semester: SemesterWithRelations) => void;

    onPrint: () => void;


}

export default function SemesterTable({
    departments,
    semesters,

    universities,
    colleges,

    search,
    selectedUniversity,
    selectedCollege,

    onSearchChange,
    onUniversityChange,
    onCollegeChange,
    onAdd,
    onEdit,
    onDelete,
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

    const [selectedSemester, setSelectedSemester] = useState<
        Record<string, string>
    >({});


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

                        <div className="semester-no-print">

                            <Button
                                onClick={onPrint}
                            >
                                <Printer className="mr-2 h-4 w-4" />
                                Print
                            </Button>

                        </div>

                        <Button
                            onClick={onAdd}
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Add Semester
                        </Button>

                    </div>

                </div>
            </div>


            <Card className="border shadow-sm">

                <CardContent className="p-0">

                    <Table>

                        <TableHeader>

                            <TableRow>

                                <TableHead className="w-[35%]">
                                    Department
                                </TableHead>

                                <TableHead className="w-[45%]">
                                    Semester
                                </TableHead>

                                <TableHead className="text-right">
                                    Actions
                                </TableHead>

                            </TableRow>

                        </TableHeader>

                        <TableBody>

                            {departments.length === 0 ? (

                                <TableRow>

                                    <TableCell
                                        colSpan={3}
                                        className="text-center py-10"
                                    >

                                        No Department Found

                                    </TableCell>

                                </TableRow>

                            ) : (

                                departments.map((department) => {

                                    const departmentSemesters =
                                        semesters
                                            .filter(
                                                (semester) =>
                                                    semester.department_id ===
                                                    department.id
                                            )
                                            .sort(
                                                (a, b) =>
                                                    a.number - b.number
                                            );

                                    const selectedId =
                                        selectedSemester[
                                        department.id
                                        ] ??
                                        departmentSemesters[0]?.id ??
                                        "";

                                    const currentSemester =
                                        departmentSemesters.find(
                                            (semester) =>
                                                semester.id ===
                                                selectedId
                                        );

                                    return (
                                        <TableRow key={department.id}>

                                            {/* Department */}

                                            <TableCell>

                                                <div className="font-medium">
                                                    {department.name}
                                                </div>

                                            </TableCell>

                                            {/* Semester Dropdown */}

                                            <TableCell>

                                                <Select
                                                    value={selectedId}
                                                    onValueChange={(value) =>
                                                        setSelectedSemester((prev) => ({
                                                            ...prev,
                                                            [department.id]: value,
                                                        }))
                                                    }
                                                >

                                                    <SelectTrigger className="w-60">

                                                        <SelectValue placeholder="Select Semester" />

                                                    </SelectTrigger>

                                                    <SelectContent>

                                                        {departmentSemesters.length === 0 ? (

                                                            <SelectItem
                                                                value="no-semester"
                                                                disabled
                                                            >
                                                                No Semester Found
                                                            </SelectItem>

                                                        ) : (

                                                            departmentSemesters.map((semester) => (

                                                                <SelectItem
                                                                    key={semester.id}
                                                                    value={semester.id}
                                                                >

                                                                    Semester {semester.number}

                                                                </SelectItem>

                                                            ))

                                                        )}

                                                    </SelectContent>

                                                </Select>

                                            </TableCell>

                                            {/* Actions */}

                                            <TableCell className="text-right">

                                                <div className="flex justify-end gap-2">

                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        disabled={!currentSemester}
                                                        onClick={() => {
                                                            if (currentSemester) {
                                                                onEdit(currentSemester);
                                                            }
                                                        }}
                                                    >

                                                        <Pencil className="h-4 w-4" />

                                                    </Button>

                                                    <Button
                                                        variant="outline"
                                                        size="icon"
                                                        disabled={!currentSemester}
                                                        className="border-red-200 text-red-600 hover:bg-red-50"
                                                        onClick={() => {
                                                            if (currentSemester) {
                                                                onDelete(currentSemester);
                                                            }
                                                        }}
                                                    >

                                                        <Trash2 className="h-4 w-4" />

                                                    </Button>

                                                </div>

                                            </TableCell>

                                        </TableRow>

                                    );

                                })

                            )}

                        </TableBody>

                    </Table>

                </CardContent>

            </Card>
        </>
    );
}
