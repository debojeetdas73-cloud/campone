import { useMemo, useState } from "react";
import { Search, MoreHorizontal } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { supabase } from "@/integrations/supabase/client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useProfile } from "@/hooks/use-profile";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";


/* ============================================================
   TYPES
============================================================ */

type Profile = {
    user_id: string;
    full_name: string | null;
    email: string | null;
    university_id: string | null;
    college_id: string | null;
    department_id: string | null;
    semester_id: string | null;
};

type University = {
    id: string;
    name: string;
};

type College = {
    id: string;
    name: string;
    university_id: string | null;
};

type Department = {
    id: string;
    name: string;
    university_id: string | null;
    college_id: string | null;
};

type Semester = {
    id: string;
    number: number;
    department_id: string | null;
};

type Student = Profile & {
    role: string;
};


/* ============================================================
   COMPONENT
============================================================ */

export default function Students() {
    const { data: profileData } = useProfile();
    const isCollegeAdmin = profileData?.roles.includes("college_admin") ?? false;
    const assignedCollegeId = isCollegeAdmin
        ? profileData?.profile?.college_id ?? null
        : null;

    /* ==========================================================
       SEARCH
    ========================================================== */

    const [searchTerm, setSearchTerm] =
        useState("");


    /* ==========================================================
       FILTERS
    ========================================================== */

    const [universityFilter, setUniversityFilter] =
        useState("all");

    const [collegeFilter, setCollegeFilter] =
        useState("all");

    const [departmentFilter, setDepartmentFilter] =
        useState("all");

    const [semesterFilter, setSemesterFilter] =
        useState("all");


    /* ==========================================================
       STUDENT PROFILE
    ========================================================== */

    const [selectedStudent, setSelectedStudent] =
        useState<Student | null>(null);

    const [profileOpen, setProfileOpen] =
        useState(false);

    /* ==========================================================
       EDIT STUDENT
    ========================================================== */

    const [editMode, setEditMode] =
        useState(false);

    const [editName, setEditName] =
        useState("");

    const [editEmail, setEditEmail] =
        useState("");

    const [editUniversity, setEditUniversity] =
        useState("all");

    const [editCollege, setEditCollege] =
        useState("all");

    const [editDepartment, setEditDepartment] =
        useState("all");

    const [editSemester, setEditSemester] =
        useState("all");

    const [savingStudent, setSavingStudent] =
        useState(false);


    /* ==========================================================
       LOAD STUDENTS
    ========================================================== */

    const studentsQuery =
        useQuery({
            queryKey: ["admin-students", assignedCollegeId],

            queryFn: async () => {

                const {
                    data: roleRows,
                    error: roleError,
                } = await supabase
                    .from("user_roles")
                    .select(
                        "user_id, role"
                    )
                    .eq(
                        "role",
                        "student"
                    );


                if (roleError) {
                    throw roleError;
                }


                if (
                    !roleRows ||
                    roleRows.length === 0
                ) {
                    return [];
                }


                const userIds =
                    roleRows.map(
                        (row) =>
                            row.user_id
                    );


                const {
                    data: profiles,
                    error: profileError,
                } = await supabase
                    .from("profiles")
                    .select(
                        `
                        user_id,
                        full_name,
                        email,
                        university_id,
                        college_id,
                        department_id,
                        semester_id
                        `
                    )
                    .in(
                        "user_id",
                        userIds
                    );


                if (profileError) {
                    throw profileError;
                }


                const roleMap =
                    new Map(
                        roleRows.map(
                            (row) => [
                                row.user_id,
                                row.role,
                            ]
                        )
                    );


                return (profiles ?? []).filter((profile) =>
                    assignedCollegeId ? profile.college_id === assignedCollegeId : true,
                ).map(
                    (profile) => ({
                        ...profile,
                        role:
                            roleMap.get(
                                profile.user_id
                            ) ??
                            "student",
                    })
                ) as Student[];

            },

            staleTime: 30_000,
        });


    /* ==========================================================
       LOAD UNIVERSITIES
    ========================================================== */

    const universitiesQuery =
        useQuery({
            queryKey: ["admin-student-universities", assignedCollegeId],

            queryFn: async () => {

                const {
                    data,
                    error,
                } = await supabase
                    .from("universities")
                    .select(
                        "id, name"
                    )
                    .order("name");


                if (error) {
                    throw error;
                }


                return (data ?? []).filter((university) =>
                    assignedCollegeId
                        ? university.id === profileData?.profile?.university_id
                        : true,
                ) as University[];

            },

            staleTime: 60_000,
        });


    /* ==========================================================
       LOAD COLLEGES
    ========================================================== */

    const collegesQuery =
        useQuery({
            queryKey: ["admin-student-colleges", assignedCollegeId],

            queryFn: async () => {

                const {
                    data,
                    error,
                } = await supabase
                    .from("colleges")
                    .select(
                        `
                        id,
                        name,
                        university_id
                        `
                    )
                    .order("name");


                if (error) {
                    throw error;
                }


                return (data ?? []).filter((college) =>
                    assignedCollegeId ? college.id === assignedCollegeId : true,
                ) as College[];

            },

            staleTime: 60_000,
        });


    /* ==========================================================
       LOAD DEPARTMENTS
    ========================================================== */

    const departmentsQuery =
        useQuery({
            queryKey: ["admin-student-departments", assignedCollegeId],

            queryFn: async () => {

                const {
                    data,
                    error,
                } = await supabase
                    .from("departments")
                    .select(
                        `
                        id,
                        name,
                        university_id,
                        college_id
                        `
                    )
                    .order("name");


                if (error) {
                    throw error;
                }


                return (data ?? []).filter((department) =>
                    assignedCollegeId ? department.college_id === assignedCollegeId : true,
                ) as Department[];

            },

            staleTime: 60_000,
        });


    /* ==========================================================
       LOAD SEMESTERS
    ========================================================== */

    const semestersQuery =
        useQuery({
            queryKey: ["admin-student-semesters", assignedCollegeId],

            queryFn: async () => {

                const {
                    data,
                    error,
                } = await supabase
                    .from("semesters")
                    .select(
                        `
                        id,
                        number,
                        department_id
                        `
                    )
                    .order(
                        "number",
                        {
                            ascending: true,
                        }
                    );


                if (error) {
                    throw error;
                }


                return (
                    data ?? []
                ) as Semester[];

            },

            staleTime: 60_000,
        });


    /* ==========================================================
       MAPS
    ========================================================== */

    const universityMap =
        useMemo(() => {

            return new Map(
                (
                    universitiesQuery.data ??
                    []
                ).map(
                    (item) => [
                        item.id,
                        item.name,
                    ]
                )
            );

        }, [
            universitiesQuery.data,
        ]);


    const collegeMap =
        useMemo(() => {

            return new Map(
                (
                    collegesQuery.data ??
                    []
                ).map(
                    (item) => [
                        item.id,
                        item.name,
                    ]
                )
            );

        }, [
            collegesQuery.data,
        ]);


    const departmentMap =
        useMemo(() => {

            return new Map(
                (
                    departmentsQuery.data ??
                    []
                ).map(
                    (item) => [
                        item.id,
                        item.name,
                    ]
                )
            );

        }, [
            departmentsQuery.data,
        ]);


    const semesterMap =
        useMemo(() => {

            return new Map(
                (
                    semestersQuery.data ??
                    []
                ).map(
                    (item) => [
                        item.id,
                        `Semester ${item.number}`,
                    ]
                )
            );

        }, [
            semestersQuery.data,
        ]);


    /* ==========================================================
       FILTERED COLLEGES
    ========================================================== */

    const filteredColleges =
        useMemo(() => {

            const colleges =
                collegesQuery.data ?? [];


            if (
                universityFilter ===
                "all"
            ) {
                return colleges;
            }


            return colleges.filter(
                (college) =>
                    college.university_id ===
                    universityFilter
            );

        }, [
            collegesQuery.data,
            universityFilter,
        ]);


    /* ==========================================================
       FILTERED DEPARTMENTS

       University selected + All Colleges
       = university-level departments only.

       University + Specific College
       = that college's departments only.
    ========================================================== */

    const filteredDepartments =
        useMemo(() => {

            const departments =
                departmentsQuery.data ?? [];


            return departments.filter(
                (department) => {

                    if (
                        universityFilter ===
                        "all"
                    ) {
                        return false;
                    }


                    if (
                        department.university_id !==
                        universityFilter
                    ) {
                        return false;
                    }


                    if (
                        collegeFilter ===
                        "all"
                    ) {

                        return (
                            department.college_id ===
                            null
                        );

                    }


                    return (
                        department.college_id ===
                        collegeFilter
                    );

                }
            );

        }, [
            departmentsQuery.data,
            universityFilter,
            collegeFilter,
        ]);


    /* ==========================================================
       FILTERED SEMESTERS
    ========================================================== */

    const filteredSemesters =
        useMemo(() => {

            const semesters =
                semestersQuery.data ?? [];


            if (
                departmentFilter ===
                "all"
            ) {

                const departmentIds =
                    new Set(
                        filteredDepartments.map(
                            (department) =>
                                department.id
                        )
                    );


                return semesters.filter(
                    (semester) =>
                        semester.department_id &&
                        departmentIds.has(
                            semester.department_id
                        )
                );

            }


            return semesters.filter(
                (semester) =>
                    semester.department_id ===
                    departmentFilter
            );

        }, [
            semestersQuery.data,
            departmentFilter,
            filteredDepartments,
        ]);


    /* ==========================================================
       FILTER STUDENTS
    ========================================================== */

    const filteredStudents =
        useMemo(() => {

            const students =
                studentsQuery.data ?? [];


            const search =
                searchTerm
                    .trim()
                    .toLowerCase();


            return students.filter(
                (student) => {

                    /* UNIVERSITY */

                    if (
                        universityFilter !==
                        "all" &&
                        student.university_id !==
                        universityFilter
                    ) {
                        return false;
                    }


                    /* COLLEGE */

                    if (
                        collegeFilter !==
                        "all" &&
                        student.college_id !==
                        collegeFilter
                    ) {
                        return false;
                    }


                    /* DEPARTMENT */

                    if (
                        departmentFilter !==
                        "all" &&
                        student.department_id !==
                        departmentFilter
                    ) {
                        return false;
                    }


                    /* SEMESTER */

                    if (
                        semesterFilter !==
                        "all" &&
                        student.semester_id !==
                        semesterFilter
                    ) {
                        return false;
                    }


                    /* SEARCH */

                    if (!search) {
                        return true;
                    }


                    const name =
                        student.full_name ??
                        "";

                    const email =
                        student.email ??
                        "";

                    const university =
                        student.university_id
                            ? universityMap.get(
                                student.university_id
                            ) ?? ""
                            : "";

                    const college =
                        student.college_id
                            ? collegeMap.get(
                                student.college_id
                            ) ?? ""
                            : "";

                    const department =
                        student.department_id
                            ? departmentMap.get(
                                student.department_id
                            ) ?? ""
                            : "";

                    const semester =
                        student.semester_id
                            ? semesterMap.get(
                                student.semester_id
                            ) ?? ""
                            : "";


                    const combined =
                        `
                        ${name}
                        ${email}
                        ${university}
                        ${college}
                        ${department}
                        ${semester}
                        `
                            .toLowerCase();


                    return combined.includes(
                        search
                    );

                }
            );

        }, [
            studentsQuery.data,
            searchTerm,
            universityFilter,
            collegeFilter,
            departmentFilter,
            semesterFilter,
            universityMap,
            collegeMap,
            departmentMap,
            semesterMap,
        ]);


    /* ==========================================================
       UNIVERSITY CHANGE
    ========================================================== */

    const handleUniversityChange =
        (value: string) => {

            setUniversityFilter(
                value
            );

            setCollegeFilter(
                "all"
            );

            setDepartmentFilter(
                "all"
            );

            setSemesterFilter(
                "all"
            );

        };


    /* ==========================================================
       COLLEGE CHANGE
    ========================================================== */

    const handleCollegeChange =
        (value: string) => {

            setCollegeFilter(
                value
            );

            setDepartmentFilter(
                "all"
            );

            setSemesterFilter(
                "all"
            );

        };


    /* ==========================================================
       DEPARTMENT CHANGE
    ========================================================== */

    const handleDepartmentChange =
        (value: string) => {

            setDepartmentFilter(
                value
            );

            setSemesterFilter(
                "all"
            );

        };


    /* ==========================================================
       OPEN PROFILE
    ========================================================== */

    const openStudentProfile =
        (student: Student) => {

            setSelectedStudent(
                student
            );

            setProfileOpen(
                true
            );

        };


    /* ==========================================================
       CLOSE PROFILE
    ========================================================== */

    const closeStudentProfile =
        () => {

            setProfileOpen(
                false
            );

            setEditMode(
                false
            );

            setSelectedStudent(
                null
            );

        };


    /* ==========================================================
       START EDITING
    ========================================================== */

    const startEditingStudent =
        (student: Student) => {

            setEditName(
                student.full_name ?? ""
            );

            setEditEmail(
                student.email ?? ""
            );

            setEditUniversity(
                student.university_id ?? "all"
            );

            setEditCollege(
                student.college_id ?? "all"
            );

            setEditDepartment(
                student.department_id ?? "all"
            );

            setEditSemester(
                student.semester_id ?? "all"
            );

            setEditMode(true);
        };


    /* ==========================================================
       EDIT COLLEGES
    ========================================================== */

    const editColleges =
        useMemo(() => {

            if (editUniversity === "all") {
                return [];
            }

            return (
                collegesQuery.data ?? []
            ).filter(
                (college) =>
                    college.university_id ===
                    editUniversity
            );

        }, [
            collegesQuery.data,
            editUniversity,
        ]);


    /* ==========================================================
       EDIT DEPARTMENTS
    ========================================================== */

    const editDepartments =
        useMemo(() => {

            if (editUniversity === "all") {
                return [];
            }

            return (
                departmentsQuery.data ?? []
            ).filter(
                (department) => {

                    if (
                        department.university_id !==
                        editUniversity
                    ) {
                        return false;
                    }

                    if (
                        editCollege === "all"
                    ) {
                        return (
                            department.college_id ===
                            null
                        );
                    }

                    return (
                        department.college_id ===
                        editCollege
                    );
                }
            );

        }, [
            departmentsQuery.data,
            editUniversity,
            editCollege,
        ]);


    /* ==========================================================
       EDIT SEMESTERS
    ========================================================== */

    const editSemesters =
        useMemo(() => {

            if (editDepartment === "all") {
                return [];
            }

            return (
                semestersQuery.data ?? []
            ).filter(
                (semester) =>
                    semester.department_id ===
                    editDepartment
            );

        }, [
            semestersQuery.data,
            editDepartment,
        ]);


    /* ==========================================================
       SAVE STUDENT CHANGES
    ========================================================== */

    const saveStudentChanges =
        async () => {

            if (!selectedStudent) {
                return;
            }

            try {

                setSavingStudent(true);

                const { error } =
                    await supabase
                        .from("profiles")
                        .update({
                            full_name:
                                editName.trim() ||
                                null,

                            email:
                                editEmail.trim() ||
                                null,

                            university_id:
                                editUniversity ===
                                    "all"
                                    ? null
                                    : editUniversity,

                            college_id:
                                editCollege ===
                                    "all"
                                    ? null
                                    : editCollege,

                            department_id:
                                editDepartment ===
                                    "all"
                                    ? null
                                    : editDepartment,

                            semester_id:
                                editSemester ===
                                    "all"
                                    ? null
                                    : editSemester,
                        })
                        .eq(
                            "user_id",
                            selectedStudent.user_id
                        );

                if (error) {
                    throw error;
                }

                await studentsQuery.refetch();

                const updatedStudent: Student = {
                    ...selectedStudent,
                    full_name:
                        editName.trim() ||
                        null,
                    email:
                        editEmail.trim() ||
                        null,
                    university_id:
                        editUniversity ===
                            "all"
                            ? null
                            : editUniversity,
                    college_id:
                        editCollege ===
                            "all"
                            ? null
                            : editCollege,
                    department_id:
                        editDepartment ===
                            "all"
                            ? null
                            : editDepartment,
                    semester_id:
                        editSemester ===
                            "all"
                            ? null
                            : editSemester,
                };

                setSelectedStudent(
                    updatedStudent
                );

                setEditMode(false);

            } catch (error) {

                console.error(
                    "Failed to save student:",
                    error
                );

                alert(
                    "Failed to save student. Check the browser console for details."
                );

            } finally {

                setSavingStudent(false);
            }
        };


    /* ==========================================================
       LOADING
    ========================================================== */

    if (
        studentsQuery.isLoading ||
        universitiesQuery.isLoading ||
        collegesQuery.isLoading ||
        departmentsQuery.isLoading ||
        semestersQuery.isLoading
    ) {

        return (
            <div className="py-10 text-center text-muted-foreground">
                Loading students...
            </div>
        );

    }


    /* ==========================================================
       ERROR
    ========================================================== */

    if (
        studentsQuery.isError ||
        universitiesQuery.isError ||
        collegesQuery.isError ||
        departmentsQuery.isError ||
        semestersQuery.isError
    ) {

        return (
            <div className="py-10 text-center">

                <p className="text-destructive">
                    Failed to load students.
                </p>

                <p className="mt-2 text-sm text-muted-foreground">
                    Please check your Supabase
                    permissions and database
                    columns, then try again.
                </p>

            </div>
        );

    }


    /* ==========================================================
       MAIN UI
    ========================================================== */

    return (
        <div className="space-y-6">

            {/* ==================================================
                HEADER
            ================================================== */}

            <div>

                <h1 className="text-3xl font-semibold tracking-tight">
                    Students
                </h1>

                <p className="mt-1 text-muted-foreground">
                    View students registered on CampOne.
                </p>

            </div>


            {/* ==================================================
                FILTERS
            ================================================== */}

            <div
                className="
                    grid
                    gap-3
                    md:grid-cols-2
                    xl:grid-cols-4
                "
            >

                {/* SEARCH */}

                <div className="relative">

                    <Search
                        className="
                            absolute
                            left-3
                            top-1/2
                            h-4
                            w-4
                            -translate-y-1/2
                            text-muted-foreground
                        "
                    />

                    <Input
                        value={
                            searchTerm
                        }
                        onChange={(
                            event
                        ) =>
                            setSearchTerm(
                                event.target.value
                            )
                        }
                        placeholder="Search Student..."
                        className="pl-10"
                    />

                </div>


                {/* UNIVERSITY */}

                <Select
                    value={
                        universityFilter
                    }
                    onValueChange={
                        handleUniversityChange
                    }
                >

                    <SelectTrigger>
                        <SelectValue placeholder="All Universities" />
                    </SelectTrigger>

                    <SelectContent className="z-[100]">

                        <SelectItem value="all">
                            All Universities
                        </SelectItem>

                        {(
                            universitiesQuery.data ??
                            []
                        ).map(
                            (university) => (

                                <SelectItem
                                    key={
                                        university.id
                                    }
                                    value={
                                        university.id
                                    }
                                >
                                    {
                                        university.name
                                    }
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
                    disabled={
                        universityFilter ===
                        "all"
                    }
                >

                    <SelectTrigger>

                        <SelectValue
                            placeholder={
                                universityFilter ===
                                    "all"
                                    ? "Select University first"
                                    : "All Colleges"
                            }
                        />

                    </SelectTrigger>

                    <SelectContent className="z-[100]">

                        <SelectItem value="all">
                            All Colleges
                        </SelectItem>

                        {filteredColleges.map(
                            (college) => (

                                <SelectItem
                                    key={
                                        college.id
                                    }
                                    value={
                                        college.id
                                    }
                                >
                                    {
                                        college.name
                                    }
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
                        handleDepartmentChange
                    }
                    disabled={
                        universityFilter ===
                        "all"
                    }
                >

                    <SelectTrigger>

                        <SelectValue
                            placeholder={
                                universityFilter ===
                                    "all"
                                    ? "Select University first"
                                    : "All Departments"
                            }
                        />

                    </SelectTrigger>

                    <SelectContent className="z-[100]">

                        <SelectItem value="all">
                            All Departments
                        </SelectItem>

                        {filteredDepartments.map(
                            (department) => (

                                <SelectItem
                                    key={
                                        department.id
                                    }
                                    value={
                                        department.id
                                    }
                                >
                                    {
                                        department.name
                                    }
                                </SelectItem>

                            )
                        )}

                    </SelectContent>

                </Select>


                {/* SEMESTER */}

                <Select
                    value={
                        semesterFilter
                    }
                    onValueChange={
                        setSemesterFilter
                    }
                    disabled={
                        departmentFilter ===
                        "all"
                    }
                >

                    <SelectTrigger>

                        <SelectValue
                            placeholder={
                                departmentFilter ===
                                    "all"
                                    ? "Select Department first"
                                    : "All Semesters"
                            }
                        />

                    </SelectTrigger>

                    <SelectContent className="z-[100]">

                        <SelectItem value="all">
                            All Semesters
                        </SelectItem>

                        {filteredSemesters.map(
                            (semester) => (

                                <SelectItem
                                    key={
                                        semester.id
                                    }
                                    value={
                                        semester.id
                                    }
                                >
                                    Semester{" "}
                                    {
                                        semester.number
                                    }
                                </SelectItem>

                            )
                        )}

                    </SelectContent>

                </Select>

            </div>


            {/* ==================================================
                TABLE
            ================================================== */}

            <div
                className="
                    overflow-hidden
                    rounded-xl
                    border
                    bg-background
                "
            >

                <div className="overflow-x-auto">

                    <table
                        className="
                            w-full
                            text-sm
                        "
                    >

                        <thead
                            className="
                                border-b
                                bg-muted/40
                            "
                        >

                            <tr>

                                <th className="px-6 py-4 text-left font-semibold">
                                    Name
                                </th>

                                <th className="px-6 py-4 text-left font-semibold">
                                    Email
                                </th>

                                <th className="px-6 py-4 text-left font-semibold">
                                    University
                                </th>

                                <th className="px-6 py-4 text-left font-semibold">
                                    College
                                </th>

                                <th className="px-6 py-4 text-left font-semibold">
                                    Dept
                                </th>

                                <th className="px-6 py-4 text-left font-semibold">
                                    Semester
                                </th>

                                <th className="px-6 py-4 text-left font-semibold">
                                    Role
                                </th>

                                <th className="px-6 py-4 text-right font-semibold">
                                    Actions
                                </th>

                            </tr>

                        </thead>


                        <tbody>

                            {filteredStudents.length ===
                                0 ? (

                                <tr>

                                    <td
                                        colSpan={8}
                                        className="
                                            px-6
                                            py-12
                                            text-center
                                            text-muted-foreground
                                        "
                                    >

                                        {searchTerm ||
                                            universityFilter !==
                                            "all" ||
                                            collegeFilter !==
                                            "all" ||
                                            departmentFilter !==
                                            "all" ||
                                            semesterFilter !==
                                            "all"
                                            ? "No students found for the selected filters."
                                            : "No students registered yet."}

                                    </td>

                                </tr>

                            ) : (

                                filteredStudents.map(
                                    (student) => {

                                        const university =
                                            student.university_id
                                                ? universityMap.get(
                                                    student.university_id
                                                )
                                                : null;


                                        const college =
                                            student.college_id
                                                ? collegeMap.get(
                                                    student.college_id
                                                )
                                                : null;


                                        const department =
                                            student.department_id
                                                ? departmentMap.get(
                                                    student.department_id
                                                )
                                                : null;


                                        const semester =
                                            student.semester_id
                                                ? semesterMap.get(
                                                    student.semester_id
                                                )
                                                : null;


                                        return (

                                            <tr
                                                key={
                                                    student.user_id
                                                }
                                                className="
                                                    border-b
                                                    last:border-b-0
                                                    hover:bg-muted/30
                                                "
                                            >

                                                {/* NAME */}

                                                <td className="px-6 py-4">

                                                    <span className="font-medium">
                                                        {
                                                            student.full_name ??
                                                            "—"
                                                        }
                                                    </span>

                                                </td>


                                                {/* EMAIL */}

                                                <td
                                                    className="
                                                        px-6
                                                        py-4
                                                        text-muted-foreground
                                                    "
                                                >
                                                    {
                                                        student.email ??
                                                        "—"
                                                    }
                                                </td>


                                                {/* UNIVERSITY */}

                                                <td className="px-6 py-4">
                                                    {
                                                        university ??
                                                        "—"
                                                    }
                                                </td>


                                                {/* COLLEGE */}

                                                <td className="px-6 py-4">
                                                    {
                                                        college ??
                                                        "—"
                                                    }
                                                </td>


                                                {/* DEPARTMENT */}

                                                <td className="px-6 py-4">
                                                    {
                                                        department ??
                                                        "—"
                                                    }
                                                </td>


                                                {/* SEMESTER */}

                                                <td className="px-6 py-4">
                                                    {
                                                        semester ??
                                                        "—"
                                                    }
                                                </td>


                                                {/* ROLE */}

                                                <td className="px-6 py-4">

                                                    <span
                                                        className="
                                                            inline-flex
                                                            rounded-full
                                                            bg-muted
                                                            px-3
                                                            py-1
                                                            text-xs
                                                            font-medium
                                                        "
                                                    >
                                                        Student
                                                    </span>

                                                </td>


                                                {/* ACTION */}

                                                <td
                                                    className="
                                                        px-6
                                                        py-4
                                                        text-right
                                                    "
                                                >

                                                    <Button
                                                        type="button"
                                                        variant="ghost"
                                                        size="icon"
                                                        title="View student"
                                                        onClick={() =>
                                                            openStudentProfile(
                                                                student
                                                            )
                                                        }
                                                    >
                                                        View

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


            {/* ==================================================
                COUNT
            ================================================== */}

            <div
                className="
                    text-sm
                    text-muted-foreground
                "
            >

                Showing{" "}

                <span
                    className="
                        font-medium
                        text-foreground
                    "
                >
                    {
                        filteredStudents.length
                    }
                </span>{" "}

                student
                {
                    filteredStudents.length ===
                        1
                        ? ""
                        : "s"
                }

            </div>


            {/* ==================================================
                STUDENT PROFILE OVERLAY
            ================================================== */}

            {profileOpen &&
                selectedStudent && (

                    <div
                        className="
                            fixed
                            inset-0
                            z-50
                            flex
                            items-center
                            justify-center
                            bg-black/50
                            p-4
                        "
                        onClick={
                            closeStudentProfile
                        }
                    >

                        <div
                            className="
                                w-full
                                max-w-lg
                                max-h-[90vh]
                                overflow-y-auto
                                rounded-xl
                                border
                                bg-background
                                p-6
                                shadow-2xl
                            "
                            onClick={(event) =>
                                event.stopPropagation()
                            }
                        >

                            {/* HEADER */}

                            <div
                                className="
                                    mb-6
                                    flex
                                    items-start
                                    justify-between
                                    gap-4
                                "
                            >

                                <div>

                                    <h2
                                        className="
                                            text-xl
                                            font-semibold
                                        "
                                    >
                                        {editMode
                                            ? "Edit Student"
                                            : "Student Profile"}
                                    </h2>

                                    <p
                                        className="
                                            mt-1
                                            text-sm
                                            text-muted-foreground
                                        "
                                    >
                                        {editMode
                                            ? "Update student information."
                                            : "Student account and academic information."}
                                    </p>

                                </div>

                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    onClick={
                                        closeStudentProfile
                                    }
                                >
                                    ×
                                </Button>

                            </div>


                            {/* EDIT MODE */}

                            {editMode ? (

                                <div className="space-y-5">

                                    {/* NAME */}

                                    <div>

                                        <label
                                            className="
                                                mb-2
                                                block
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            Name
                                        </label>

                                        <Input
                                            value={
                                                editName
                                            }
                                            onChange={(event) =>
                                                setEditName(
                                                    event.target.value
                                                )
                                            }
                                            placeholder="Enter student name"
                                        />

                                    </div>


                                    {/* EMAIL */}

                                    <div>

                                        <label
                                            className="
                                                mb-2
                                                block
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            Email
                                        </label>

                                        <Input
                                            type="email"
                                            value={
                                                editEmail
                                            }
                                            onChange={(event) =>
                                                setEditEmail(
                                                    event.target.value
                                                )
                                            }
                                            placeholder="Enter email"
                                        />

                                    </div>


                                    {/* UNIVERSITY */}

                                    <div>

                                        <label
                                            className="
                                                mb-2
                                                block
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            University
                                        </label>

                                        <Select
                                            value={
                                                editUniversity
                                            }
                                            onValueChange={(value) => {

                                                setEditUniversity(
                                                    value
                                                );

                                                setEditCollege(
                                                    "all"
                                                );

                                                setEditDepartment(
                                                    "all"
                                                );

                                                setEditSemester(
                                                    "all"
                                                );

                                            }}
                                        >

                                            <SelectTrigger>
                                                <SelectValue
                                                    placeholder="Select University"
                                                />
                                            </SelectTrigger>

                                            <SelectContent className="z-[100]">

                                                <SelectItem value="all">
                                                    Select University
                                                </SelectItem>

                                                {(
                                                    universitiesQuery.data ??
                                                    []
                                                ).map(
                                                    (university) => (

                                                        <SelectItem
                                                            key={
                                                                university.id
                                                            }
                                                            value={
                                                                university.id
                                                            }
                                                        >
                                                            {
                                                                university.name
                                                            }
                                                        </SelectItem>

                                                    )
                                                )}

                                            </SelectContent>

                                        </Select>

                                    </div>


                                    {/* COLLEGE */}

                                    <div>

                                        <label
                                            className="
                                                mb-2
                                                block
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            College
                                        </label>

                                        <Select
                                            value={
                                                editCollege
                                            }
                                            onValueChange={(value) => {

                                                setEditCollege(
                                                    value
                                                );

                                                setEditDepartment(
                                                    "all"
                                                );

                                                setEditSemester(
                                                    "all"
                                                );

                                            }}
                                            disabled={
                                                editUniversity ===
                                                "all"
                                            }
                                        >

                                            <SelectTrigger>

                                                <SelectValue
                                                    placeholder={
                                                        editUniversity ===
                                                            "all"
                                                            ? "Select University first"
                                                            : "Select College"
                                                    }
                                                />

                                            </SelectTrigger>

                                            <SelectContent className="z-[100]">

                                                <SelectItem value="all">
                                                    University Level / No College
                                                </SelectItem>

                                                {editColleges.map(
                                                    (college) => (

                                                        <SelectItem
                                                            key={
                                                                college.id
                                                            }
                                                            value={
                                                                college.id
                                                            }
                                                        >
                                                            {
                                                                college.name
                                                            }
                                                        </SelectItem>

                                                    )
                                                )}

                                            </SelectContent>

                                        </Select>

                                    </div>


                                    {/* DEPARTMENT */}

                                    <div>

                                        <label
                                            className="
                                                mb-2
                                                block
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            Department
                                        </label>

                                        <Select
                                            value={
                                                editDepartment
                                            }
                                            onValueChange={(value) => {

                                                setEditDepartment(
                                                    value
                                                );

                                                setEditSemester(
                                                    "all"
                                                );

                                            }}
                                            disabled={
                                                editUniversity ===
                                                "all"
                                            }
                                        >

                                            <SelectTrigger>

                                                <SelectValue
                                                    placeholder={
                                                        editUniversity ===
                                                            "all"
                                                            ? "Select University first"
                                                            : "Select Department"
                                                    }
                                                />

                                            </SelectTrigger>

                                            <SelectContent className="z-[100]">

                                                <SelectItem value="all">
                                                    Select Department
                                                </SelectItem>

                                                {editDepartments.map(
                                                    (department) => (

                                                        <SelectItem
                                                            key={
                                                                department.id
                                                            }
                                                            value={
                                                                department.id
                                                            }
                                                        >
                                                            {
                                                                department.name
                                                            }
                                                        </SelectItem>

                                                    )
                                                )}

                                            </SelectContent>

                                        </Select>

                                    </div>


                                    {/* SEMESTER */}

                                    <div>

                                        <label
                                            className="
                                                mb-2
                                                block
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            Semester
                                        </label>

                                        <Select
                                            value={
                                                editSemester
                                            }
                                            onValueChange={
                                                setEditSemester
                                            }
                                            disabled={
                                                editDepartment ===
                                                "all"
                                            }
                                        >

                                            <SelectTrigger>

                                                <SelectValue
                                                    placeholder={
                                                        editDepartment ===
                                                            "all"
                                                            ? "Select Department first"
                                                            : "Select Semester"
                                                    }
                                                />

                                            </SelectTrigger>

                                            <SelectContent className="z-[100]">

                                                <SelectItem value="all">
                                                    Select Semester
                                                </SelectItem>

                                                {editSemesters.map(
                                                    (semester) => (

                                                        <SelectItem
                                                            key={
                                                                semester.id
                                                            }
                                                            value={
                                                                semester.id
                                                            }
                                                        >
                                                            Semester{" "}
                                                            {
                                                                semester.number
                                                            }
                                                        </SelectItem>

                                                    )
                                                )}

                                            </SelectContent>

                                        </Select>

                                    </div>

                                </div>

                            ) : (

                                /* VIEW MODE */

                                <div className="space-y-4">

                                    <div
                                        className="
                                            rounded-lg
                                            border
                                            p-3
                                        "
                                    >
                                        <p className="text-xs text-muted-foreground">
                                            Name
                                        </p>

                                        <p className="mt-1 font-medium">
                                            {
                                                selectedStudent.full_name ??
                                                "—"
                                            }
                                        </p>
                                    </div>


                                    <div
                                        className="
                                            rounded-lg
                                            border
                                            p-3
                                        "
                                    >
                                        <p className="text-xs text-muted-foreground">
                                            Email
                                        </p>

                                        <p className="mt-1 break-all font-medium">
                                            {
                                                selectedStudent.email ??
                                                "—"
                                            }
                                        </p>
                                    </div>


                                    <div
                                        className="
                                            rounded-lg
                                            border
                                            p-3
                                        "
                                    >
                                        <p className="text-xs text-muted-foreground">
                                            University
                                        </p>

                                        <p className="mt-1 font-medium">
                                            {
                                                selectedStudent.university_id
                                                    ? universityMap.get(
                                                        selectedStudent.university_id
                                                    ) ?? "—"
                                                    : "—"
                                            }
                                        </p>
                                    </div>


                                    <div
                                        className="
                                            rounded-lg
                                            border
                                            p-3
                                        "
                                    >
                                        <p className="text-xs text-muted-foreground">
                                            College
                                        </p>

                                        <p className="mt-1 font-medium">
                                            {
                                                selectedStudent.college_id
                                                    ? collegeMap.get(
                                                        selectedStudent.college_id
                                                    ) ?? "—"
                                                    : "University Level"
                                            }
                                        </p>
                                    </div>


                                    <div
                                        className="
                                            rounded-lg
                                            border
                                            p-3
                                        "
                                    >
                                        <p className="text-xs text-muted-foreground">
                                            Department
                                        </p>

                                        <p className="mt-1 font-medium">
                                            {
                                                selectedStudent.department_id
                                                    ? departmentMap.get(
                                                        selectedStudent.department_id
                                                    ) ?? "—"
                                                    : "—"
                                            }
                                        </p>
                                    </div>


                                    <div
                                        className="
                                            rounded-lg
                                            border
                                            p-3
                                        "
                                    >
                                        <p className="text-xs text-muted-foreground">
                                            Semester
                                        </p>

                                        <p className="mt-1 font-medium">
                                            {
                                                selectedStudent.semester_id
                                                    ? semesterMap.get(
                                                        selectedStudent.semester_id
                                                    ) ?? "—"
                                                    : "—"
                                            }
                                        </p>
                                    </div>


                                    <div
                                        className="
                                            rounded-lg
                                            border
                                            p-3
                                        "
                                    >
                                        <p className="text-xs text-muted-foreground">
                                            Role
                                        </p>

                                        <span
                                            className="
                                                mt-1
                                                inline-flex
                                                rounded-full
                                                bg-muted
                                                px-3
                                                py-1
                                                text-xs
                                                font-medium
                                            "
                                        >
                                            Student
                                        </span>
                                    </div>

                                </div>

                            )}


                            {/* FOOTER */}

                            <div
                                className="
                                    mt-8
                                    flex
                                    justify-end
                                    gap-2
                                "
                            >

                                {editMode ? (

                                    <>

                                        <Button
                                            type="button"
                                            variant="outline"
                                            disabled={
                                                savingStudent
                                            }
                                            onClick={() =>
                                                setEditMode(
                                                    false
                                                )
                                            }
                                        >
                                            Cancel
                                        </Button>

                                        <Button
                                            type="button"
                                            disabled={
                                                savingStudent
                                            }
                                            onClick={
                                                saveStudentChanges
                                            }
                                        >
                                            {
                                                savingStudent
                                                    ? "Saving..."
                                                    : "Save Changes"
                                            }
                                        </Button>

                                    </>

                                ) : (

                                    <>

                                        <Button
                                            type="button"
                                            variant="outline"
                                            onClick={() =>
                                                startEditingStudent(
                                                    selectedStudent
                                                )
                                            }
                                        >
                                            Edit Student
                                        </Button>

                                        <Button
                                            type="button"
                                            onClick={
                                                closeStudentProfile
                                            }
                                        >
                                            Close
                                        </Button>

                                    </>

                                )}

                            </div>

                        </div>

                    </div>

                )}

        </div>
    );
}
