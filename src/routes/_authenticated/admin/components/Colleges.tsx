import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import CollegeDrawer from "./colleges/CollegeDrawer";
import { hasFormChanged } from "@/lib/form-utils";
import ConfirmDeleteDialog from "@/components/admin/dialogs/ConfirmDeleteDialog";
import { useAdminNavigationStore } from "@/store/adminNavigationStore";

import CollegeForm from "./colleges/CollegeForm";
import CollegeTable from "./colleges/CollegeTable";

import {
  College,
  CollegeFormData,
  createEmptyCollegeForm,
} from "./colleges/types";

import { toast } from "sonner";
import { useProfile } from "@/hooks/use-profile";

const COLLEGES_QUERY_KEY = ["colleges"] as const;



export default function Colleges() {

  const queryClient = useQueryClient();
  const { data: profileData } = useProfile();
  const scopedCollegeId = profileData?.roles.includes("college_admin")
    ? profileData.profile?.college_id
    : null;
  const {
    setDepartmentFilters,
    setMainTab,
    setMetadataTab,
  } = useAdminNavigationStore();

  const [search, setSearch] = useState("");

  const [drawerOpen, setDrawerOpen] = useState(false);

  const [isFormOpen, setIsFormOpen] = useState(false);

  const [initialForm, setInitialForm] =
    useState<CollegeFormData>(createEmptyCollegeForm());

  const [editingCollege, setEditingCollege] =
    useState<College | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const [selectedCollege, setSelectedCollege] =
    useState<College | null>(null);


  const [deleteOpen, setDeleteOpen] =
    useState(false);

  const [deletingCollege, setDeletingCollege] =
    useState<College | null>(null);

  const [form, setForm] =
    useState<CollegeFormData>(
      createEmptyCollegeForm
    );



  const colleges = useQuery({

    queryKey: [...COLLEGES_QUERY_KEY, scopedCollegeId],

    queryFn: async (): Promise<College[]> => {

      let query = supabase
        .from("colleges")

        .select(`
                  *,
             university:universities (
                id,
                 name,
                 short_name
             )
             `)

        .is("deleted_at", null);

      if (scopedCollegeId) {
        query = query.eq("id", scopedCollegeId);
      }

      const { data, error } = await query.order("name");

      if (error) throw error;

      return data;

    },

  });


  const universities = useQuery({

    queryKey: ["universities-dropdown"],

    queryFn: async () => {

      const { data, error } = await supabase

        .from("universities")

        .select("id, name")

        .is("deleted_at", null)

        .order("name");

      if (error) throw error;

      return data;

    },

  });

  const openCreateForm = () => {

    setEditingCollege(null);

    setForm(createEmptyCollegeForm());

    setIsFormOpen(true);

  };

  const openEditForm = (college: College) => {


    setEditingCollege(college);

    const formData: CollegeFormData = {
      university_id: college.university_id ?? "",

      name: college.name ?? "",
      short_name: college.short_name ?? "",
      code: college.code ?? "",

      is_independent: college.is_independent,
      college_type: college.college_type ?? "",

      ownership: college.ownership ?? "",
      academic_status: college.academic_status ?? "",

      state: college.state ?? "",
      city: college.city ?? "",
      address: college.address ?? "",
      pincode: college.pincode ?? "",

      website: college.website ?? "",
      email: college.email ?? "",
      phone: college.phone ?? "",

      description: college.description ?? "",

      established_year: college.established_year,

      logo_url: college.logo_url ?? "",
      cover_url: college.cover_url ?? "",

      naac_grade: "",
      nirf_rank: null,
      ugc_approved: false,
      aicte_approved: false,
    };

    setForm(formData);
    setInitialForm(formData);

    setEditingCollege(college);

    setIsFormOpen(true);
  };

  const handleView = (college: College) => {
    setSelectedCollege(college);
    setDrawerOpen(true);
  };

  const handleEdit = (college: College) => {
    setDrawerOpen(false);

    openEditForm(college);
  };

  const handleDelete = (college: College) => {
    setDrawerOpen(false);

    setDeletingCollege(college);
    setDeleteOpen(true);
  };

  const handleFormOpenChange = (open: boolean) => {

    setIsFormOpen(open);

    if (!open) {

      setEditingCollege(null);
      setInitialForm(createEmptyCollegeForm());

    }

  };



  const saveCollege = async () => {

    if (isSaving) return;

    if (
      editingCollege &&
      !hasFormChanged(form, initialForm)
    ) {
      toast.info("No changes detected.");
      return;
    }

    if (
      !form.is_independent &&
      !form.university_id
    ) {
      toast.error("Please select a university.");
      return;
    }


    if (!form.name.trim()) {
      toast.error("College name is required.");
      return;
    }


    setIsSaving(true);

    const { data: existingCollege } = await supabase
      .from("colleges")
      .select("id")
      .eq("name", form.name.trim())
      .is("deleted_at", null)
      .maybeSingle();

    if (
      existingCollege &&
      existingCollege.id !== editingCollege?.id
    ) {
      toast.error("A college with this name already exists.");
      return;
    }

    if (form.code.trim()) {

      const { data: existingCode } = await supabase
        .from("colleges")
        .select("id")
        .eq("code", form.code.trim())
        .is("deleted_at", null)
        .maybeSingle();

      if (
        existingCode &&
        existingCode.id !== editingCollege?.id
      ) {
        toast.error("College code already exists.");
        return;
      }

    }
    const slug = form.name
      .trim()
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");

    const collegeValues = {

      university_id: form.is_independent
        ? null
        : form.university_id,

      name: form.name,
      short_name: form.short_name,
      code: form.code,

      is_independent: form.is_independent,
      college_type: form.college_type,

      ownership: form.ownership,
      academic_status: form.academic_status,

      state: form.state,
      city: form.city,
      address: form.address,
      pincode: form.pincode,

      website: form.website,
      email: form.email,
      phone: form.phone,

      description: form.description,

      established_year: form.established_year,

      logo_url: form.logo_url,

    };

    try {

      const { error } = editingCollege
        ? await supabase
          .from("colleges")
          .update(collegeValues)
          .eq("id", editingCollege.id)
        : await supabase
          .from("colleges")
          .insert({
            ...collegeValues,
            slug,
            status: "active",
            is_verified: true,
          });

      if (error) throw error;

      toast.success(
        editingCollege
          ? `${form.name} updated successfully.`
          : `${form.name} added successfully.`
      );



    } catch (error: any) {

      toast.error(error.message);

    } finally {

      setIsSaving(false);

    }

    handleFormOpenChange(false);

    setForm(createEmptyCollegeForm());

    await queryClient.invalidateQueries({

      queryKey: COLLEGES_QUERY_KEY,

    });

  };

  const deleteCollege = async (id: string) => {
    const { error } = await supabase
      .from("colleges")
      .update({
        deleted_at: new Date().toISOString(),
        status: "inactive",
      })
      .eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("College deleted successfully.");

    await queryClient.invalidateQueries({
      queryKey: COLLEGES_QUERY_KEY,
    });
  };
  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-3xl font-bold">
            Colleges
          </h2>

          <p className="text-muted-foreground">
            Manage colleges registered in CampOne
          </p>
        </div>

        <CollegeForm
          open={isFormOpen}
          college={editingCollege}
          form={form}
          initialForm={initialForm}
          universities={universities.data ?? []}
          onOpenChange={handleFormOpenChange}
          onFormChange={setForm}
          onCreate={openCreateForm}
          onSubmit={saveCollege}
        />



      </div>

      <CollegeTable
        colleges={colleges.data ?? []}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <CollegeDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        college={selectedCollege}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onOpenDepartments={(universityId, collegeId) => {

          setDepartmentFilters(
            universityId,
            collegeId
          );

          setDrawerOpen(false);

          setMainTab("metadata");

          setMetadataTab("departments");

        }}
      />

      <ConfirmDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete College?"
        itemName={deletingCollege?.name ?? ""}
        itemType="College"
        onConfirm={async () => {
          if (!deletingCollege) return;

          await deleteCollege(deletingCollege.id);

          setDeleteOpen(false);

          setDeletingCollege(null);
        }}
      />


    </div>
  );
}