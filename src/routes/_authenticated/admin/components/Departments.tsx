
import { useQuery, useQueryClient } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { toast } from "sonner";

import { supabase } from "@/integrations/supabase/client";

import DepartmentTable from "./departments/DepartmentTable";
import DepartmentDrawer from "./departments/DepartmentDrawer";
import DepartmentForm from "./departments/DepartmentForm";

import ConfirmDeleteDialog from "@/components/admin/dialogs/ConfirmDeleteDialog";
import DepartmentReport from "@/components/admin/reports/DepartmentReport";
import { useEffect, useMemo, useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import { useAdminNavigationStore } from "@/store/adminNavigationStore";
import { useProfile } from "@/hooks/use-profile";

import {
  DepartmentWithRelations,
  DepartmentFormData,
  createEmptyDepartmentForm,
  UniversityOption,
  CollegeOption,
} from "./departments/types";
const DEPARTMENTS_QUERY_KEY = ["departments"];
const UNIVERSITIES_QUERY_KEY = ["universities"];
const COLLEGES_QUERY_KEY = ["colleges"];


export default function Departments() {

  const queryClient = useQueryClient();

  const {
    universityId,
    collegeId,
    clearDepartmentFilters,
  } = useAdminNavigationStore();



  const printRef = useRef<HTMLDivElement>(null);

  const [search, setSearch] = useState("");

  const [selectedUniversity, setSelectedUniversity] =
    useState(universityId);

  const [selectedCollege, setSelectedCollege] =
    useState(collegeId);

  const handleUniversityChange = (value: string) => {
    setSelectedUniversity(value);

    // Reset college whenever university changes
    setSelectedCollege("all");
  };
  useEffect(() => {
    if (universityId !== "all" || collegeId !== "all") {
      setSelectedUniversity(universityId);
      setSelectedCollege(collegeId);

      clearDepartmentFilters();
    }
  }, [
    universityId,
    collegeId,
    clearDepartmentFilters,
  ]);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const [formOpen, setFormOpen] = useState(false);

  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selectedDepartment, setSelectedDepartment] =
    useState<DepartmentWithRelations | null>(null);

  const [deletingDepartment, setDeletingDepartment] =
    useState<DepartmentWithRelations | null>(null);

  const [form, setForm] =
    useState<DepartmentFormData>(createEmptyDepartmentForm());

  const [initialForm, setInitialForm] =
    useState<DepartmentFormData>(createEmptyDepartmentForm());

  const onFormChange = (
    field: keyof DepartmentFormData,
    value: string,
  ) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const universities = useQuery({
    queryKey: UNIVERSITIES_QUERY_KEY,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("universities")
        .select("id, name")
        .is("deleted_at", null)
        .order("name");

      if (error) throw error;

      return (data ?? []) as UniversityOption[];
    },
  });

  const { data: profileData } = useProfile();
  const scopedCollegeId = profileData?.roles.includes("college_admin")
    ? profileData.profile?.college_id
    : null;
  const colleges = useQuery({
    queryKey: COLLEGES_QUERY_KEY,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("colleges")
        .select("id, name, university_id")
        .is("deleted_at", null)
        .order("name");

      if (error) throw error;

      return (data ?? []) as CollegeOption[];
    },
  });

  const departments = useQuery({
    queryKey: [...DEPARTMENTS_QUERY_KEY, scopedCollegeId],
    queryFn: async () => {
      let query = supabase
        .from("departments")
        .select(`
                *,
                university:universities(
                    id,
                    name,
                    short_name
                ),
                college:colleges(
                    id,
                    name,
                    short_name
                )
            `)
        .is("deleted_at", null);

      if (scopedCollegeId) {
        query = query.eq("college_id", scopedCollegeId);
      }

      const { data, error } = await query.order("name");

      if (error) throw error;

      return (data ?? []) as DepartmentWithRelations[];
    },
  });

  const filteredDepartments = useMemo(() => {
    let result = [...(departments.data ?? [])];

    // University filter
    if (selectedUniversity !== "all") {
      result = result.filter(
        (department) =>
          department.university_id === selectedUniversity
      );
    }

    // College filter
    if (selectedCollege === "university") {
      result = result.filter(
        (department) => !department.college_id
      );
    } else if (selectedCollege !== "all") {
      result = result.filter(
        (department) =>
          department.college_id === selectedCollege
      );
    }

    // Search
    const keyword = search.trim().toLowerCase();

    if (keyword) {
      result = result.filter((department) => {
        const haystack = [
          department.name,
          department.short_name,
          department.code,
          department.college?.name,
          department.university?.name,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return haystack.includes(keyword);
      });
    }

    return result;
  }, [
    departments.data,
    search,
    selectedUniversity,
    selectedCollege,
  ]);

  const handleView = (department: DepartmentWithRelations) => {
    console.log("View clicked:", department);

    setSelectedDepartment(department);
    setDrawerOpen(true);
  };

  const handleEdit = (department: DepartmentWithRelations) => {
    setSelectedDepartment(department);

    const formData: DepartmentFormData = {
      university_id: department.university_id ?? "",
      college_id: department.college_id ?? "",

      name: department.name ?? "",
      short_name: department.short_name ?? "",
      code: department.code ?? "",
    };

    setForm(formData);
    setInitialForm(formData);

    setFormOpen(true);
  };

  const handleAdd = () => {
    setSelectedDepartment(null);

    const empty = createEmptyDepartmentForm();

    setForm(empty);
    setInitialForm(empty);

    setFormOpen(true);
  };

  const handleDelete = (
    department: DepartmentWithRelations,
  ) => {
    setDrawerOpen(false);
    setDeletingDepartment(department);
    setDeleteOpen(true);
  };

  const handleSaveDepartment = async () => {
    try {
      if (selectedDepartment) {
        // Edit
        const { error } = await supabase
          .from("departments")
          .update({
            university_id: form.university_id,
            college_id:
              form.college_id === "university"
                ? null
                : form.college_id,
            name: form.name,
            short_name: form.short_name,
            code: form.code,
          })
          .eq("id", selectedDepartment.id);

        if (error) throw error;

        toast.success("Department updated successfully.");
      } else {
        // Create
        const { error } = await supabase
          .from("departments")
          .insert({
            university_id: form.university_id,
            college_id:
              form.college_id === "university"
                ? null
                : form.college_id,
            name: form.name,
            short_name: form.short_name,
            code: form.code,
          });

        if (error) throw error;

        toast.success("Department created successfully.");
      }

      setFormOpen(false);

      queryClient.invalidateQueries({
        queryKey: DEPARTMENTS_QUERY_KEY,
      });

    } catch (error: any) {

      toast.error(error.message);

    }
  };

  const confirmDelete = async () => {
    if (!deletingDepartment) return;

    try {
      const { error } = await supabase
        .from("departments")
        .update({
          deleted_at: new Date().toISOString(),
        })
        .eq("id", deletingDepartment.id);

      if (error) throw error;

      toast.success("Department deleted successfully.");

      setDeleteOpen(false);
      setDeletingDepartment(null);

      queryClient.invalidateQueries({
        queryKey: DEPARTMENTS_QUERY_KEY,
      });

    } catch (error: any) {
      toast.error(error.message);
    }
  };
  const handlePrint = useReactToPrint({
    contentRef: printRef,
    documentTitle: "Department Report",
  });

  const deleteDepartment = async (id: string) => {
    const { error } = await supabase
      .from("departments")
      .update({
        deleted_at: new Date().toISOString(),
        status: "inactive",
      })
      .eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("Department deleted successfully.");

    await queryClient.invalidateQueries({
      queryKey: DEPARTMENTS_QUERY_KEY,
    });
  };
  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-2xl font-bold">
            Departments
          </h2>

          <p className="text-muted-foreground">
            Manage all departments.
          </p>
        </div>

        <Button onClick={handleAdd}>
          Add Department
        </Button>

      </div>

      <DepartmentTable
        departments={filteredDepartments}

        universities={universities.data ?? []}
        colleges={colleges.data ?? []}

        search={search}
        selectedUniversity={selectedUniversity}
        selectedCollege={selectedCollege}

        onSearchChange={setSearch}
        onUniversityChange={handleUniversityChange}
        onCollegeChange={setSelectedCollege}

        onAdd={handleAdd}

        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onPrint={handlePrint}

      />

      <DepartmentDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        department={selectedDepartment}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <ConfirmDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Department"
        itemName={deletingDepartment?.name ?? ""}
        itemType="Department"
        onConfirm={async () => {
          if (!deletingDepartment) return;

          await deleteDepartment(deletingDepartment.id);

          setDeleteOpen(false);

          setDeletingDepartment(null);
        }}
      />

      <DepartmentForm
        open={formOpen}
        department={selectedDepartment}
        form={form}
        initialForm={initialForm}

        universities={universities.data ?? []}
        colleges={colleges.data ?? []}

        onOpenChange={setFormOpen}

        onFormChange={onFormChange}

        onSubmit={handleSaveDepartment}
      />


      <div className="hidden">

        <DepartmentReport
          ref={printRef}
          title="Department Report"
          university={
            selectedUniversity === "all"
              ? "All Universities"
              : (
                universities.data?.find(
                  u => u.id === selectedUniversity
                )?.name ?? ""
              )
          }
          college={
            selectedCollege === "all"
              ? "All Colleges"
              : selectedCollege === "university"
                ? "University Departments"
                : (
                  colleges.data?.find(
                    c => c.id === selectedCollege
                  )?.name ?? ""
                )
          }
          generatedAt={new Date().toLocaleString()}
          departments={filteredDepartments}
        />

      </div>

    </div>
  );
}