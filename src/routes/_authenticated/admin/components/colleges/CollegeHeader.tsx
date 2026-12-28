import { Badge } from "@/components/ui/badge";
import { College } from "./types";
import { School } from "lucide-react";

interface CollegeHeaderProps {
    college: College;
}

export default function CollegeHeader({
    college,
}: CollegeHeaderProps) {
    return (
        <div className="border-b bg-background">

            <div className="flex flex-col items-center px-8 py-6">

                {/* Logo */}

                <div className="h-28 w-28 overflow-hidden rounded-2xl border bg-muted shadow-sm flex items-center justify-center">

                    {college.logo_url ? (
                        <img
                            src={college.logo_url}
                            alt={college.name}
                            className="h-full w-full object-cover"
                        />
                    ) : (
                        <School className="h-12 w-12 text-muted-foreground" />
                    )}

                </div>

                {/* College Name */}

                <h1 className="mt-5 text-4xl font-bold tracking-tight font-bold text-center">

                    {college.name}

                </h1>

                {/* University */}

                <p className="mt-2 text-base text-center">

                    {college.is_independent
                        ? "Independent Institution"
                        : college.university?.name ?? "-"}

                </p>

                {/* Badges */}

                <div className="mt-5 flex flex-wrap justify-center gap-4">

                    <Badge variant="default">

                        Active

                    </Badge>

                    <Badge variant="secondary">

                        {college.ownership}

                    </Badge>

                    <Badge variant="outline">

                        {college.college_type}

                    </Badge>

                </div>

                {/* Information */}

                <div className="mt-8 grid w-full max-w-lg grid-cols-2 gap-y-4">

                    <div className="text-sm text-muted-foreground">

                        Academic Status

                    </div>

                    <div className="text-right font-medium">

                        {college.academic_status || "-"}

                    </div>

                    <div className="text-sm text-muted-foreground">

                        Established Year
                    </div>

                    <div className="text-right font-medium">

                        {college.established_year ?? "-"}

                    </div>

                </div>

            </div>

        </div>
    );
}