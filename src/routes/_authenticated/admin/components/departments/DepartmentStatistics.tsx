import { Card } from "@/components/ui/card";
import {
    GraduationCap,
    BookOpen,
    FileText,
    NotebookPen,
    Users,
} from "lucide-react";

interface Props {
    students: number;
    semesters: number;
    subjects: number;
    notes: number;
    pyqs: number;

    onStudents?: () => void;
    onSemesters?: () => void;
    onSubjects?: () => void;
    onNotes?: () => void;
    onPyqs?: () => void;
}

export default function DepartmentStatistics({
    students,
    semesters,
    subjects,
    notes,
    pyqs,
    onStudents,
    onSemesters,
    onSubjects,
    onNotes,
    onPyqs,
}: Props) {

    const cards = [
        {
            title: "Students",
            value: students,
            icon: Users,
            click: onStudents,
        },
        {
            title: "Semesters",
            value: semesters,
            icon: GraduationCap,
            click: onSemesters,
        },
        {
            title: "Subjects",
            value: subjects,
            icon: BookOpen,
            click: onSubjects,
        },
        {
            title: "Notes",
            value: notes,
            icon: NotebookPen,
            click: onNotes,
        },
        {
            title: "PYQs",
            value: pyqs,
            icon: FileText,
            click: onPyqs,
        },
    ];

    return (
        <div className="grid gap-3">

            {cards.map((card) => {

                const Icon = card.icon;

                return (

                    <Card
                        key={card.title}
                        className="cursor-pointer p-4 hover:bg-muted transition"
                        onClick={card.click}
                    >

                        <div className="flex justify-between items-center">

                            <div>

                                <p className="text-sm text-muted-foreground">
                                    {card.title}
                                </p>

                                <p className="text-2xl font-bold">
                                    {card.value}
                                </p>

                            </div>

                            <Icon className="w-7 h-7" />

                        </div>

                    </Card>

                );

            })}

        </div>
    );

}