export interface College {
    id: string;

    university_id: string;

    name: string;

    short_name: string;

    affiliation_type: string;

    state: string;

    city: string;

    website: string;

    description: string;

    logo_url: string;

    status: string;

    is_verified: boolean;

    created_at: string;

    updated_at: string;

    deleted_at: string | null;
}

export interface CollegeFormData {
    university_id: string;

    name: string;

    short_name: string;

    affiliation_type: string;

    state: string;

    city: string;

    website: string;

    description: string;

    logo_url: string;
}

export const createEmptyCollegeForm = (): CollegeFormData => ({
    university_id: "",
    name: "",
    short_name: "",
    affiliation_type: "affiliated",
    state: "",
    city: "",
    website: "",
    description: "",
    logo_url: "",
});

export function formatWebsite(url?: string) {
    if (!url) return "";

    if (
        url.startsWith("http://") ||
        url.startsWith("https://")
    ) {
        return url;
    }

    return `https://${url}`;
}