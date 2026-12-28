import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

import {
    Plus,
    School,
    FileText,
    CalendarDays,
    Briefcase,
    Download,
} from "lucide-react";

import {
    GraduationCap,
    Building2,
    Users,
    BookOpen,
    Sparkles,
} from "lucide-react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";


export default function Dashboard() {
    const stats = useQuery({
        queryKey: ["admin-dashboard"],

        queryFn: async () => {
            const [
                universities,
                colleges,
                students,
                notes,
            ] = await Promise.all([
                supabase.from("universities").select("id", {
                    head: true,
                    count: "exact",
                }),

                supabase.from("colleges").select("id", {
                    head: true,
                    count: "exact",
                }),

                supabase.from("profiles").select("user_id", {
                    head: true,
                    count: "exact",
                }),

                supabase.from("notes").select("id", {
                    head: true,
                    count: "exact",
                }),
            ]);

            return {
                universities: universities.count ?? 0,
                colleges: colleges.count ?? 0,
                students: students.count ?? 0,
                notes: notes.count ?? 0,
            };
        },
    });
    return (
        <div className="space-y-6">

            <Card className="border-0 overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white shadow-xl">

                <CardContent className="p-8">

                    <div className="flex items-center justify-between">

                        <div>

                            <div className="flex items-center gap-2 mb-3">

                                <Sparkles className="h-6 w-6" />

                                <span className="text-sm uppercase tracking-widest font-semibold">
                                    CampOne Administration
                                </span>

                            </div>

                            <h1 className="text-4xl font-bold">
                                Welcome Back 👋
                            </h1>

                            <p className="mt-2 text-blue-100 text-lg">
                                Manage your universities, colleges, students and resources from one place.
                            </p>

                            <div className="flex flex-wrap gap-6 mt-6 text-sm text-blue-100">

                                <span>
                                    📅 {new Date().toLocaleDateString()}
                                </span>

                                <span>
                                    🕒 Last Login: Today
                                </span>

                            </div>

                        </div>

                        <GraduationCap className="hidden lg:block h-32 w-32 opacity-20" />

                    </div>

                </CardContent>

            </Card>

            <div className="grid gap-4 md:grid-cols-4">

                {/* University Card */}
                <Card className="hover:shadow-lg transition-all cursor-pointer">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">

                        <CardTitle className="text-sm font-medium">
                            Universities
                        </CardTitle>

                        <GraduationCap className="h-5 w-5 text-blue-600" />

                    </CardHeader>

                    <CardContent>

                        <div className="text-3xl font-bold">
                            {stats.data?.universities ?? 0}
                        </div>

                        <p className="text-xs text-muted-foreground mt-1">
                            Registered Universities
                        </p>

                    </CardContent>

                </Card>

                {/* collehe card */}
                <Card className="hover:shadow-lg transition-all cursor-pointer">

                    <CardHeader className="flex flex-row items-center justify-between pb-2">

                        <CardTitle className="text-sm font-medium">
                            Colleges
                        </CardTitle>

                        <Building2 className="h-5 w-5 text-green-600" />

                    </CardHeader>

                    <CardContent>

                        <div className="text-3xl font-bold">
                            {stats.data?.colleges ?? 0}
                        </div>

                        <p className="text-xs text-muted-foreground mt-1">
                            Affiliated & Autonomous
                        </p>

                    </CardContent>

                </Card>

                {/* students Card */}

                <Card className="hover:shadow-lg transition-all cursor-pointer">

                    <CardHeader className="flex flex-row items-center justify-between pb-2">

                        <CardTitle className="text-sm font-medium">
                            Students
                        </CardTitle>

                        <Users className="h-5 w-5 text-orange-600" />

                    </CardHeader>

                    <CardContent>

                        <div className="text-3xl font-bold">
                            {stats.data?.students ?? 0}
                        </div>

                        <p className="text-xs text-muted-foreground mt-1">
                            Registered Students
                        </p>

                    </CardContent>

                </Card>

                {/* notes Card */}
                <Card className="hover:shadow-lg transition-all cursor-pointer">

                    <CardHeader className="flex flex-row items-center justify-between pb-2">

                        <CardTitle className="text-sm font-medium">
                            Notes
                        </CardTitle>

                        <BookOpen className="h-5 w-5 text-purple-600" />

                    </CardHeader>

                    <CardContent>

                        <div className="text-3xl font-bold">
                            {stats.data?.notes ?? 0}
                        </div>

                        <p className="text-xs text-muted-foreground mt-1">
                            Uploaded Notes
                        </p>

                    </CardContent>

                </Card>

            </div>
            <Card>

                <CardHeader>

                    <CardTitle>
                        Quick Actions
                    </CardTitle>

                </CardHeader>

                <CardContent>

                    <div className="grid gap-3 md:grid-cols-4">

                        <Button className="justify-start">
                            <Plus className="mr-2 h-4 w-4" />
                            Add University
                        </Button>

                        <Button className="justify-start">
                            <School className="mr-2 h-4 w-4" />
                            Add College
                        </Button>

                        <Button className="justify-start">
                            <Building2 className="mr-2 h-4 w-4" />
                            Add Department
                        </Button>

                        <Button className="justify-start">
                            <BookOpen className="mr-2 h-4 w-4" />
                            Upload Notes
                        </Button>

                        <Button className="justify-start">
                            <FileText className="mr-2 h-4 w-4" />
                            Upload PYQ
                        </Button>

                        <Button className="justify-start">
                            <CalendarDays className="mr-2 h-4 w-4" />
                            Add Event
                        </Button>

                        <Button className="justify-start">
                            <Briefcase className="mr-2 h-4 w-4" />
                            Add Internship
                        </Button>

                        <Button className="justify-start">
                            <Download className="mr-2 h-4 w-4" />
                            Add Download
                        </Button>

                    </div>

                </CardContent>

            </Card>
            <div className="grid gap-6 lg:grid-cols-2">

                {/* Recent Activity */}

                <Card>

                    <CardHeader>

                        <CardTitle>
                            Recent Activity
                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <div className="space-y-4">

                            <div className="border-l-4 border-blue-500 pl-4">

                                <p className="font-medium">
                                    Operating System Notes uploaded
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    Computer Science • Today
                                </p>

                            </div>

                            <div className="border-l-4 border-green-500 pl-4">

                                <p className="font-medium">
                                    Internship added
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    Placement Cell
                                </p>

                            </div>

                            <div className="border-l-4 border-orange-500 pl-4">

                                <p className="font-medium">
                                    New Event Created
                                </p>

                                <p className="text-sm text-muted-foreground">
                                    Digboi College
                                </p>

                            </div>

                        </div>

                    </CardContent>

                </Card>

                {/* Pending Approvals */}

                <Card>

                    <CardHeader>

                        <CardTitle>
                            Pending Approvals
                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <div className="space-y-3">

                            <div className="flex justify-between">

                                <span>Notes</span>

                                <span className="font-bold">4</span>

                            </div>

                            <div className="flex justify-between">

                                <span>PYQs</span>

                                <span className="font-bold">2</span>

                            </div>

                            <div className="flex justify-between">

                                <span>Projects</span>

                                <span className="font-bold">6</span>

                            </div>

                            <div className="flex justify-between">

                                <span>Marketplace</span>

                                <span className="font-bold">3</span>

                            </div>

                        </div>

                    </CardContent>

                </Card>

            </div>
            <div className="grid gap-6 lg:grid-cols-2">

                {/* Latest Users */}

                <Card>

                    <CardHeader>

                        <CardTitle>
                            Latest Registered Users
                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <div className="space-y-4">

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="font-medium">
                                        Debojeet Das
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        Computer Science
                                    </p>

                                </div>

                                <span className="text-xs bg-green-100 text-green-700 rounded-full px-2 py-1">
                                    Student
                                </span>

                            </div>

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="font-medium">
                                        Rahul Sharma
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        Mechanical Engineering
                                    </p>

                                </div>

                                <span className="text-xs bg-blue-100 text-blue-700 rounded-full px-2 py-1">
                                    Moderator
                                </span>

                            </div>

                            <div className="flex justify-between items-center">

                                <div>

                                    <p className="font-medium">
                                        Priya Das
                                    </p>

                                    <p className="text-sm text-muted-foreground">
                                        Civil Engineering
                                    </p>

                                </div>

                                <span className="text-xs bg-purple-100 text-purple-700 rounded-full px-2 py-1">
                                    Admin
                                </span>

                            </div>

                        </div>

                    </CardContent>

                </Card>

                {/* Platform Health */}

                <Card>

                    <CardHeader>

                        <CardTitle>
                            Platform Health
                        </CardTitle>

                    </CardHeader>

                    <CardContent>

                        <div className="space-y-4">

                            <div className="flex justify-between">

                                <span>Server</span>

                                <span className="text-green-600 font-semibold">
                                    Online
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>Database</span>

                                <span className="text-green-600 font-semibold">
                                    Connected
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>Storage</span>

                                <span className="text-green-600 font-semibold">
                                    Healthy
                                </span>

                            </div>

                            <div className="flex justify-between">

                                <span>Authentication</span>

                                <span className="text-green-600 font-semibold">
                                    Active
                                </span>

                            </div>

                        </div>

                    </CardContent>

                </Card>

            </div>

        </div>

    );
}