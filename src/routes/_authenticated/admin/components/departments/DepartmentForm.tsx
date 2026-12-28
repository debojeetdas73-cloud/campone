import { useEffect, useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";

import { hasFormChanged } from "@/lib/form-utils";

import {
    Department,
    DepartmentFormData,
    UniversityOption,
    CollegeOption,
} from "./types";

type Props = {
    open: boolean;

    department: Department | null;

    form: DepartmentFormData;

    initialForm: DepartmentFormData;

    universities: UniversityOption[];

    colleges: CollegeOption[];

    onOpenChange: (open: boolean) => void;

    onFormChange: (
        field: keyof DepartmentFormData,
        value: string
    ) => void;

    onSubmit: () => void;
};


export default function DepartmentForm({
    open,
    department,
    form,
    initialForm,
    universities,
    colleges,
    onOpenChange,
    onFormChange,
    onSubmit,
}: Props) {

    const isEditing = department !== null;

    const hasChanges = hasFormChanged(
        form,
        initialForm
    );
    const filteredColleges = useMemo(() => {
        return colleges.filter(
            (college) =>
                college.university_id === form.university_id
        );
    }, [colleges, form.university_id]);

    const [checkingName, setCheckingName] =
        useState(false);

    const [nameExists, setNameExists] =
        useState(false);
    
    const [existingDepartment, setExistingDepartment] =
        useState("");

    const [validationScope, setValidationScope] =
        useState<"university" | "college" | null>(null);
    
    const [validationMessage, setValidationMessage] =
        useState("");
    
    useEffect(() => {
        if (form.name.trim().length < 2) {
            setCheckingName(false);
            setNameExists(false);
            setExistingDepartment("");
            setValidationScope(null);
            setValidationMessage("");
            return;
        }

        // University must be selected first
        if (!form.university_id) {
            setCheckingName(false);
            setNameExists(false);
            setExistingDepartment("");
            setValidationScope(null);
            setValidationMessage("Select a university first.");
            return;
        }

        const timer = setTimeout(async () => {

            setCheckingName(true);

            // -----------------------------
            // COLLEGE VALIDATION
            // -----------------------------
            if (form.college_id) {

                setValidationScope("college");

                const { data, error } = await supabase
                    .from("departments")
                    .select("id,name")
                    .eq("college_id", form.college_id)
                    .ilike("name", form.name.trim())
                    .maybeSingle();

                setCheckingName(false);

                if (error) return;

                // Ignore current department while editing
                if (
                    department &&
                    data &&
                    data.id === department.id
                ) {
                    setNameExists(false);
                    setValidationMessage("Department name is available.");
                    return;
                }

                if (data) {
                    setNameExists(true);
                    setExistingDepartment(data.name);
                    setValidationMessage(
                        `Department already exists in this college.`
                    );
                } else {
                    setNameExists(false);
                    setExistingDepartment("");
                    setValidationMessage(
                        "Department name is available."
                    );
                }

                return;
            }

            // -----------------------------
            // UNIVERSITY VALIDATION
            // -----------------------------
            setValidationScope("university");

            const { data, error } = await supabase
                .from("departments")
                .select("id")
                .eq("university_id", form.university_id)
                .ilike("name", form.name.trim())
                .limit(1);

            setCheckingName(false);

            if (error) return;

            if (data.length > 0) {

                setNameExists(false);

                setValidationMessage(
                    "Department already exists in this university."
                );

            } else {

                setNameExists(false);

                setValidationMessage(
                    "Department not found in this university."
                );

            }

        }, 500);

        return () => clearTimeout(timer);

    }, [
        form.name,
        form.university_id,
        form.college_id,
        department,
    ]);
    return (
        <Dialog
            open={open}
            onOpenChange={onOpenChange}
        >
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">

                <DialogHeader>
                    <DialogTitle>
                        {department
                            ? "Edit Department"
                            : "Add Department"}
                    </DialogTitle>
                </DialogHeader>

                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        onSubmit();
                    }}
                    className="space-y-6"
                >

                    <div className="grid grid-cols-2 gap-4">

                        {/* University */}

                        <div className="space-y-2">
                            <Label>University *</Label>

                            <Select
                                value={form.university_id}
                                onValueChange={(value) => {
                                    onFormChange("university_id", value);
                                    onFormChange("college_id", "");
                                }}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select University" />
                                </SelectTrigger>

                                <SelectContent>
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
                        </div>

                        {/* College */}

                        <div className="space-y-2">
                            <Label>College *</Label>

                            <Select
                                value={form.college_id}
                                onValueChange={(value) =>
                                    onFormChange("college_id", value)
                                }
                                disabled={!form.university_id}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select College" />
                                </SelectTrigger>

                                <SelectContent>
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
                        </div>

                    </div>
                    
                    <div className="space-y-2">

                        <Label htmlFor="department-name">
                            Department Name *
                        </Label>

                        <Input
                            id="department-name"
                            value={form.name}
                            onChange={(event) =>
                                onFormChange("name", event.target.value)
                            }
                            placeholder="Computer Science"
                            required
                        />

                        {/* Live Validation */}

                        {form.name.trim().length >= 2 && (

                            <div className="text-sm mt-2">

                                {checkingName ? (

                                    <p className="text-amber-600">
                                        ⏳ Checking...
                                    </p>

                                ) : validationScope === "university" ? (

                                    <p
                                        className={
                                            validationMessage.includes("already")
                                                ? "text-orange-600 font-medium"
                                                : "text-green-600 font-medium"
                                        }
                                    >
                                        {validationMessage}
                                    </p>

                                ) : validationScope === "college" ? (

                                    <p
                                        className={
                                            nameExists
                                                ? "text-red-600 font-medium"
                                                : "text-green-600 font-medium"
                                        }
                                    >
                                        {nameExists ? "❌ " : "✅ "}
                                        {validationMessage}
                                    </p>

                                ) : (

                                    <p className="text-muted-foreground">
                                        ℹ️ Select a university first.
                                    </p>

                                )}

                            </div>

                        )}

                    </div>

                    <div className="space-y-2">
                        <Label>Short Name</Label>

                        <Input
                            value={form.short_name}
                            onChange={(e) =>
                                onFormChange("short_name", e.target.value)
                            }
                            placeholder="CSE"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="department-code">Code</Label>
                        <Input
                            id="department-code"
                            value={form.code}
                            onChange={(event) => onFormChange("code", event.target.value)}
                            placeholder="CSE"
                        />
                    </div>


           

                    <DialogFooter>

                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            disabled={
                                !form.name ||
                                !form.university_id ||
                                !form.college_id ||
                                checkingName ||
                                nameExists ||
                                (isEditing && !hasChanges)
                            }
                        >
                            {isEditing
                                ? "Update Department"
                                : "Save Department"}
                        </Button>

                    </DialogFooter>

                </form>

            </DialogContent>
        </Dialog>
    );
}
