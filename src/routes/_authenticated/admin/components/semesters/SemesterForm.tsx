import { useEffect, useMemo, useState } from "react";

import { supabase } from "@/integrations/supabase/client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { hasFormChanged } from "@/lib/form-utils";

import {
    Semester,
    SemesterFormData,
    UniversityOption,
    CollegeOption,
    DepartmentOption,
} from "./types";


type Props = {
    open: boolean;

    semester: Semester | null;

    form: SemesterFormData;

    initialForm: SemesterFormData;

    universities: UniversityOption[];

    colleges: CollegeOption[];

    departments: DepartmentOption[];

    onOpenChange: (open: boolean) => void;

    onFormChange: (
        field: keyof SemesterFormData,
        value: string
    ) => void;

    onSubmit: () => void;
};


export default function SemesterForm({
    open,
    semester,
    form,
    initialForm,
    universities,
    colleges,
    departments,
    onOpenChange,
    onFormChange,
    onSubmit,
}: Props) {

    const isEditing = semester !== null;

    const hasChanges = hasFormChanged(
        form,
        initialForm
    );


    // =========================================================
    // VALIDATION STATES
    // =========================================================

    const [checkingSemester, setCheckingSemester] =
        useState(false);

    const [semesterExists, setSemesterExists] =
        useState(false);

    const [validationMessage, setValidationMessage] =
        useState("");


    // =========================================================
    // FILTER COLLEGES
    // =========================================================

    const filteredColleges = useMemo(() => {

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


    // =========================================================
    // FILTER DEPARTMENTS
    // =========================================================

    const filteredDepartments = useMemo(() => {

        if (
            !form.university_id ||
            !form.college_id
        ) {
            return [];
        }


        // ---------------------------------------------
        // UNIVERSITY DEPARTMENTS
        // ---------------------------------------------

        if (
            form.college_id === "university"
        ) {

            return departments.filter(
                (department) =>
                    department.university_id ===
                    form.university_id &&
                    department.college_id === null
            );

        }


        // ---------------------------------------------
        // COLLEGE DEPARTMENTS
        // ---------------------------------------------

        return departments.filter(
            (department) =>
                department.university_id ===
                form.university_id &&
                department.college_id ===
                form.college_id
        );

    }, [
        departments,
        form.university_id,
        form.college_id,
    ]);


    // =========================================================
    // CHECK DUPLICATE SEMESTER
    // =========================================================

    useEffect(() => {

        if (
            !form.department_id ||
            !form.number
        ) {

            setCheckingSemester(false);
            setSemesterExists(false);
            setValidationMessage("");

            return;
        }


        const number =
            Number(form.number);


        // Invalid semester number

        if (
            !Number.isInteger(number) ||
            number < 1 ||
            number > 12
        ) {

            setCheckingSemester(false);
            setSemesterExists(true);

            setValidationMessage(
                "Semester number must be between 1 and 12."
            );

            return;
        }


        const timer =
            setTimeout(async () => {

                setCheckingSemester(true);

                setSemesterExists(false);

                setValidationMessage("");


                let query = supabase
                    .from("semesters")
                    .select("id")
                    .eq(
                        "department_id",
                        form.department_id
                    )
                    .eq(
                        "number",
                        number
                    )
                    .is(
                        "deleted_at",
                        null
                    );


                // -----------------------------------------
                // WHEN EDITING
                // Don't treat the current semester
                // as a duplicate.
                // -----------------------------------------

                if (semester) {

                    query = query.neq(
                        "id",
                        semester.id
                    );

                }


                const {
                    data,
                    error,
                } = await query;


                setCheckingSemester(false);


                if (error) {

                    console.error(
                        "Semester validation error:",
                        error
                    );

                    setSemesterExists(false);

                    setValidationMessage(
                        "Unable to check semester availability."
                    );

                    return;
                }


                if (
                    data &&
                    data.length > 0
                ) {

                    setSemesterExists(true);

                    setValidationMessage(
                        `Semester ${number} already exists in this department.`
                    );

                } else {

                    setSemesterExists(false);

                    setValidationMessage(
                        `Semester ${number} is available.`
                    );

                }

            }, 400);


        return () =>
            clearTimeout(timer);


    }, [
        form.department_id,
        form.number,
        semester,
    ]);


    // =========================================================
    // RESET VALIDATION WHEN FORM CLOSES
    // =========================================================

    useEffect(() => {

        if (!open) {

            setCheckingSemester(false);

            setSemesterExists(false);

            setValidationMessage("");

        }

    }, [open]);


    // =========================================================
    // UNIVERSITY CHANGE
    // =========================================================

    const handleUniversityChange = (
        value: string
    ) => {

        onFormChange(
            "university_id",
            value
        );

        onFormChange(
            "college_id",
            ""
        );

        onFormChange(
            "department_id",
            ""
        );

        setSemesterExists(false);

        setValidationMessage("");

    };


    // =========================================================
    // COLLEGE CHANGE
    // =========================================================

    const handleCollegeChange = (
        value: string
    ) => {

        onFormChange(
            "college_id",
            value
        );

        onFormChange(
            "department_id",
            ""
        );

        setSemesterExists(false);

        setValidationMessage("");

    };


    // =========================================================
    // DEPARTMENT CHANGE
    // =========================================================

    const handleDepartmentChange = (
        value: string
    ) => {

        onFormChange(
            "department_id",
            value
        );

        setSemesterExists(false);

        setValidationMessage("");

    };


    // =========================================================
    // SEMESTER NUMBER CHANGE
    // =========================================================

    const handleNumberChange = (
        value: string
    ) => {

        // Allow empty while typing

        if (value === "") {

            onFormChange(
                "number",
                ""
            );

            return;
        }


        const number =
            Number(value);


        // Don't allow invalid numbers

        if (
            !Number.isInteger(number)
        ) {
            return;
        }


        if (number < 1) {
            return;
        }


        if (number > 12) {
            return;
        }


        onFormChange(
            "number",
            value
        );

    };


    // =========================================================
    // SUBMIT
    // =========================================================

    const handleSubmit = (
        event: React.FormEvent
    ) => {

        event.preventDefault();


        if (
            !form.university_id ||
            !form.college_id ||
            !form.department_id ||
            !form.number
        ) {

            return;

        }


        if (checkingSemester) {
            return;
        }


        if (semesterExists) {
            return;
        }


        if (
            isEditing &&
            !hasChanges
        ) {

            return;

        }


        onSubmit();

    };


    // =========================================================
    // UI
    // =========================================================

    return (

        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >

            <DialogContent
                className="max-w-2xl"
            >

                <DialogHeader>

                    <DialogTitle>

                        {isEditing
                            ? "Edit Semester"
                            : "Add Semester"
                        }

                    </DialogTitle>

                </DialogHeader>


                <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                >


                    {/* =================================================
                        UNIVERSITY
                    ================================================= */}

                    <div className="space-y-2">

                        <Label>
                            University *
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

                                {universities.length === 0 ? (

                                    <SelectItem
                                        value="no-university"
                                        disabled
                                    >
                                        No universities found
                                    </SelectItem>

                                ) : (

                                    universities.map(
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
                                    )

                                )}

                            </SelectContent>

                        </Select>

                    </div>


                    {/* =================================================
                        COLLEGE
                    ================================================= */}

                    <div className="space-y-2">

                        <Label>
                            College *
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
                                        !form.university_id
                                            ? "Select University First"
                                            : "Select College"
                                    }
                                />

                            </SelectTrigger>


                            <SelectContent>


                                {/* University-level departments */}

                                <SelectItem
                                    value="university"
                                >

                                    🏛 University Departments

                                </SelectItem>


                                {/* Colleges */}

                                {filteredColleges.length === 0 ? (

                                    <SelectItem
                                        value="no-college"
                                        disabled
                                    >

                                        No colleges found

                                    </SelectItem>

                                ) : (

                                    filteredColleges.map(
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
                                    )

                                )}

                            </SelectContent>

                        </Select>

                    </div>


                    {/* =================================================
                        DEPARTMENT
                    ================================================= */}

                    <div className="space-y-2">

                        <Label>
                            Department *
                        </Label>

                        <Select
                            value={
                                form.department_id
                            }
                            onValueChange={
                                handleDepartmentChange
                            }
                            disabled={
                                !form.college_id
                            }
                        >

                            <SelectTrigger>

                                <SelectValue
                                    placeholder={
                                        !form.college_id
                                            ? "Select College First"
                                            : "Select Department"
                                    }
                                />

                            </SelectTrigger>


                            <SelectContent>

                                {filteredDepartments.length === 0 ? (

                                    <SelectItem
                                        value="no-department"
                                        disabled
                                    >

                                        No departments found

                                    </SelectItem>

                                ) : (

                                    filteredDepartments.map(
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
                                    )

                                )}

                            </SelectContent>

                        </Select>

                    </div>


                    {/* =================================================
                        SEMESTER NUMBER
                    ================================================= */}

                    <div className="space-y-2">

                        <Label>
                            Semester Number *
                        </Label>

                        <Input
                            type="number"
                            min={1}
                            max={12}
                            value={
                                form.number
                            }
                            onChange={(event) =>
                                handleNumberChange(
                                    event.target.value
                                )
                            }
                            placeholder="Enter semester number"
                            disabled={
                                !form.department_id
                            }
                        />


                        {/* Validation */}

                        {form.number &&
                            form.department_id && (

                                <div className="text-sm">

                                    {checkingSemester ? (

                                        <p className="text-amber-600">

                                            ⏳ Checking semester...

                                        </p>

                                    ) : semesterExists ? (

                                        <p className="font-medium text-red-600">

                                            ❌{" "}
                                            {
                                                validationMessage
                                            }

                                        </p>

                                    ) : validationMessage ? (

                                        <p className="font-medium text-green-600">

                                            ✓{" "}
                                            {
                                                validationMessage
                                            }

                                        </p>

                                    ) : null}

                                </div>

                            )}

                    </div>


                    {/* =================================================
                        FOOTER
                    ================================================= */}

                    <DialogFooter>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={() =>
                                onOpenChange(false)
                            }
                        >

                            Cancel

                        </Button>


                        <Button
                            type="submit"
                            disabled={
                                !form.university_id ||
                                !form.college_id ||
                                !form.department_id ||
                                !form.number ||
                                checkingSemester ||
                                semesterExists ||
                                (
                                    isEditing &&
                                    !hasChanges
                                )
                            }
                        >

                            {isEditing
                                ? "Update Semester"
                                : "Save Semester"
                            }

                        </Button>

                    </DialogFooter>

                </form>

            </DialogContent>

        </Dialog>

    );
}