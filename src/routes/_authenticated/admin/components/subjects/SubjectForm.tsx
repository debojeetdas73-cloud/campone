import { useEffect, useMemo, useState } from "react";
import { Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
    Dialog,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import type {
    CollegeOption,
    DepartmentOption,
    SemesterOption,
    SubjectFormData,
    SubjectWithRelations,
    UniversityOption,
} from "./types";


interface Props {
    open: boolean;

    onOpenChange: (
        open: boolean
    ) => void;

    subject:
    | SubjectWithRelations
    | null;

    universities:
    UniversityOption[];

    colleges:
    CollegeOption[];

    departments:
    DepartmentOption[];

    semesters:
    SemesterOption[];

    subjects:
    SubjectWithRelations[];

    onSubmit: (
        form: SubjectFormData
    ) => void | Promise<void>;
}


const createEmptyForm =
    (): SubjectFormData => ({
        university_id: "",
        college_id: "",
        department_id: "",
        semester_id: "",
        name: "",
    });


export default function SubjectForm({
    open,
    onOpenChange,
    subject,
    universities,
    colleges,
    departments,
    semesters,
    subjects,
    onSubmit,
}: Props) {

    // ============================================================
    // MAIN FORM
    // ============================================================

    const [form, setForm] =
        useState<SubjectFormData>(
            createEmptyForm()
        );


    // ============================================================
    // MULTIPLE SUBJECT NAMES
    // ============================================================

    const [subjectInput, setSubjectInput] =
        useState("");

    const [subjectNames, setSubjectNames] =
        useState<string[]>([]);


    // ============================================================
    // LOAD EDIT / ADD DATA
    // ============================================================

    useEffect(() => {

        if (!open) {
            return;
        }


        // ----------------------------------------------------------
        // EDIT
        // ----------------------------------------------------------

        if (subject) {

            const department =
                departments.find(
                    (item) =>
                        item.id ===
                        subject.department_id
                );


            setForm({
                university_id:
                    department?.university_id ??
                    "",

                college_id:
                    department?.college_id ??
                    "",

                department_id:
                    subject.department_id,

                semester_id:
                    subject.semester_id,

                name:
                    subject.name,
            });


            setSubjectInput(
                subject.name
            );

            setSubjectNames([
                subject.name,
            ]);

            return;
        }


        // ----------------------------------------------------------
        // ADD
        // ----------------------------------------------------------

        setForm(
            createEmptyForm()
        );

        setSubjectInput("");

        setSubjectNames([]);

    }, [
        open,
        subject,
        departments,
    ]);


    // ============================================================
    // FILTER COLLEGES
    // ============================================================

    const filteredColleges =
        useMemo(() => {

            if (!form.university_id) {
                return [];
            }

            return colleges.filter(
                (college) =>
                    college.university_id ===
                    form.university_id
            );

        }, [
            colleges,
            form.university_id,
        ]);


    // ============================================================
    // FILTER DEPARTMENTS
    // ============================================================

    const filteredDepartments =
        useMemo(() => {

            if (!form.university_id) {
                return [];
            }

            return departments.filter(
                (department) => {

                    if (
                        department.university_id !==
                        form.university_id
                    ) {
                        return false;
                    }


                    // University / Main Campus
                    if (
                        form.college_id ===
                        "university"
                    ) {
                        return (
                            department.college_id ===
                            null
                        );
                    }


                    // Specific college
                    if (
                        form.college_id
                    ) {
                        return (
                            department.college_id ===
                            form.college_id
                        );
                    }


                    return true;
                }
            );

        }, [
            departments,
            form.university_id,
            form.college_id,
        ]);


    // ============================================================
    // FILTER SEMESTERS
    // ============================================================

    const filteredSemesters =
        useMemo(() => {

            if (!form.department_id) {
                return [];
            }

            return semesters
                .filter(
                    (semester) =>
                        semester.department_id ===
                        form.department_id
                )
                .sort(
                    (a, b) =>
                        a.number - b.number
                );

        }, [
            semesters,
            form.department_id,
        ]);


    // ============================================================
    // CHECK WHETHER SUBJECT ALREADY EXISTS
    // ============================================================

    const subjectAlreadyExists =
        useMemo(() => {

            const name =
                subjectInput
                    .trim()
                    .toLowerCase();


            if (
                !name ||
                !form.department_id ||
                !form.semester_id
            ) {
                return false;
            }


            // ------------------------------------------------------
            // Check database subjects
            // ------------------------------------------------------

            const existsInDatabase =
                subjects.some(
                    (item) =>
                        item.id !==
                        subject?.id &&
                        item.department_id ===
                        form.department_id &&
                        item.semester_id ===
                        form.semester_id &&
                        item.name
                            .trim()
                            .toLowerCase() ===
                        name
                );


            if (existsInDatabase) {
                return true;
            }


            // ------------------------------------------------------
            // Check subjects already added
            // in current form
            // ------------------------------------------------------

            const existsInCurrentList =
                subjectNames.some(
                    (item) =>
                        item
                            .trim()
                            .toLowerCase() ===
                        name
                );


            return existsInCurrentList;

        }, [
            subjectInput,
            form.department_id,
            form.semester_id,
            subjects,
            subject,
            subjectNames,
        ]);


    // ============================================================
    // UNIVERSITY CHANGE
    // ============================================================

    const handleUniversityChange = (
        value: string
    ) => {

        setForm((previous) => ({
            ...previous,

            university_id: value,

            college_id: "",

            department_id: "",

            semester_id: "",
        }));

        setSubjectNames([]);

        setSubjectInput("");

    };


    // ============================================================
    // COLLEGE CHANGE
    // ============================================================

    const handleCollegeChange = (
        value: string
    ) => {

        setForm((previous) => ({
            ...previous,

            college_id: value,

            department_id: "",

            semester_id: "",
        }));

        setSubjectNames([]);

        setSubjectInput("");

    };


    // ============================================================
    // DEPARTMENT CHANGE
    // ============================================================

    const handleDepartmentChange = (
        value: string
    ) => {

        setForm((previous) => ({
            ...previous,

            department_id: value,

            semester_id: "",
        }));

        setSubjectNames([]);

        setSubjectInput("");

    };


    // ============================================================
    // SEMESTER CHANGE
    // ============================================================

    const handleSemesterChange = (
        value: string
    ) => {

        setForm((previous) => ({
            ...previous,

            semester_id: value,
        }));

        setSubjectNames([]);

        setSubjectInput("");

    };


    // ============================================================
    // ADD SUBJECT TO LIST
    // ============================================================

    const handleAddSubject = () => {

        const name =
            subjectInput.trim();


        // Empty
        if (!name) {
            return;
        }


        // Duplicate in current list
        const alreadyAdded =
            subjectNames.some(
                (item) =>
                    item.toLowerCase() ===
                    name.toLowerCase()
            );


        // Duplicate in database
        if (
            alreadyAdded ||
            subjectAlreadyExists
        ) {
            return;
        }


        setSubjectNames(
            (previous) => [
                ...previous,
                name,
            ]
        );


        setSubjectInput("");

    };


    // ============================================================
    // ENTER KEY = ADD
    // ============================================================

    const handleSubjectKeyDown = (
        event: React.KeyboardEvent<HTMLInputElement>
    ) => {

        if (
            event.key ===
            "Enter"
        ) {

            event.preventDefault();

            handleAddSubject();

        }

    };


    // ============================================================
    // REMOVE SUBJECT FROM LIST
    // ============================================================

    const handleRemoveSubject = (
        index: number
    ) => {

        setSubjectNames(
            (previous) =>
                previous.filter(
                    (_, itemIndex) =>
                        itemIndex !== index
                )
        );

    };


    // ============================================================
    // SUBMIT
    // ============================================================

    const handleSubmit = async (
        event: React.FormEvent
    ) => {

        event.preventDefault();


        if (
            !form.department_id ||
            !form.semester_id
        ) {
            return;
        }


        // ----------------------------------------------------------
        // EDIT MODE
        // ----------------------------------------------------------

        if (subject) {

            const name =
                subjectInput.trim();


            if (!name) {
                return;
            }


            await onSubmit({
                ...form,

                name,
            });

            onOpenChange(false);

            return;
        }


        // ----------------------------------------------------------
        // ADD MODE
        // ----------------------------------------------------------

        if (
            subjectNames.length === 0
        ) {

            // If user typed a name but
            // forgot to press Add.
            if (
                subjectInput.trim()
            ) {

                const name =
                    subjectInput.trim();


                // Don't submit duplicate
                if (
                    subjectAlreadyExists
                ) {
                    return;
                }


                await onSubmit({
                    ...form,

                    name,
                });

                onOpenChange(false);
            }

            return;
        }


        // ----------------------------------------------------------
        // SAVE ALL SUBJECTS
        // ----------------------------------------------------------

        for (
            const name of subjectNames
        ) {

            await onSubmit({
                ...form,

                name: name.trim(),
            });

        }


        // Close after ALL subjects are saved
        onOpenChange(false);

    };


    // ============================================================
    // FORM VALIDATION
    // ============================================================

    const canSave =
        Boolean(
            form.department_id &&
            form.semester_id &&
            (
                subject
                    ? subjectInput.trim()
                    : subjectNames.length > 0 ||
                    subjectInput.trim()
            )
        );


    // ============================================================
    // RENDER
    // ============================================================

    return (
        <Dialog
            open={open}
            onOpenChange={
                onOpenChange
            }
        >

            <DialogContent
                className="
                    max-h-[90vh]
                    overflow-y-auto
                    sm:max-w-lg
                "
            >

                <form
                    onSubmit={
                        handleSubmit
                    }
                >

                    {/* ==================================================
                        HEADER
                    ================================================== */}

                    <DialogHeader>

                        <DialogTitle>
                            {subject
                                ? "Edit Subject"
                                : "Add Subject"}
                        </DialogTitle>

                    </DialogHeader>


                    <div className="space-y-5 py-5">

                        {/* ==================================================
                            UNIVERSITY
                        ================================================== */}

                        <div className="space-y-2">

                            <Label>
                                University
                            </Label>

                            <Select
                                value={
                                    form.university_id
                                }
                                onValueChange={
                                    handleUniversityChange
                                }
                            >

                                <SelectTrigger>

                                    <SelectValue
                                        placeholder="Select University"
                                    />

                                </SelectTrigger>

                                <SelectContent>

                                    {universities.map(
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


                        {/* ==================================================
                            COLLEGE
                        ================================================== */}

                        <div className="space-y-2">

                            <Label>
                                College
                            </Label>

                            <Select
                                value={
                                    form.college_id
                                }
                                onValueChange={
                                    handleCollegeChange
                                }
                                disabled={
                                    !form.university_id
                                }
                            >

                                <SelectTrigger>

                                    <SelectValue
                                        placeholder={
                                            form.university_id
                                                ? "Select College"
                                                : "Select University first"
                                        }
                                    />

                                </SelectTrigger>

                                <SelectContent>

                                    <SelectItem
                                        value="university"
                                    >
                                        University / Main Campus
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
                                                {college.name}
                                            </SelectItem>

                                        )
                                    )}

                                </SelectContent>

                            </Select>

                        </div>


                        {/* ==================================================
                            DEPARTMENT
                        ================================================== */}

                        <div className="space-y-2">

                            <Label>
                                Department
                            </Label>

                            <Select
                                value={
                                    form.department_id
                                }
                                onValueChange={
                                    handleDepartmentChange
                                }
                                disabled={
                                    !form.university_id
                                }
                            >

                                <SelectTrigger>

                                    <SelectValue
                                        placeholder={
                                            form.university_id
                                                ? "Select Department"
                                                : "Select University first"
                                        }
                                    />

                                </SelectTrigger>

                                <SelectContent>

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
                                                {department.name}
                                            </SelectItem>

                                        )
                                    )}

                                </SelectContent>

                            </Select>

                        </div>


                        {/* ==================================================
                            SEMESTER
                        ================================================== */}

                        <div className="space-y-2">

                            <Label>
                                Semester
                            </Label>

                            <Select
                                value={
                                    form.semester_id
                                }
                                onValueChange={
                                    handleSemesterChange
                                }
                                disabled={
                                    !form.department_id
                                }
                            >

                                <SelectTrigger>

                                    <SelectValue
                                        placeholder={
                                            form.department_id
                                                ? "Select Semester"
                                                : "Select Department first"
                                        }
                                    />

                                </SelectTrigger>

                                <SelectContent>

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
                                                {semester.number}
                                            </SelectItem>

                                        )
                                    )}

                                </SelectContent>

                            </Select>

                        </div>


                        {/* ==================================================
                            SUBJECTS
                        ================================================== */}

                        <div className="space-y-3">

                            <Label>
                                Subject
                            </Label>


                            {/* INPUT + ADD */}

                            <div
                                className="
                                    flex
                                    gap-2
                                "
                            >

                                <Input
                                    value={
                                        subjectInput
                                    }
                                    onChange={(
                                        event
                                    ) =>
                                        setSubjectInput(
                                            event.target.value
                                        )
                                    }
                                    onKeyDown={
                                        handleSubjectKeyDown
                                    }
                                    placeholder="Enter subject name"
                                    disabled={
                                        !form.semester_id
                                    }
                                />

                                {!subject && (

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={
                                            handleAddSubject
                                        }
                                        disabled={
                                            !form.semester_id ||
                                            !subjectInput.trim() ||
                                            subjectAlreadyExists
                                        }
                                        className="
                                            shrink-0
                                        "
                                    >

                                        <Plus
                                            className="
                                                mr-1
                                                h-4
                                                w-4
                                            "
                                        />

                                        Add

                                    </Button>

                                )}

                            </div>


                            {/* ==================================================
                                DUPLICATE WARNING
                            ================================================== */}

                            {subjectAlreadyExists &&
                                !subject && (

                                    <p
                                        className="
                                            text-sm
                                            font-medium
                                            text-destructive
                                        "
                                    >
                                        ⚠ Subject already exists
                                    </p>

                                )}


                            {/* ==================================================
                                ADDED SUBJECTS
                            ================================================== */}

                            {!subject &&
                                subjectNames.length >
                                0 && (

                                    <div
                                        className="
                                            rounded-lg
                                            border
                                            bg-muted/20
                                        "
                                    >

                                        <div
                                            className="
                                                border-b
                                                px-4
                                                py-3
                                                text-sm
                                                font-medium
                                            "
                                        >
                                            Added Subjects
                                        </div>


                                        <div>

                                            {subjectNames.map(
                                                (
                                                    name,
                                                    index
                                                ) => (

                                                    <div
                                                        key={`${name}-${index}`}
                                                        className="
                                                            flex
                                                            items-center
                                                            justify-between
                                                            gap-3
                                                            border-b
                                                            px-4
                                                            py-3
                                                            last:border-b-0
                                                        "
                                                    >

                                                        <div
                                                            className="
                                                                flex
                                                                min-w-0
                                                                items-start
                                                                gap-2
                                                            "
                                                        >

                                                            <span
                                                                className="
                                                                    shrink-0
                                                                    text-sm
                                                                    font-medium
                                                                    text-muted-foreground
                                                                "
                                                            >
                                                                {index + 1}.
                                                            </span>

                                                            <span
                                                                className="
                                                                    break-words
                                                                    text-sm
                                                                "
                                                            >
                                                                {name}
                                                            </span>

                                                        </div>


                                                        <Button
                                                            type="button"
                                                            variant="ghost"
                                                            size="icon"
                                                            className="
                                                                shrink-0
                                                                text-destructive
                                                                hover:bg-destructive/10
                                                                hover:text-destructive
                                                            "
                                                            title="Remove subject"
                                                            onClick={() =>
                                                                handleRemoveSubject(
                                                                    index
                                                                )
                                                            }
                                                        >

                                                            <Trash2
                                                                className="
                                                                    h-4
                                                                    w-4
                                                                "
                                                            />

                                                        </Button>

                                                    </div>

                                                )
                                            )}

                                        </div>

                                    </div>

                                )}

                        </div>

                    </div>


                    {/* ==================================================
                        FOOTER
                    ================================================== */}

                    <DialogFooter>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={() =>
                                onOpenChange(
                                    false
                                )
                            }
                        >
                            Cancel
                        </Button>


                        <Button
                            type="submit"
                            disabled={
                                !canSave
                            }
                        >

                            {subject
                                ? "Update Subject"
                                : "Save Subjects"}

                        </Button>

                    </DialogFooter>

                </form>

            </DialogContent>

        </Dialog>
    );
}