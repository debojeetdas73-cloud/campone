import { forwardRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import type {
    CollegeOption,
    DepartmentOption,
    SemesterOption,
    SubjectWithRelations,
    UniversityOption,
} from "./types";

type Props = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    subjects: SubjectWithRelations[];
    departments: DepartmentOption[];
    semesters: SemesterOption[];
    universities: UniversityOption[];
    colleges: CollegeOption[];
};

const SubjectReport = forwardRef<HTMLDivElement, Props>(
    ({ open, onOpenChange, subjects, departments, semesters, universities, colleges }, ref) => {
        useEffect(() => {
            const style = document.createElement("style");
            style.innerHTML = `
        @media print {
          @page { size: A4 portrait; margin: 12mm; }
          body * { visibility: hidden; }
          .subject-print-area, .subject-print-area * { visibility: visible; }
          .subject-print-area { position: absolute; left: 0; top: 0; width: 100%; }
          .subject-no-print { display: none !important; }
        }
      `;
            document.head.appendChild(style);
            return () => document.head.removeChild(style);
        }, []);

        const groupedDepartments = departments
            .map((department) => ({
                ...department,
                subjects: subjects.filter((subject) => subject.department_id === department.id),
            }))
            .filter((department) => department.subjects.length > 0);

        const generatedDate = new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });

        const handlePrint = () => {
            const printWindow = window.open("", "_blank", "width=1000,height=800");
            if (!printWindow) {
                alert("Please allow pop-ups for this website to print the report.");
                return;
            }

            const report = document.getElementById("subject-print-content");
            if (!report) {
                printWindow.close();
                alert("The report content was not found.");
                return;
            }

            printWindow.document.open();
            printWindow.document.write(`<!DOCTYPE html><html><head><title>Subject Report</title><style>body{font-family:Arial,sans-serif;padding:16px;color:#111}table{width:100%;border-collapse:collapse}th,td{border:1px solid #d1d5db;padding:8px;text-align:left}h1,h2,h3{margin:0 0 8px}p{margin:4px 0;color:#4b5563}</style></head><body>${report.innerHTML}</body></html>`);
            printWindow.document.close();
            printWindow.focus();
            printWindow.print();
        };

        return (
            <Dialog open={open} onOpenChange={onOpenChange}>
                <DialogContent className="max-w-3xl">
                    <DialogHeader>
                        <DialogTitle>Subject Report</DialogTitle>
                    </DialogHeader>

                    <div className="subject-print-area" id="subject-print-content" ref={ref}>
                        <div className="mb-4 flex items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-semibold">Subject Report</h2>
                                <p className="text-sm text-muted-foreground">Generated on {generatedDate}</p>
                            </div>
                            <div className="subject-no-print">
                                <Button onClick={handlePrint}>Print</Button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <Card>
                                <CardContent className="py-4">
                                    <div className="flex flex-wrap gap-4 text-sm">
                                        <div>
                                            <span className="font-medium">Universities:</span> {universities.length}
                                        </div>
                                        <div>
                                            <span className="font-medium">Colleges:</span> {colleges.length}
                                        </div>
                                        <div>
                                            <span className="font-medium">Departments:</span> {departments.length}
                                        </div>
                                        <div>
                                            <span className="font-medium">Semesters:</span> {semesters.length}
                                        </div>
                                        <div>
                                            <span className="font-medium">Subjects:</span> {subjects.length}
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            {groupedDepartments.map((department) => (
                                <Card key={department.id}>
                                    <CardContent className="py-4">
                                        <h3 className="mb-3 text-base font-semibold">{department.name}</h3>
                                        <div className="overflow-x-auto">
                                            <table className="min-w-[560px]">
                                                <thead>
                                                    <tr>
                                                        <th style={{ width: "40%" }}>Subject</th>
                                                        <th style={{ width: "20%" }}>Code</th>
                                                        <th style={{ width: "20%" }}>Semester</th>
                                                        <th style={{ width: "20%" }}>Department</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {department.subjects.map((subject) => (
                                                        <tr key={subject.id}>
                                                            <td>{subject.name}</td>
                                                            <td>{subject.code ?? "—"}</td>
                                                            <td>{subject.semester ? `Sem ${subject.semester.number}` : "—"}</td>
                                                            <td>{department.name}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    </div>
                </DialogContent>
            </Dialog>
        );
    }
);

SubjectReport.displayName = "SubjectReport";

export default SubjectReport;
