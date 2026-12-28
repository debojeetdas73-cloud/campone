
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { forwardRef, useEffect } from "react";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import {
    SemesterWithRelations,
    DepartmentOption,
    UniversityOption,
    CollegeOption,
} from "./types";

type Props = {

    open: boolean;

    onOpenChange: (open: boolean) => void;

    semesters: SemesterWithRelations[];

    departments: DepartmentOption[];

    universities: UniversityOption[];

    colleges: CollegeOption[];

};

const SemesterReport = forwardRef<HTMLDivElement, Props>(
    (
        {
            open,
            onOpenChange,
            semesters,
            departments,
        },
        ref
    ) => {

        useEffect(() => {
            const style = document.createElement("style");

            style.innerHTML = `
            @media print {

                @page {
                    size: A4 portrait;
                    margin: 12mm;
                }

                html,
                body {
                    width: 210mm;
                    min-height: 297mm;
                    margin: 0;
                    padding: 0;
                    overflow: visible !important;
                }

                body * {
                    visibility: hidden;
                }

                .semester-print-area,
                .semester-print-area * {
                    visibility: visible;
                }

                .semester-print-area {
                    position: absolute !important;
                    left: 0 !important;
                    top: 0 !important;

                    width: 100% !important;
                    max-width: none !important;

                    margin: 0 !important;
                    padding: 0 !important;

                    overflow: visible !important;
                }

                .semester-print-card {
                    page-break-inside: avoid;
                    break-inside: avoid;
                }

                .semester-print-stats {
                    page-break-inside: avoid;
                    break-inside: avoid;
                }

                .semester-print-header {
                    page-break-after: avoid;
                    break-after: avoid;
                }

                /* Hide buttons/dialog controls when printing */
                .semester-no-print {
                    display: none !important;
                }
            }
        `;

            document.head.appendChild(style);

            return () => {
                document.head.removeChild(style);
            };
        }, []);

        const groupedDepartments = departments
            .map((department) => ({

                ...department,

                semesters: semesters
                    .filter(
                        (semester) =>
                            semester.department_id ===
                            department.id
                    )
                    .sort(
                        (a, b) =>
                            a.number - b.number
                    ),

            }))
            .filter(
                (department) =>
                    department.semesters.length > 0
            );

        const totalDepartments =
            groupedDepartments.length;

        const totalSemesters =
            semesters.length;

        const generatedDate =
            new Date().toLocaleDateString(
                "en-IN",
                {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                }
            );
        
        const handlePrint = () => {
            const printWindow = window.open(
                "",
                "_blank",
                "width=1000,height=800"
            );

            if (!printWindow) {
                alert(
                    "Please allow pop-ups for this website to print the report."
                );
                return;
            }

            const report =
                document.getElementById(
                    "semester-print-content"
                );

            if (!report) {
                printWindow.close();

                alert(
                    "Semester report content was not found."
                );

                return;
            }

            printWindow.document.open();

            printWindow.document.write(`
        <!DOCTYPE html>

        <html>

        <head>

            <title>Semester Report</title>

            <meta
                name="viewport"
                content="width=device-width, initial-scale=1"
            />

            <style>

                @page {
                    size: A4 portrait;
                    margin: 12mm;
                }

                * {
                    box-sizing: border-box;
                }

                html,
                body {
                    margin: 0;
                    padding: 0;
                    width: 100%;
                    background: white;
                    color: black;
                    font-family:
                        Arial,
                        Helvetica,
                        sans-serif;
                }

                body {
                    padding: 0;
                }

                .print-container {
                    width: 100%;
                    max-width: 186mm;
                    margin: 0 auto;
                }

                .print-header {
                    text-align: center;
                    border-bottom: 1px solid #d1d5db;
                    padding-bottom: 15px;
                    margin-bottom: 24px;
                }

                .print-header h1 {
                    margin: 0;
                    font-size: 28px;
                    font-weight: 700;
                }

                .print-header p {
                    margin-top: 8px;
                    font-size: 13px;
                    color: #555;
                }

                .department-card {
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    padding: 16px;
                    margin-bottom: 16px;

                    page-break-inside: avoid;
                    break-inside: avoid;
                }

                .department-name {
                    font-size: 17px;
                    font-weight: 700;
                    margin-bottom: 12px;
                }

                .semester-list {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 8px;
                }

                .semester-badge {
                    display: inline-block;
                    border: 1px solid #9ca3af;
                    border-radius: 999px;
                    padding: 6px 12px;
                    font-size: 12px;
                }

                .statistics {
                    border: 1px solid #d1d5db;
                    border-radius: 8px;
                    padding: 20px;
                    margin-top: 20px;

                    page-break-inside: avoid;
                    break-inside: avoid;
                }

                .statistics-grid {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: 30px;
                    text-align: center;
                }

                .stat-label {
                    font-size: 12px;
                    color: #666;
                    margin-bottom: 6px;
                }

                .stat-value {
                    font-size: 28px;
                    font-weight: 700;
                }

                @media print {

                    body {
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }

                }

            </style>

        </head>

        <body>

            <div class="print-container">

                ${report.innerHTML}

            </div>

        </body>

        </html>
    `);

            printWindow.document.close();

            printWindow.focus();

            setTimeout(() => {

                printWindow.print();

                printWindow.close();

            }, 500);
        };

        return (

            <Dialog
                open={open}
                onOpenChange={onOpenChange}
            >

                <DialogContent
                    className="
                        max-w-5xl
                        max-h-[90vh]
                        overflow-y-auto

                        print:fixed
                        print:inset-0
                        print:z-[9999]

                        print:w-full
                        print:max-w-none
                        print:h-auto
                        print:max-h-none

                        print:overflow-visible

                        print:border-none
                        print:shadow-none
                        print:rounded-none
                        print:p-0
                    "
                >

                    <DialogHeader>

                        <div className="flex items-center justify-between">

                            <DialogTitle>

                                Semester Report

                            </DialogTitle>

                            <div className="semester-no-print">

                                <Button
                                    onClick={handlePrint}
                                >
                                    <Printer className="mr-2 h-4 w-4" />
                                    Print
                                </Button>

                            </div>

                        </div>

                    </DialogHeader>

                    <div
                        ref={ref}
                        id="semester-print-content"
                        className="semester-print-area w-full max-w-none space-y-6"
                    >

                        <div
                            className="
                                    semester-print-header
                                    text-center
                                    border-b
                                    pb-5
                                "
                        >

                            <h1 className="text-3xl font-bold">

                                Semester Report

                            </h1>

                            <p className="text-muted-foreground mt-2">

                                Generated on {generatedDate}

                            </p>

                        </div>

                        {groupedDepartments.length === 0 && (

                            <Card>

                                <CardContent className="py-20 text-center">

                                    <h2 className="text-xl font-semibold">

                                        No Semester Found

                                    </h2>

                                    <p className="text-muted-foreground mt-2">

                                        No semesters are available for the selected filters.

                                    </p>

                                </CardContent>

                            </Card>

                        )}

                        {groupedDepartments.map((department) => (

                            <Card
                                key={`department-${department.id}`}
                                className="semester-print-card"
                            >

                                <CardContent className="pt-5">

                                    <h2 className="text-lg font-semibold">

                                        {department.name}

                                    </h2>

                                    <div className="flex flex-wrap gap-2 mt-4">

                                        {department.semesters.map((semester) => (

                                            <Badge
                                                key={`semester-${department.id}-${semester.id}`}
                                                variant="outline"
                                                className="
                                                rounded-full
                                                px-5
                                                py-2
                                                text-sm
                                                font-medium
                                            "
                                            >

                                                Semester {semester.number}

                                            </Badge>

                                        ))}

                                    </div>

                                </CardContent>

                            </Card>

                        ))}

                        <Card>

                            <CardContent className="py-6">

                                <div className="grid grid-cols-2 gap-10">

                                    <div className="text-center">

                                        <p className="text-sm text-muted-foreground">

                                            Total Departments

                                        </p>

                                        <h1 className="text-4xl font-bold">

                                            {totalDepartments}

                                        </h1>

                                    </div>

                                    <div className="text-center">

                                        <p className="text-sm text-muted-foreground">

                                            Total Semesters

                                        </p>

                                        <h1 className="text-4xl font-bold">

                                            {totalSemesters}

                                        </h1>

                                    </div>

                                </div>

                            </CardContent>

                        </Card>

                    </div>

                </DialogContent>

            </Dialog>

        );

    });

SemesterReport.displayName = "SemesterReport";

export default SemesterReport;