import type { Database } from "@/integrations/supabase/types";

export type Semester =
    Database["public"]["Tables"]["semesters"]["Row"];

export interface SemesterWithRelations extends Semester {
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

    department?: {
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

export interface DepartmentOption {
    id: string;
    name: string;
    university_id: string;
    college_id: string | null;
}

export interface SemesterFormData {
    university_id: string;
    college_id: string;
    department_id: string;

    number: string;
}

export const createEmptySemesterForm =
    (): SemesterFormData => ({
        university_id: "",
        college_id: "",
        department_id: "",

        number: "",
    });