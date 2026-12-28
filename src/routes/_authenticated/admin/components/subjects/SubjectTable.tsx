import { MoreHorizontal } from "lucide-react";
import SubjectManageDialog from "./SubjectManageDialog";
import { useState } from "react";

import { Button } from "@/components/ui/button";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import type {
    UniversityOption,
    CollegeOption,
    DepartmentOption,
    SubjectWithRelations,
} from "./types";

interface Props {
    subjects: SubjectWithRelations[];

    universities: UniversityOption[];
    colleges: CollegeOption[];
    departments: DepartmentOption[];

    searchTerm: string;

    universityFilter: string;
    collegeFilter: string;
    departmentFilter: string;

    onSearchChange: (value: string) => void;

    onUniversityFilterChange: (
        value: string
    ) => void;

    onCollegeFilterChange: (
        value: string
    ) => void;

    onDepartmentFilterChange: (
        value: string
    ) => void;

    onEdit: (
        subject: SubjectWithRelations
    ) => void;

    onDelete: (
        subject: SubjectWithRelations
    ) => void;
}

export default function SubjectTable({
    subjects,
    universities,
    colleges,
    departments,

    searchTerm,

    universityFilter,
    collegeFilter,
    departmentFilter,

    onSearchChange,
    onUniversityFilterChange,
    onCollegeFilterChange,
    onDepartmentFilterChange,

    onEdit,
    onDelete,
}: Props) {

    const [manageOpen, setManageOpen] =
        useState(false);

    const [selectedDepartment, setSelectedDepartment] =
        useState<DepartmentOption | null>(null);

    const [selectedDepartmentSubjects, setSelectedDepartmentSubjects] =
        useState<SubjectWithRelations[]>([]);
    // ============================================================
    // COLLEGES FOR SELECTED UNIVERSITY
    // ============================================================

    const filteredColleges =
        universityFilter === "all"
            ? colleges
            : colleges.filter(
                (college) =>
                    college.university_id ===
                    universityFilter
            );

    // ============================================================
    // DEPARTMENTS FOR CURRENT SCOPE
    // ============================================================

    const filteredDepartments =
        departments.filter((department) => {
            // All universities:
            // show only university-level departments
            if (universityFilter === "all") {
                return department.college_id === null;
            }

            // Selected university
            if (
                department.university_id !==
                universityFilter
            ) {
                return false;
            }

            // Selected college
            if (collegeFilter !== "all") {
                return (
                    department.college_id ===
                    collegeFilter
                );
            }

            // University selected but no college:
            // show only university-level departments
            return department.college_id === null;
        });

    // ============================================================
    // DEPARTMENT FILTER
    // ============================================================

    const visibleDepartments =
        departmentFilter === "all"
            ? filteredDepartments
            : filteredDepartments.filter(
                (department) =>
                    department.id ===
                    departmentFilter
            );

    // ============================================================
    // SUBJECT SEARCH
    // ============================================================

    const filteredSubjects =
        subjects.filter((subject) => {
            if (
                searchTerm.trim() === ""
            ) {
                return true;
            }

            return subject.name
                .toLowerCase()
                .includes(
                    searchTerm
                        .trim()
                        .toLowerCase()
                );
        });

    // ============================================================
    // GROUP SUBJECTS BY DEPARTMENT
    // ============================================================

    const groupedDepartments =
        visibleDepartments
            .map((department) => {
                const departmentSubjects =
                    filteredSubjects.filter(
                        (subject) =>
                            subject.department_id ===
                            department.id
                    );

                return {
                    department,
                    subjects:
                        departmentSubjects,
                };
            })
            .filter(
                (group) =>
                    group.subjects.length > 0
            );

    // ============================================================
    // LOCATION COLUMN
    // ============================================================

    const showUniversityColumn =
        collegeFilter === "all";

    const showCollegeColumn =
        collegeFilter !== "all";

    // ============================================================
    // UNIVERSITY CHANGE
    // ============================================================

    const handleUniversityChange = (
        value: string
    ) => {
        onUniversityFilterChange(
            value
        );

        onCollegeFilterChange(
            "all"
        );

        onDepartmentFilterChange(
            "all"
        );
    };

    // ============================================================
    // COLLEGE CHANGE
    // ============================================================

    const handleCollegeChange = (
        value: string
    ) => {
        onCollegeFilterChange(
            value
        );

        onDepartmentFilterChange(
            "all"
        );
    };

    // ============================================================
    // ACTION HANDLER
    //
    // One action button is shown for each department.
    //
    // For now the button opens the first subject only.
    // The next step will replace this with a searchable
    // Edit/Delete subject dialog.
    // ============================================================

    const handleDepartmentAction = (
        department: DepartmentOption,
        departmentSubjects: SubjectWithRelations[]
    ) => {
        setSelectedDepartment(
            department
        );

        setSelectedDepartmentSubjects(
            departmentSubjects
        );

        setManageOpen(true);
    };

    // ============================================================
    // RENDER
    // ============================================================

    return (
        <div className="space-y-4">

            {/* ======================================================
          FILTER BAR
      ====================================================== */}

            <div
                className="
          grid
          grid-cols-1
          gap-3
          md:grid-cols-4
        "
            >

                {/* SEARCH */}

                <input
                    value={searchTerm}
                    onChange={(event) =>
                        onSearchChange(
                            event.target.value
                        )
                    }
                    placeholder="Search Subject..."
                    className="
            h-11
            w-full
            rounded-lg
            border
            bg-background
            px-4
            text-sm
            outline-none
            transition
            focus:ring-2
            focus:ring-primary/20
          "
                />

                {/* UNIVERSITY */}

                <Select
                    value={
                        universityFilter
                    }
                    onValueChange={
                        handleUniversityChange
                    }
                >
                    <SelectTrigger className="h-11">
                        <SelectValue
                            placeholder="All Universities"
                        />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem value="all">
                            All Universities
                        </SelectItem>

                        {universities.map(
                            (university) => (
                                <SelectItem
                                    key={university.id}
                                    value={university.id}
                                >
                                    {university.name}
                                </SelectItem>
                            )
                        )}
                    </SelectContent>
                </Select>

                {/* COLLEGE */}

                <Select
                    value={
                        collegeFilter
                    }
                    onValueChange={
                        handleCollegeChange
                    }
                >
                    <SelectTrigger
                        className="h-11"
                        disabled={
                            universityFilter ===
                            "all"
                        }
                    >
                        <SelectValue
                            placeholder="All Colleges"
                        />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem value="all">
                            All Colleges
                        </SelectItem>

                        {filteredColleges.map(
                            (college) => (
                                <SelectItem
                                    key={college.id}
                                    value={college.id}
                                >
                                    {college.name}
                                </SelectItem>
                            )
                        )}
                    </SelectContent>
                </Select>

                {/* DEPARTMENT */}

                <Select
                    value={
                        departmentFilter
                    }
                    onValueChange={
                        onDepartmentFilterChange
                    }
                >
                    <SelectTrigger
                        className="h-11"
                        disabled={
                            universityFilter ===
                            "all"
                        }
                    >
                        <SelectValue
                            placeholder="All Departments"
                        />
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem value="all">
                            All Departments
                        </SelectItem>

                        {filteredDepartments.map(
                            (department) => (
                                <SelectItem
                                    key={department.id}
                                    value={department.id}
                                >
                                    {department.name}
                                </SelectItem>
                            )
                        )}
                    </SelectContent>
                </Select>

            </div>

            {/* ======================================================
          TABLE
      ====================================================== */}

            <div
                className="
          overflow-hidden
          rounded-xl
          border
          bg-background
        "
            >
                <div className="overflow-x-auto">

                    <table className="w-full">

                        {/* HEADER */}

                        <thead>
                            <tr
                                className="
                  border-b
                  bg-muted/30
                "
                            >

                                {showUniversityColumn && (
                                    <th
                                        className="
                      px-4
                      py-4
                      text-left
                      text-sm
                      font-medium
                    "
                                    >
                                        University
                                    </th>
                                )}

                                {showCollegeColumn && (
                                    <th
                                        className="
                      px-4
                      py-4
                      text-left
                      text-sm
                      font-medium
                    "
                                    >
                                        College
                                    </th>
                                )}

                                <th
                                    className="
                    px-4
                    py-4
                    text-left
                    text-sm
                    font-medium
                  "
                                >
                                    Department
                                </th>

                                <th
                                    className="
                    px-4
                    py-4
                    text-left
                    text-sm
                    font-medium
                  "
                                >
                                    Subjects
                                </th>

                                <th
                                    className="
                    px-4
                    py-4
                    text-right
                    text-sm
                    font-medium
                  "
                                >
                                    Actions
                                </th>

                            </tr>
                        </thead>

                        {/* BODY */}

                        <tbody>

                            {groupedDepartments.length ===
                                0 ? (

                                <tr>
                                    <td
                                        colSpan={
                                            showUniversityColumn
                                                ? 4
                                                : 4
                                        }
                                        className="
                      px-4
                      py-12
                      text-center
                      text-sm
                      text-muted-foreground
                    "
                                    >
                                        No subjects found.
                                    </td>
                                </tr>

                            ) : (

                                groupedDepartments.map(
                                    ({
                                        department,
                                        subjects:
                                        departmentSubjects,
                                    }) => {

                                        const university =
                                            universities.find(
                                                (item) =>
                                                    item.id ===
                                                    department.university_id
                                            );

                                        const college =
                                            colleges.find(
                                                (item) =>
                                                    item.id ===
                                                    department.college_id
                                            );

                                        return (
                                            <tr
                                                key={
                                                    department.id
                                                }
                                                className="
                          border-b
                          align-top
                          last:border-0
                        "
                                            >

                                                {/* UNIVERSITY */}

                                                {showUniversityColumn && (
                                                    <td
                                                        className="
                              px-4
                              py-4
                              text-sm
                              font-medium
                            "
                                                    >
                                                        {university?.name ??
                                                            "—"}
                                                    </td>
                                                )}

                                                {/* COLLEGE */}

                                                {showCollegeColumn && (
                                                    <td
                                                        className="
                              px-4
                              py-4
                              text-sm
                              font-medium
                            "
                                                    >
                                                        {college?.name ??
                                                            "—"}
                                                    </td>
                                                )}

                                                {/* DEPARTMENT */}

                                                <td
                                                    className="
                            px-4
                            py-4
                            text-sm
                            font-medium
                          "
                                                >
                                                    {department.name}
                                                </td>

                                                {/* SUBJECTS */}

                                                <td
                                                    className="
                            px-4
                            py-4
                            text-sm
                          "
                                                >
                                                    <div
                                                        className="
                              space-y-2
                            "
                                                    >

                                                        {departmentSubjects.map(
                                                            (
                                                                subject,
                                                                index
                                                            ) => (
                                                                <div
                                                                    key={
                                                                        subject.id
                                                                    }
                                                                    className="
                                    flex
                                    items-start
                                    gap-2
                                  "
                                                                >

                                                                    <span
                                                                        className="
                                      min-w-[30px]
                                      font-medium
                                    "
                                                                    >
                                                                        {index + 1})
                                                                    </span>

                                                                    <span>
                                                                        {
                                                                            subject.name
                                                                        }
                                                                    </span>

                                                                </div>
                                                            )
                                                        )}

                                                    </div>
                                                </td>

                                                {/* ONE ACTION BUTTON */}

                                                <td
                                                    className="
                            px-4
                            py-4
                            text-right
                          "
                                                >
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="icon"
                                                        title="Manage Subjects"
                                                        onClick={() =>
                                                            handleDepartmentAction(
                                                                department,
                                                                departmentSubjects
                                                            )
                                                        }
                                                    >
                                                        <MoreHorizontal
                                                            className="
                                h-4
                                w-4
                              "
                                                        />
                                                    </Button>
                                                </td>

                                            </tr>
                                        );
                                    }
                                )

                            )}

                        </tbody>

                    </table>

                </div>
            </div>

            <SubjectManageDialog
                open={manageOpen}
                onOpenChange={
                    setManageOpen
                }
                departmentName={
                    selectedDepartment?.name ??
                    ""
                }
                subjects={
                    selectedDepartmentSubjects
                }
                onEdit={onEdit}
                onDelete={onDelete}
            />

        </div>
    );
}