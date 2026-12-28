import type { Database } from "@/integrations/supabase/types";


// ============================================================
// DATABASE TYPES
// ============================================================

export type Subject =
    Database["public"]["Tables"]["subjects"]["Row"];

export type SubjectInsert =
    Database["public"]["Tables"]["subjects"]["Insert"];

export type SubjectUpdate =
    Database["public"]["Tables"]["subjects"]["Update"];


// ============================================================
// SUBJECT FORM
// ============================================================

export interface SubjectFormData {
    university_id: string;
    college_id: string;
    department_id: string;
    semester_id: string;
    name: string;
}


// ============================================================
// UNIVERSITY
// ============================================================

export interface UniversityOption {
    id: string;
    name: string;
}


// ============================================================
// COLLEGE
// ============================================================

export interface CollegeOption {
    id: string;
    name: string;
    university_id: string;
}


// ============================================================
// DEPARTMENT
// ============================================================

export interface DepartmentOption {
    id: string;
    name: string;
    university_id: string;
    college_id: string | null;
}


// ============================================================
// SEMESTER
// ============================================================

export interface SemesterOption {
    id: string;
    number: number;
    department_id: string;
}


// ============================================================
// SUBJECT WITH RELATIONS
// ============================================================

export interface SubjectWithRelations extends Subject {
    college_id: string | null;

    department?: {
        id: string;
        name: string;
        university_id: string;
        college_id: string | null;
    } | null;

    college?: {
        id: string;
        name: string;
        university_id: string;
    } | null;
}