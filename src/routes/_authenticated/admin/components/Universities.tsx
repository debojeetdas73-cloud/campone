import { useState } from "react";
import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import UniversityForm from "./universities/UniversityForm";
import UniversityTable from "./universities/UniversityTable";
import UniversityDrawer from "./universities/UniversityDrawer";
import UniversitySearch from "./universities/UniversitySearch";
import DeleteUniversity from "./universities/DeleteUniversity";
import { toast } from "sonner";
import {
  createEmptyUniversityForm,
  type University,
  type UniversityFormData,
} from "./universities/types";

const UNIVERSITIES_QUERY_KEY = ["universities"] as const;

export default function Universities() {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingUniversity, setEditingUniversity] = useState<University | null>(null);
  const [selectedUniversity, setSelectedUniversity] =
    useState<University | null>(null);
  const [stats, setStats] = useState({
    departments: 0,
    colleges: 0,
    students: 0,
    resources: 0,
  });

  const [search, setSearch] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [deletingUniversity, setDeletingUniversity] =
    useState<University | null>(null);
  const openDeleteDialog = (university: University) => {

    setDeletingUniversity(university);

    setDeleteOpen(true);

  };
  const [form, setForm] = useState<UniversityFormData>(createEmptyUniversityForm);
  const queryClient = useQueryClient();

  const universities = useQuery({
    queryKey: UNIVERSITIES_QUERY_KEY,
    queryFn: async (): Promise<University[]> => {
      const { data, error } = await supabase
        .from("universities")
        .select("*")
        .is("deleted_at", null)
        .order("name");

      if (error) throw error;

      return data;
    },
  });

  const openCreateForm = () => {
    setEditingUniversity(null);
    setForm(createEmptyUniversityForm());
    setIsFormOpen(true);
  };

  const openEditForm = (university: University) => {
    setEditingUniversity(university);
    setForm({
      name: university.name,
      short_name: university.short_name ?? "",
      institution_type: university.institution_type ?? "state",
      state: university.state ?? "",
      city: university.city ?? "",
      website: university.website ?? "",
      description: university.description ?? "",
      logo_url: university.logo_url ?? "",
    });
    setIsFormOpen(true);
  };

  const handleFormOpenChange = (open: boolean) => {
    setIsFormOpen(open);
    if (!open) setEditingUniversity(null);
  };

  const saveUniversity = async () => {
    if (!form.name.trim()) {
      toast.error("University name is required");
      return;
    }

    const slug = form.name.toLowerCase().replace(/\s+/g, "-");
    const universityValues = {
      name: form.name,
      short_name: form.short_name,
      institution_type: form.institution_type,
      state: form.state,
      city: form.city,
      website: form.website,
      description: form.description,
      logo_url: form.logo_url,
    };

    const { error } = editingUniversity
      ? await supabase.from("universities").update(universityValues).eq("id", editingUniversity.id)
      : await supabase.from("universities").insert({
          ...universityValues,
          slug,
          status: "active",
          is_verified: true,
        });

    if (error) {
      console.error(error);
      toast.error(error.message);
      return;
    }

    toast.success(
      editingUniversity
        ? "University updated successfully."
        : "University added successfully."
    );
    handleFormOpenChange(false);
    setForm(createEmptyUniversityForm());
    await queryClient.invalidateQueries({ queryKey: UNIVERSITIES_QUERY_KEY });
  };

  const deleteUniversity = async (id: string) => {
    const { error } = await supabase
      .from("universities")
      .update({ deleted_at: new Date().toISOString(), status: "inactive" })
      .eq("id", id);

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success("University deleted successfully.");
    await queryClient.invalidateQueries({ queryKey: UNIVERSITIES_QUERY_KEY });
  };

  

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold">Universities</h2>
          <p className="text-muted-foreground">Manage universities registered in CampOne</p>
        </div>

        <UniversityForm
          open={isFormOpen}
          university={editingUniversity}
          form={form}
          onOpenChange={handleFormOpenChange}
          onFormChange={setForm}
          onCreate={openCreateForm}
          onSubmit={saveUniversity}
        />
      </div>
      <>
        <div className="flex justify-between items-center">

          <UniversitySearch
            value={search}
            onChange={setSearch}
          />

        </div>

        <UniversityTable
          universities={universities.data ?? []}
          isLoading={universities.isLoading}
          search={search}
          onView={(university) => {
            setSelectedUniversity(university);
          }}
          onEdit={openEditForm}
          onDelete={(id) => {

            const university = universities.data?.find(
              (u) => u.id === id
            );

            if (university) {

              openDeleteDialog(university);

            }

          }}
        />

        <UniversityDrawer
          open={selectedUniversity !== null}
          university={selectedUniversity}
          onOpenChange={(open) => {
            if (!open) {
              setSelectedUniversity(null);
            }
          }}
          onEdit={(university) => {
            setSelectedUniversity(null);
            openEditForm(university);
          }}
          onDelete={(id) => {

            const university = universities.data?.find(
              (u) => u.id === id
            );

            if (university) {

              setSelectedUniversity(null);

              openDeleteDialog(university);

            }

          }}
          
        />
        <DeleteUniversity
          open={deleteOpen}
          onOpenChange={setDeleteOpen}
          universityName={deletingUniversity?.name ?? ""}
          onConfirm={async () => {

            if (!deletingUniversity) return;

            await deleteUniversity(deletingUniversity.id);

            setDeleteOpen(false);

            setDeletingUniversity(null);

          }}
        />

      </>
    </div>
  );
}
