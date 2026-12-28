import {
    Building2,
    GraduationCap,
    BookOpen,
    Users,
} from "lucide-react";

type Props = {
    departments: number;
    colleges: number;
    resources: number;
    students: number;
};

export default function UniversityStats({
    departments,
    colleges,
    resources,
    students,
}: Props) {
    const stats = [
        {
            title: "Departments",
            value: departments,
            icon: Building2,
        },
        {
            title: "Colleges",
            value: colleges,
            icon: GraduationCap,
        },
        {
            title: "Resources",
            value: resources,
            icon: BookOpen,
        },
        {
            title: "Students",
            value: students,
            icon: Users,
        },
    ];

    return (
        <div className="grid grid-cols-2 gap-4 mt-6">
            {stats.map((item) => {
                const Icon = item.icon;

                return (
                    <div
                        key={item.title}
                        className="rounded-lg border p-4"
                    >
                        <div className="flex items-center justify-between">

                            <div>
                                <p className="text-sm text-muted-foreground">
                                    {item.title}
                                </p>

                                <p className="mt-2 text-2xl font-bold">
                                    {item.value}
                                </p>
                            </div>

                            <Icon className="h-8 w-8 text-primary" />

                        </div>
                    </div>
                );
            })}
        </div>
    );
}