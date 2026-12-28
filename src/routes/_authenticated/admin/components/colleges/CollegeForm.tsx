import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import LogoUploader from "@/components/admin/LogoUploader";
import { hasFormChanged } from "@/lib/form-utils";
import { Plus } from "lucide-react";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { CheckCircle2 } from "lucide-react";
import {
    AFFILIATED_COLLEGE_TYPES,
    INDEPENDENT_INSTITUTION_TYPES,
    OWNERSHIP_OPTIONS,
    ACADEMIC_STATUS_OPTIONS,
} from "./constants";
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

import { Button } from "@/components/ui/button";
import type {
    College,
    CollegeFormData,
} from "./types";

type UniversityOption = {
    id: string;
    name: string;
};

type Props = {
    open: boolean;

    college: College | null;

    form: CollegeFormData;

    initialForm: CollegeFormData;

    universities: UniversityOption[];

    onOpenChange: (open: boolean) => void;

    onFormChange: React.Dispatch<
        React.SetStateAction<CollegeFormData>
    >;

    onCreate: () => void;

    onSubmit: () => void;
};

export default function CollegeForm({
    open,
    college,
    form,
    initialForm,
    universities,
    onOpenChange,
    onFormChange,
    onCreate,
    onSubmit,
}: Props) {
    const isEditing = college !== null;
    const hasChanges = hasFormChanged(form, initialForm);
    const updateField = <
        Key extends keyof CollegeFormData
    >(
        key: Key,
        value: CollegeFormData[Key]
    ) => {

        onFormChange({
            ...form,
            [key]: value,
        });

    }; 

    const isFormValid =
        (form.name ?? "").trim() !== "" &&
        (form.college_type ?? "").trim() !== "" &&
        (form.ownership ?? "").trim() !== "" &&
        (form.academic_status ?? "").trim() !== "" &&
        (form.is_independent || (form.university_id ?? "").trim() !== "");
    
    return (

        <>

            <Button onClick={onCreate}>
                <Plus className="mr-2 h-4 w-4" />
                {college ? "Edit College" : "Add College"}
            </Button>

            <Dialog
                open={open}
                onOpenChange={onOpenChange}
            >

                <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">

                    <DialogHeader>

                        <DialogTitle>

                            {college
                                ? "Edit College"
                                : "Add College"}

                        </DialogTitle>

                    </DialogHeader>

                    <div className="grid grid-cols-2 gap-4">

                    
                        {/* Logo */}

                        <div className="col-span-2">

                            <LogoUploader
                                value={form.logo_url}
                                onChange={(url) =>
                                    updateField("logo_url", url)
                                }
                            />

                        </div>


                        <div className="col-span-2 space-y-3">

                            <Label>Institution Category</Label>

                            <div className="grid grid-cols-2 gap-4">

                                <div
                                    onClick={() =>
                                        updateField("is_independent", false)
                                    }
                                    className={`cursor-pointer rounded-lg border p-4 transition-all ${!form.is_independent
                                            ? "border-primary bg-primary/10"
                                            : "hover:border-primary"
                                        }`}
                                >
                                    <h4 className="font-semibold">
                                        Affiliated College
                                    </h4>

                                    <p className="text-sm text-muted-foreground">
                                        This college belongs to a university.
                                    </p>
                                </div>

                                <div
                                    onClick={() =>
                                        onFormChange((prev) => ({
                                            ...prev,
                                            is_independent: true,
                                            university_id: "",
                                            college_type: "iit",
                                        }))
                                    }
                                    className={`cursor-pointer rounded-lg border p-4 transition-all ${form.is_independent
                                            ? "border-primary bg-primary/10"
                                            : "hover:border-primary"
                                        }`}
                                >
                                    <h4 className="font-semibold">
                                        Independent Institution
                                    </h4>

                                    <p className="text-xs text-muted-foreground">
                                        {form.is_independent
                                            ? "Independent institutions do not require a parent university."
                                            : "Affiliated colleges must be linked to a parent university."}
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        IIT, NIT, IIIT, AIIMS, IIM, Engineering Colleges etc.
                                    </p>
                                    
                                </div>

                            </div>

                        </div>

                        {/* University */}

                        {!form.is_independent && (
                            <div className="col-span-2">
                                <div className="space-y-2">

                                    <Label>
                                        University {!form.is_independent && <span className="text-red-500">*</span>}
                                    </Label>

                                    <Select
                                        value={form.university_id}
                                        onValueChange={(value) =>
                                            updateField("university_id", value)
                                        }
                                    >

                                        <SelectTrigger>

                                            <SelectValue placeholder="Select University" />

                                        </SelectTrigger>

                                        <SelectContent>

                                            {universities.map((u) => (

                                                <SelectItem
                                                    key={u.id}
                                                    value={u.id}
                                                >
                                                    {u.name}
                                                </SelectItem>

                                            ))}

                                        </SelectContent>

                                    </Select>

                                </div>
                            </div>
                        )}

                        {/* College Name */}

                        <div className="space-y-2">

                            <Label>
                                College Name <span className="text-red-500">*</span>
                            </Label>

                            <Input
                                value={form.name}
                                onChange={(e) =>
                                    updateField("name", e.target.value)
                                }
                            />

                        </div>

                        {/* Short Name */}

                        <div className="space-y-2">

                            <Label>Short Name(optional) </Label>

                            <Input
                                value={form.short_name}
                                onChange={(e) =>
                                    updateField("short_name", e.target.value)
                                }
                            />

                        </div>

                        <div className="space-y-2">

                            <Label>College Code(optional) </Label>

                            <Input
                                value={form.code}
                                onChange={(e) =>
                                    updateField("code", e.target.value)
                                }
                            />

                        </div>

                        {/* Affiliation Type */}

                        <div className="space-y-2">

                            <Label>College Type</Label>

                            <Select
                                value={form.college_type}
                                onValueChange={(value) =>
                                    updateField("college_type", value)
                                }
                            >

                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>

                                    {(form.is_independent
                                        ? INDEPENDENT_INSTITUTION_TYPES
                                        : AFFILIATED_COLLEGE_TYPES
                                    ).map((item) => (

                                        <SelectItem
                                            key={item.value}
                                            value={item.value}
                                        >
                                            {item.label}
                                        </SelectItem>

                                    ))}

                                </SelectContent>

                            </Select>

                        </div>

                        <div className="space-y-2">

                            <Label>Ownership</Label>

                            <Select
                                value={form.ownership}
                                onValueChange={(value) =>
                                    updateField("ownership", value)
                                }
                            >

                                <SelectTrigger>
                                    <SelectValue placeholder="Select ownership" />
                                </SelectTrigger>

                                <SelectContent>

                                    {OWNERSHIP_OPTIONS.map((item) => (

                                        <SelectItem
                                            key={item.value}
                                            value={item.value}
                                        >
                                            {item.label}
                                        </SelectItem>

                                    ))}

                                </SelectContent>

                            </Select>

                        </div>

                        <div className="space-y-2">

                            <Label>Academic Status</Label>

                            <Select
                                value={form.academic_status}
                                onValueChange={(value) =>
                                    updateField("academic_status", value)
                                }
                            >

                                <SelectTrigger>
                                    <SelectValue placeholder="Select academic status" />
                                </SelectTrigger>

                                <SelectContent>

                                    {ACADEMIC_STATUS_OPTIONS.map((item) => (

                                        <SelectItem
                                            key={item.value}
                                            value={item.value}
                                        >
                                            {item.label}
                                        </SelectItem>

                                    ))}

                                </SelectContent>

                            </Select>

                        </div>

                        {/* State */}

                        <div className="space-y-2">

                            <Label>State</Label>

                            <Input
                                value={form.state}
                                onChange={(e) =>
                                    updateField("state", e.target.value)
                                }
                            />

                        </div>

                        {/* City */}

                        <div className="space-y-2">

                            <Label>City</Label>

                            <Input
                                value={form.city}
                                onChange={(e) =>
                                    updateField("city", e.target.value)
                                }
                            />

                        </div>

                        {/* Website */}

                        <div className="space-y-2">

                            <Label>Website</Label>

                            <Input
                                value={form.website}
                                onChange={(e) =>
                                    updateField("website", e.target.value)
                                }
                            />

                        </div>

                        {/* Email */}

                        <div className="space-y-2">

                            <Label>Email</Label>

                            <Input
                                type="email"
                                value={form.email}
                                onChange={(e) =>
                                    updateField("email", e.target.value)
                                }
                                placeholder="college@example.edu.in"
                            />

                        </div>

                        {/* phone */}

                        <div className="space-y-2">

                            <Label>Phone</Label>

                            <Input
                                type="tel"
                                placeholder="9876543210"
                                value={form.phone}
                                maxLength={15}
                                onChange={(e) => {
                                    const value = e.target.value
                                        .replace(/[^\d+ -]/g, "")
                                        .slice(0, 15);

                                    updateField("phone", value);
                                }}
                            />
                            

                        </div>

                        <div className="space-y-2">

                            <Label>Established Year</Label>

                            <Input
                                type="number"
                                min="1800"
                                max={new Date().getFullYear()}
                                placeholder="1994"
                                value={form.established_year ?? ""}
                                onChange={(e) => {
                                    const value = e.target.value.slice(0, 4);

                                    updateField(
                                        "established_year",
                                        value === ""
                                            ? null
                                            : Number(value)
                                    );
                                }}
                            />

                        </div>

                        {/* Address */}

                        <div className="col-span-2 space-y-2">

                            <Label>Address</Label>

                            <Textarea
                                rows={3}
                                value={form.address}
                                onChange={(e) =>
                                    updateField("address", e.target.value)
                                }
                                placeholder="Full college address"
                            />

                        </div>

                        {/* pincode */}

                        <div className="space-y-2">

                            <Label>Pincode</Label>

                            <Input
                                value={form.pincode}
                                onChange={(e) =>
                                    updateField("pincode", e.target.value)
                                }
                            />

                        </div>

                    </div>
                    <DialogFooter>

                        <Button
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>

                        <Button
                            onClick={onSubmit}
                            disabled={!isFormValid || (isEditing && !hasChanges)}
                        >

                            {isEditing
                                ? "Update College"
                                : "Save College"}

                        </Button>

                    </DialogFooter>

                </DialogContent>

            </Dialog>

        </>

    );

}