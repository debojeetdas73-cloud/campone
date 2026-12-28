import type { Database } from "@/integrations/supabase/types";

export type Department = Database["public"]["Tables"]["departments"]["Row"];

export interface DepartmentWithRelations extends Department {
    university?: {
        id: string;
        name: string;
        short_name: string | null;
    } | null;
    college?: {
        id: string;
        name: string;
        short_name: string | null;
    } | null;
}

export interface UniversityOption {
    id: string;
    name: string;
}

export interface CollegeOption {
    id: string;
    name: string;
    university_id: string;
}

export interface DepartmentFormData {
    university_id: string;
    college_id: string;

    name: string;
    short_name: string;
    code: string;
}

export const createEmptyDepartmentForm = (): DepartmentFormData => ({
    university_id: "",
    college_id: "",

    name: "",
    short_name: "",
    code: "",
});
