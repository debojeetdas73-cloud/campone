import { Badge } from "@/components/ui/badge";

export function CollegeTypeBadge({
    type,
}: {
    type: string;
}) {
    const map: Record<string, { label: string; className: string }> = {
        engineering_college: {
            label: "Engineering",
            className: "bg-blue-100 text-blue-700 border-blue-200",
        },
        medical_college: {
            label: "Medical",
            className: "bg-red-100 text-red-700 border-red-200",
        },
        law_college: {
            label: "Law",
            className: "bg-purple-100 text-purple-700 border-purple-200",
        },
        management_institute: {
            label: "Management",
            className: "bg-green-100 text-green-700 border-green-200",
        },
        iit: {
            label: "IIT",
            className: "bg-orange-100 text-orange-700 border-orange-200",
        },
        nit: {
            label: "NIT",
            className: "bg-yellow-100 text-yellow-700 border-yellow-200",
        },
    };

    const badge = map[type] ?? {
        label: type,
        className: "",
    };

    return <Badge className={badge.className}>{badge.label}</Badge>;
}

export function OwnershipBadge({
    ownership,
}: {
    ownership: string;
}) {
    const map: Record<string, { label: string; className: string }> = {
        government: {
            label: "Government",
            className: "bg-green-100 text-green-700 border-green-200",
        },
        private: {
            label: "Private",
            className: "bg-blue-100 text-blue-700 border-blue-200",
        },
        government_aided: {
            label: "Govt. Aided",
            className: "bg-purple-100 text-purple-700 border-purple-200",
        },
        ppp: {
            label: "PPP",
            className: "bg-orange-100 text-orange-700 border-orange-200",
        },
    };

    const badge = map[ownership] ?? {
        label: ownership,
        className: "",
    };

    return <Badge className={badge.className}>{badge.label}</Badge>;
}

export function AcademicStatusBadge({
    status,
}: {
    status: string;
}) {
    const map: Record<string, { label: string; className: string }> = {
        regular: {
            label: "Regular",
            className: "bg-green-100 text-green-700 border-green-200",
        },
        autonomous: {
            label: "Autonomous",
            className: "bg-purple-100 text-purple-700 border-purple-200",
        },
        constituent: {
            label: "Constituent",
            className: "bg-blue-100 text-blue-700 border-blue-200",
        },
        deemed: {
            label: "Deemed",
            className: "bg-orange-100 text-orange-700 border-orange-200",
        },
        affiliated: {
            label: "Affiliated",
            className: "bg-yellow-100 text-yellow-700 border-yellow-200",
        },
    };

    const badge = map[status] ?? {
        label: status,
        className: "",
    };

    return <Badge className={badge.className}>{badge.label}</Badge>;
}