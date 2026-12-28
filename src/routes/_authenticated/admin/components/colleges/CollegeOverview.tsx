import { College } from "./types";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";

import { Globe } from "lucide-react";

interface CollegeOverviewProps {
    college: College;
}

export default function CollegeOverview({
    college,
}: CollegeOverviewProps) {
    return (
        <Card>

            <CardHeader>

                <CardTitle>

                    General Information

                </CardTitle>

            </CardHeader>

            <CardContent>

                <div className="space-y-5">

                    <InfoRow
                        label="State"
                        value={college.state}
                    />

                    <InfoRow
                        label="City"
                        value={college.city}
                    />

                    <InfoRow
                        label="Address"
                        value={college.address}
                    />

                    <InfoRow
                        label="Phone"
                        value={college.phone}
                    />

                    <InfoRow
                        label="Email"
                        value={college.email}
                    />


                    <InfoRow
                        label="Established"
                        value={college.established_year}
                    />


                </div>

            </CardContent>

        </Card>
    );
}

interface InfoRowProps {
    label: string;
    value?: string | number | null;
}

function InfoRow({
    label,
    value,
}: InfoRowProps) {
    return (
        <div className="flex items-center justify-between">

            <span className="text-sm text-muted-foreground">

                {label}

            </span>

            <span className="font-medium text-right">

                {value || "-"}

            </span>

        </div>
    );
}