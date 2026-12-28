export interface College {
    id: string;
    university_id: string | null;
    university?: {
        id: string;
        name: string;
        short_name: string | null;
    } | null;
    name: string;
    short_name: string | null;
    code: string | null;
    is_independent: boolean;
    college_type: string | null;
    ownership: string | null;
    academic_status: string | null;
    state: string | null;
    city: string | null;
    address: string | null;
    pincode: string | null;
    website: string | null;
    email: string | null;
    phone: string | null;
    description: string | null;
    established_year: number | null;
    logo_url: string | null;
    cover_url: string | null;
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
    code: string;
    college_type: string;
    is_independent: boolean;
    logo_url: string;
    cover_url: string;
    website: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
    description: string;
    established_year: number | null;
    naac_grade: string;
    nirf_rank: number | null;
    ugc_approved: boolean;
    aicte_approved: boolean;
    ownership: string;
    academic_status: string;
}

export const createEmptyCollegeForm = (): CollegeFormData => ({
    university_id: "",
    name: "",
    short_name: "",
    code: "",
    college_type: "affiliated",
    is_independent: false,
    logo_url: "",
    cover_url: "",
    website: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    description: "",
    established_year: null,
    naac_grade: "",
    nirf_rank: null,
    ugc_approved: false,
    aicte_approved: false,
    ownership: "government",
    academic_status: "regular",
});
