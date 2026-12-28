import { College } from "./types";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
    Pencil,
    Globe,
    Trash2,
} from "lucide-react";

interface CollegeActionsProps {
    college: College;
    onEdit: (college: College) => void;

    onDelete: (college: College) => void;
}

export default function CollegeActions({
    college,
    onEdit,
    onDelete,
}: CollegeActionsProps) {
    return (
        <div>

            <h2 className="text-xl font-semibold mb-4">
                Actions
            </h2>

            <div className="space-y-3">

                <Button
                    className="w-full justify-start"
                    onClick={() => onEdit(college)}
                >
                    <Pencil className="mr-2 h-4 w-4" />

                    Edit College
                </Button>

                <Button
                    variant="outline"
                    className="w-full justify-start"
                    disabled={!college.website?.trim()}
                    onClick={() => {
                        if (!college.website?.trim()) {
                            toast.info("Website not available for this college.");
                            return;
                        }

                        window.open(college.website, "_blank", "noopener,noreferrer");
                    }}
                >
                    <Globe className="mr-2 h-4 w-4" />

                    Open College Website
                </Button>

                <Button
                    variant="destructive"
                    onClick={() => onDelete(college)}
                    className="w-full justify-start"
                >
                    <Trash2 className="mr-2 h-4 w-4" />

                    Delete College
                </Button>

            </div>

        </div>
    );
}