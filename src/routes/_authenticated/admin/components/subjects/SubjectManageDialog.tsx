import { useMemo, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import type { SubjectWithRelations } from "./types";

interface Props {
    open: boolean;

    onOpenChange: (open: boolean) => void;

    departmentName: string;

    subjects: SubjectWithRelations[];

    onEdit: (
        subject: SubjectWithRelations
    ) => void;

    onDelete: (
        subject: SubjectWithRelations
    ) => void;
}

export default function SubjectManageDialog({
    open,
    onOpenChange,
    departmentName,
    subjects,
    onEdit,
    onDelete,
}: Props) {
    const [search, setSearch] =
        useState("");

    // ============================================================
    // SEARCH SUBJECTS
    // ============================================================

    const filteredSubjects =
        useMemo(() => {
            const query =
                search.trim().toLowerCase();

            if (!query) {
                return subjects;
            }

            return subjects.filter(
                (subject) =>
                    subject.name
                        .toLowerCase()
                        .includes(query)
            );
        }, [subjects, search]);

    // ============================================================
    // EDIT
    // ============================================================

    const handleEdit = (
        subject: SubjectWithRelations
    ) => {
        onOpenChange(false);
        onEdit(subject);
    };

    // ============================================================
    // DELETE
    // ============================================================

    const handleDelete = (
        subject: SubjectWithRelations
    ) => {
        onOpenChange(false);
        onDelete(subject);
    };

    // ============================================================
    // CLOSE
    // ============================================================

    const handleOpenChange = (
        value: boolean
    ) => {
        onOpenChange(value);

        if (!value) {
            setSearch("");
        }
    };

    return (
        <Dialog
            open={open}
            onOpenChange={
                handleOpenChange
            }
        >
            <DialogContent
                className="
          w-[95vw]
          max-w-3xl
          max-h-[85vh]
          overflow-hidden
          p-0
        "
            >

                {/* ======================================================
            HEADER
        ====================================================== */}

                <DialogHeader
                    className="
            border-b
            px-6
            py-5
          "
                >
                    <DialogTitle
                        className="
              text-lg
              font-semibold
            "
                    >
                        Manage Subjects
                    </DialogTitle>

                    <DialogDescription>
                        {departmentName}
                    </DialogDescription>
                </DialogHeader>


                {/* ======================================================
            CONTENT
        ====================================================== */}

                <div
                    className="
            flex
            min-h-0
            flex-col
            gap-4
            px-6
            pb-6
            pt-4
          "
                >

                    {/* ====================================================
              SEARCH
          ==================================================== */}

                    <Input
                        value={search}
                        onChange={(event) =>
                            setSearch(
                                event.target.value
                            )
                        }
                        placeholder="Search subject..."
                        className="h-11"
                        autoFocus
                    />


                    {/* ====================================================
              SUBJECT LIST
          ==================================================== */}

                    <div
                        className="
              min-h-0
              max-h-[55vh]
              overflow-y-auto
              rounded-lg
              border
            "
                    >

                        {filteredSubjects.length ===
                            0 ? (

                            <div
                                className="
                  px-6
                  py-12
                  text-center
                "
                            >
                                <p
                                    className="
                    text-sm
                    text-muted-foreground
                  "
                                >
                                    {search.trim()
                                        ? "No matching subject found."
                                        : "No subjects found."}
                                </p>
                            </div>

                        ) : (

                            <div>

                                {filteredSubjects.map(
                                    (
                                        subject,
                                        index
                                    ) => (

                                        <div
                                            key={subject.id}
                                            className="
                        flex
                        items-center
                        justify-between
                        gap-5
                        border-b
                        px-5
                        py-4
                        last:border-b-0
                        hover:bg-muted/30
                      "
                                        >

                                            {/* ======================================
                          SUBJECT NAME
                      ====================================== */}

                                            <div
                                                className="
                          flex
                          min-w-0
                          flex-1
                          items-start
                          gap-3
                        "
                                            >

                                                <span
                                                    className="
                            w-7
                            shrink-0
                            pt-0.5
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
                            font-medium
                            leading-6
                          "
                                                >
                                                    {subject.name}
                                                </span>

                                            </div>


                                            {/* ======================================
                          ACTIONS
                      ====================================== */}

                                            <div
                                                className="
                          flex
                          shrink-0
                          items-center
                          gap-2
                        "
                                            >

                                                {/* EDIT */}

                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="icon"
                                                    title="Edit subject"
                                                    onClick={() =>
                                                        handleEdit(
                                                            subject
                                                        )
                                                    }
                                                >
                                                    <Pencil
                                                        className="
                              h-4
                              w-4
                            "
                                                    />
                                                </Button>


                                                {/* DELETE */}

                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="icon"
                                                    title="Delete subject"
                                                    className="
                            text-destructive
                            hover:bg-destructive/10
                            hover:text-destructive
                          "
                                                    onClick={() =>
                                                        handleDelete(
                                                            subject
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

                                        </div>

                                    )
                                )}

                            </div>

                        )}

                    </div>

                </div>

            </DialogContent>
        </Dialog>
    );
}