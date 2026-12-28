import { useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useProfile } from "@/hooks/use-profile";

import SubjectTable from "./subjects/SubjectTable";
import SubjectForm from "./subjects/SubjectForm";

import type {
  SubjectFormData,
  SubjectWithRelations,
  UniversityOption,
  CollegeOption,
  DepartmentOption,
  SemesterOption,
} from "./subjects/types";


export default function Subjects() {
  const queryClient = useQueryClient();
  const { data: profileData } = useProfile();
  const isCollegeAdmin = profileData?.roles.includes("college_admin") ?? false;
  const assignedCollegeId = isCollegeAdmin
    ? profileData?.profile?.college_id ?? null
    : null;


  // ============================================================
  // STATE
  // ============================================================

  const [formOpen, setFormOpen] =
    useState(false);

  const [editingSubject, setEditingSubject] =
    useState<SubjectWithRelations | null>(null);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [universityFilter, setUniversityFilter] =
    useState("all");

  const [collegeFilter, setCollegeFilter] =
    useState("all");

  const [departmentFilter, setDepartmentFilter] =
    useState("all");


  // ============================================================
  // UNIVERSITIES
  // ============================================================

  const { data: universities = [] } =
    useQuery({
      queryKey: ["subject-universities"],

      queryFn: async () => {
        const { data, error } =
          await supabase
            .from("universities")
            .select("id, name")
            .is("deleted_at", null)
            .order("name");

        if (error) {
          throw error;
        }

        return (data ?? []).filter((university) =>
          assignedCollegeId ? university.id === profileData?.profile?.university_id : true,
        ) as UniversityOption[];
      },
    });


  // ============================================================
  // COLLEGES
  // ============================================================

  const { data: colleges = [] } =
    useQuery({
      queryKey: ["subject-colleges"],

      queryFn: async () => {
        const { data, error } =
          await supabase
            .from("colleges")
            .select(
              "id, name, university_id"
            )
            .is("deleted_at", null)
            .order("name");

        if (error) {
          throw error;
        }

        return (data ?? []).filter((college) =>
          assignedCollegeId ? college.id === assignedCollegeId : true,
        ) as CollegeOption[];
      },
    });


  // ============================================================
  // DEPARTMENTS
  // ============================================================

  const { data: departments = [] } =
    useQuery({
      queryKey: ["subject-departments"],

      queryFn: async () => {
        const { data, error } =
          await supabase
            .from("departments")
            .select(
              "id, name, university_id, college_id"
            )
            .is("deleted_at", null)
            .order("name");

        if (error) {
          throw error;
        }

        return (data ?? []).filter((department) =>
          assignedCollegeId ? department.college_id === assignedCollegeId : true,
        ) as DepartmentOption[];
      },
    });


  // ============================================================
  // SEMESTERS
  // ============================================================

  const { data: semesters = [] } =
    useQuery({
      queryKey: ["subject-semesters"],

      queryFn: async () => {
        const { data, error } =
          await supabase
            .from("semesters")
            .select(
              "id, number, department_id"
            )
            .is("deleted_at", null)
            .order("number");

        if (error) {
          throw error;
        }

        return data as SemesterOption[];
      },
    });


  // ============================================================
  // FILTERED COLLEGES
  // ============================================================

  const filteredColleges = useMemo(() => {

    if (universityFilter === "all") {
      return [];
    }

    return colleges.filter(
      (college) =>
        college.university_id ===
        universityFilter
    );

  }, [
    colleges,
    universityFilter,
  ]);


  // ============================================================
  // FILTERED DEPARTMENTS
  // ============================================================

  const filteredDepartments = useMemo(() => {

    return departments.filter(
      (department) => {

        // ------------------------------------------------------
        // UNIVERSITY FILTER
        // ------------------------------------------------------

        if (
          universityFilter !== "all" &&
          department.university_id !==
          universityFilter
        ) {
          return false;
        }


        // ------------------------------------------------------
        // COLLEGE FILTER
        // ------------------------------------------------------

        if (
          collegeFilter !== "all" &&
          department.college_id !==
          collegeFilter
        ) {
          return false;
        }


        return true;
      }
    );

  }, [
    departments,
    universityFilter,
    collegeFilter,
  ]);


  // ============================================================
  // SUBJECTS
  // ============================================================

  const {
    data: subjects = [],
    isLoading,
  } = useQuery({

    queryKey: ["subjects"],

    queryFn: async () => {

      const { data, error } =
        await supabase
          .from("subjects")
          .select("*")
          .is("deleted_at", null)
          .order("name");

      if (error) {
        throw error;
      }

      return data as SubjectWithRelations[];
    },

  });


  // ============================================================
  // ADD SUBJECT
  // ============================================================

  const handleAdd = () => {

    setEditingSubject(null);

    setFormOpen(true);

  };


  // ============================================================
  // EDIT SUBJECT
  // ============================================================

  const handleEdit = (
    subject: SubjectWithRelations
  ) => {

    setEditingSubject(subject);

    setFormOpen(true);

  };


  // ============================================================
  // SAVE / UPDATE SUBJECT
  // ============================================================

  const handleSubmit = async (
    form: SubjectFormData
  ) => {
    try {
      const payload: {
        college_id?: string | null;
        department_id: string;
        semester_id: string;
        name: string;
      } = {
        college_id:
          form.college_id === "university"
            ? null
            : form.college_id,

        department_id:
          form.department_id,

        semester_id:
          form.semester_id,

        name:
          form.name.trim(),
      };


      // ==========================================================
      // EDIT EXISTING SUBJECT
      // ==========================================================

      if (editingSubject) {
        const { error } =
          await supabase
            .from("subjects")
            .update(payload as any)
            .eq(
              "id",
              editingSubject.id
            );

        if (error) {
          throw error;
        }

        await queryClient.invalidateQueries({
          queryKey: ["subjects"],
        });

        toast.success(
          "Subject updated successfully",
          {
            description:
              `"${form.name}" has been updated.`,
          }
        );

        return;
      }


      // ==========================================================
      // CHECK WHETHER SUBJECT ALREADY EXISTS
      // ==========================================================

      const { data: existingSubject, error: checkError } =
        await supabase
          .from("subjects")
          .select("id, name")
          .eq(
            "department_id",
            form.department_id
          )
          .eq(
            "semester_id",
            form.semester_id
          )
          .is("deleted_at", null)
          .ilike(
            "name",
            form.name.trim()
          )
          .maybeSingle();


      if (checkError) {
        throw checkError;
      }


      // ==========================================================
      // DUPLICATE
      // ==========================================================

      if (existingSubject) {
        toast.error(
          "Subject already exists",
          {
            description:
              `"${form.name}" already exists for this department and semester.`,
          }
        );

        return;
      }


      // ==========================================================
      // INSERT NEW SUBJECT
      // ==========================================================

      const { error: insertError } =
        await supabase
          .from("subjects")
          .insert({
            department_id: payload.department_id,
            semester_id: payload.semester_id,
            name: payload.name,
          });


      if (insertError) {
        throw insertError;
      }


      // ==========================================================
      // REFRESH TABLE
      // ==========================================================

      await queryClient.invalidateQueries({
        queryKey: ["subjects"],
      });


      // ==========================================================
      // SUCCESS
      // ==========================================================

      toast.success(
        "Subject saved successfully",
        {
          description:
            `"${form.name}" has been added.`,
        }
      );

    } catch (error: any) {

      console.error(
        "Subject save error:",
        error
      );


      // ==========================================================
      // DATABASE DUPLICATE
      // ==========================================================

      if (
        error?.code === "23505" ||
        error?.message?.includes(
          "subjects_unique_name_per_department_semester"
        )
      ) {

        toast.error(
          "Subject already exists",
          {
            description:
              `"${form.name}" already exists for this department and semester.`,
          }
        );

        return;
      }


      // ==========================================================
      // OTHER ERROR
      // ==========================================================

      toast.error(
        editingSubject
          ? "Failed to update subject"
          : "Failed to save subject",
        {
          description:
            error?.message ??
            "Something went wrong while saving the subject.",
        }
      );

      throw error;
    }
  };


  // ============================================================
  // DELETE SUBJECT
  // ============================================================

  const handleDelete = async (
    subject: SubjectWithRelations
  ) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${subject.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      const { error } =
        await supabase
          .from("subjects")
          .update({
            deleted_at:
              new Date().toISOString(),
          } as any)
          .eq("id", subject.id);

      if (error) {
        throw error;
      }

      toast.success(
        "Subject deleted successfully",
        {
          description:
            `${subject.name} has been removed.`,
        }
      );

      await queryClient.invalidateQueries({
        queryKey: ["subjects"],
      });

    } catch (error) {
      console.error(
        "Subject delete error:",
        error
      );

      toast.error(
        "Failed to delete subject",
        {
          description:
            error instanceof Error
              ? error.message
              : "Something went wrong.",
        }
      );
    }
  };


  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div className="space-y-6">


      {/* ========================================================
          HEADER
      ======================================================== */}

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-semibold">
            Subjects
          </h2>

          <p className="text-sm text-muted-foreground">
            Manage subjects by department.
          </p>

        </div>


        <button
          type="button"
          onClick={handleAdd}
          className="
            rounded-lg
            bg-primary
            px-4
            py-2
            text-sm
            font-medium
            text-primary-foreground
            hover:bg-primary/90
          "
        >
          + Add Subject
        </button>

      </div>


      {/* ========================================================
          TABLE
      ======================================================== */}

      {isLoading ? (

        <div
          className="
            rounded-xl
            border
            p-10
            text-center
            text-sm
            text-muted-foreground
          "
        >
          Loading subjects...
        </div>

      ) : (

        <SubjectTable

          subjects={subjects}

          universities={universities}

          colleges={filteredColleges}

          departments={filteredDepartments}

          searchTerm={searchTerm}

          universityFilter={
            universityFilter
          }

          collegeFilter={
            collegeFilter
          }

          departmentFilter={
            departmentFilter
          }

          onSearchChange={
            setSearchTerm
          }

          onUniversityFilterChange={(
            value
          ) => {

            setUniversityFilter(
              value
            );

            setCollegeFilter(
              "all"
            );

            setDepartmentFilter(
              "all"
            );

          }}

          onCollegeFilterChange={(
            value
          ) => {

            setCollegeFilter(
              value
            );

            setDepartmentFilter(
              "all"
            );

          }}

          onDepartmentFilterChange={
            setDepartmentFilter
          }

          onEdit={
            handleEdit
          }

          onDelete={
            handleDelete
          }

        />

      )}


      {/* ========================================================
          SUBJECT FORM
      ======================================================== */}

      <SubjectForm

        open={formOpen}

        onOpenChange={(open) => {
          setFormOpen(open);

          if (!open) {
            setEditingSubject(null);
          }
        }}

        subject={
          editingSubject
        }

        universities={
          universities
        }

        colleges={
          colleges
        }

        departments={
          departments
        }

        semesters={
          semesters
        }

        subjects={
          subjects
        }

        onSubmit={
          handleSubmit
        }

      />

    </div>
  );
}