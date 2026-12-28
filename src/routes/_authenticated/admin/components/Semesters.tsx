import { useMemo, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

import { supabase } from "@/integrations/supabase/client";
import { useProfile } from "@/hooks/use-profile";

import SemesterTable from "./semesters/SemesterTable";
import SemesterForm from "./semesters/SemesterForm";
import SemesterReport from "./semesters/SemesterReport";

import {
  SemesterWithRelations,
  SemesterFormData,
  createEmptySemesterForm,
  UniversityOption,
  CollegeOption,
  DepartmentOption,
} from "./semesters/types";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";



export default function Semesters() {

  const { data: profileData } = useProfile();
  const isCollegeAdmin = profileData?.roles.includes("college_admin") ?? false;
  const assignedCollegeId = isCollegeAdmin
    ? profileData?.profile?.college_id ?? null
    : null;


  const queryClient = useQueryClient();

  const [deleteDialogOpen, setDeleteDialogOpen] =
    useState(false);

  const [semesterToDelete, setSemesterToDelete] =
    useState<SemesterWithRelations | null>(null);

  const [search, setSearch] = useState("");

  const [selectedUniversity, setSelectedUniversity] =
    useState("all");

  const [selectedCollege, setSelectedCollege] =
    useState("all");

  const [formOpen, setFormOpen] =
    useState(false);

  const [editingSemester, setEditingSemester] =
    useState<SemesterWithRelations | null>(null);

  const [form, setForm] =
    useState<SemesterFormData>(
      createEmptySemesterForm()
    );

  const [initialForm, setInitialForm] =
    useState<SemesterFormData>(
      createEmptySemesterForm()
    );

  const [printOpen, setPrintOpen] =
    useState(false);

  const {
    data: universities = [],
  } = useQuery({

    queryKey: ["universities"],

    queryFn: async () => {

      const { data, error } =
        await supabase
          .from("universities")
          .select("id,name")
          .is("deleted_at", null)
          .order("name");

      if (error)
        throw error;

      return (data ?? []).filter((university) =>
        assignedCollegeId ? university.id === profileData?.profile?.university_id : true,
      ) as UniversityOption[];

    },

  });

  const {
    data: colleges = [],
  } = useQuery({

    queryKey: ["colleges"],

    queryFn: async () => {

      const { data, error } =
        await supabase
          .from("colleges")
          .select("id,name,university_id")
          .is("deleted_at", null)
          .order("name");

      if (error)
        throw error;

      return (data ?? []).filter((college) =>
        assignedCollegeId ? college.id === assignedCollegeId : true,
      ) as CollegeOption[];

    },

  });

  const {
    data: departments = [],
  } = useQuery({

    queryKey: [
      "departments",
      selectedUniversity,
      selectedCollege,
    ],

    queryFn: async () => {

      let query = supabase
        .from("departments")
        .select(`
                id,
                name,
                university_id,
                college_id
            `)
        .is("deleted_at", null);

      if (
        selectedUniversity !== "all"
      ) {

        query = query.eq(
          "university_id",
          selectedUniversity
        );

      }

      if (
        selectedCollege === "university"
      ) {

        query = query.is(
          "college_id",
          null
        );

      } else if (
        selectedCollege !== "all"
      ) {

        query = query.eq(
          "college_id",
          selectedCollege
        );

      }

      const {
        data,
        error,
      } = await query.order("name");

      if (error)
        throw error;

      return (data ?? []).filter((department) =>
        assignedCollegeId ? department.college_id === assignedCollegeId : true,
      ) as DepartmentOption[];

    },

  });

  const {
    data: semesters = [],
  } = useQuery({

    queryKey: ["semesters"],

    queryFn: async () => {

      const { data, error } =
        await supabase
          .from("semesters")
          .select("*")
          .is("deleted_at", null)
          .order("number");

      if (error) throw error;

      return data as SemesterWithRelations[];

    },

  });
  const handleAdd = () => {

    setEditingSemester(null);

    const emptyForm = createEmptySemesterForm();

    setForm(emptyForm);

    setInitialForm(emptyForm);

    setFormOpen(true);

  };

  const handleEdit = (
    semester: SemesterWithRelations
  ) => {

    const department = departments.find(
      (item) =>
        item.id === semester.department_id
    );

    if (!department) {
      console.error(
        "Department not found for semester:",
        semester
      );
      return;
    }

    const formData: SemesterFormData = {

      university_id:
        department.university_id,

      college_id:
        department.college_id ?? "university",

      department_id:
        semester.department_id,

      number:
        semester.number.toString(),

    };

    setEditingSemester(semester);

    setForm(formData);

    setInitialForm(formData);

    setFormOpen(true);

  };

  const handleDeleteClick = (
    semester: SemesterWithRelations
  ) => {
    setSemesterToDelete(semester);
    setDeleteDialogOpen(true);
  };
  const handleConfirmDelete = async () => {
    if (!semesterToDelete) {
      return;
    }

    try {
      const { error } = await supabase
        .from("semesters")
        .update({
          deleted_at: new Date().toISOString(),
        })
        .eq("id", semesterToDelete.id);

      if (error) {
        throw error;
      }

      toast.success("Semester deleted successfully", {
        description: `Semester ${semesterToDelete.number} has been deleted.`,
      });

      await queryClient.invalidateQueries({
        queryKey: ["semesters"],
      });

      setDeleteDialogOpen(false);
      setSemesterToDelete(null);

    } catch (error) {
      console.error(
        "Delete semester error:",
        error
      );

      toast.error("Failed to delete semester", {
        description:
          error instanceof Error
            ? error.message
            : "Something went wrong.",
      });
    }
  };

  const handlePrint = () => {

    setPrintOpen(true);

  };
  const handleSubmit = async () => {
    try {
      const payload = {
        department_id: form.department_id,
        number: Number(form.number),
      };

      // UPDATE
      if (editingSemester) {
        const { error } = await supabase
          .from("semesters")
          .update(payload)
          .eq("id", editingSemester.id);

        if (error) {
          throw error;
        }

        toast.success("Semester updated successfully", {
          description: `Semester ${form.number} has been updated.`,
        });
      }

      // CREATE
      else {
        const { error } = await supabase
          .from("semesters")
          .insert(payload);

        if (error) {
          throw error;
        }

        toast.success("Semester saved successfully", {
          description: `Semester ${form.number} has been added.`,
        });
      }

      // Refresh table
      await queryClient.invalidateQueries({
        queryKey: ["semesters"],
      });

      // Close form
      setFormOpen(false);

      setEditingSemester(null);

      const empty =
        createEmptySemesterForm();

      setForm(empty);
      setInitialForm(empty);

    } catch (error) {

      console.error(
        "Semester save error:",
        error
      );

      toast.error(
        editingSemester
          ? "Failed to update semester"
          : "Failed to save semester",
        {
          description:
            error instanceof Error
              ? error.message
              : "Something went wrong.",
        }
      );
    }
  };

  return (

    <>

      <SemesterTable

        departments={departments}

        semesters={semesters}

        universities={universities}

        colleges={colleges}

        search={search}

        selectedUniversity={selectedUniversity}

        selectedCollege={selectedCollege}

        onSearchChange={setSearch}

        onUniversityChange={setSelectedUniversity}

        onCollegeChange={setSelectedCollege}

        onAdd={handleAdd}

        onEdit={handleEdit}

        onDelete={handleDeleteClick}

        onPrint={handlePrint}

      />

      <SemesterForm

        open={formOpen}

        semester={editingSemester}

        form={form}

        initialForm={initialForm}

        universities={universities}

        colleges={colleges}

        departments={departments}

        onOpenChange={setFormOpen}

        onFormChange={(field, value) =>

          setForm((prev) => ({

            ...prev,

            [field]: value,

          }))

        }

        onSubmit={handleSubmit}

      />

      <SemesterReport

        open={printOpen}

        onOpenChange={setPrintOpen}

        semesters={semesters}

        departments={departments}

        universities={universities}

        colleges={colleges}

      />

      <Dialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
      >
        <DialogContent className="sm:max-w-md">

          <DialogHeader>

            <DialogTitle>
              Delete Semester
            </DialogTitle>

          </DialogHeader>

          <div className="space-y-4">

            <p className="text-sm text-muted-foreground">

              Are you sure you want to delete{" "}

              <span className="font-semibold text-foreground">
                Semester{" "}
                {semesterToDelete?.number}
              </span>

              ?

            </p>

            <p className="text-sm text-muted-foreground">

              This will perform a{" "}

              <span className="font-semibold">
                soft delete
              </span>

              {" "}for this semester and it can be
              restored later.

            </p>

          </div>

          <DialogFooter>

            <Button
              variant="outline"
              onClick={() => {
                setDeleteDialogOpen(false);
                setSemesterToDelete(null);
              }}
            >
              Cancel
            </Button>

            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
            >
              Delete
            </Button>

          </DialogFooter>

        </DialogContent>
      </Dialog>

    </>

  );
}