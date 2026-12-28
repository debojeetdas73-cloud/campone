import { useEffect, useMemo, useState } from "react";
import { useProfile } from "@/hooks/use-profile";
import { supabase } from "@/integrations/supabase/client";
import {
  Plus,
  Pencil,
  Trash2,
  ExternalLink,
  Search,
  X,
  Library,
  Globe,
  ClipboardPenLine,
  ClipboardCheck,
  Trophy,
  GraduationCap,
  UserRound,
  UsersRound,
  Megaphone,
  BadgeIndianRupee,
  FilePenLine,
  CreditCard,
  BookOpen,
  CalendarClock,
  BookMarked,
  Briefcase,
  Handshake,
  Phone,
  Link as LinkIcon,
} from "lucide-react";

type InstitutionType = "university" | "college";

interface University {
  id: string;
  name: string;
}

interface College {
  id: string;
  name: string;
  university_id: string | null;
}

interface InstitutionLink {
  id: string;
  university_id: string | null;
  college_id: string | null;
  title: string | null;
  url: string | null;
  category: string | null;
  description: string | null;
  icon: string | null;
  added_by: string | null;
  created_at: string;
  updated_at: string;
}

interface CategoryOption {
  value: string;
  label: string;
  icon: string;
}

const CATEGORY_OPTIONS: CategoryOption[] = [
  {
    value: "Resources",
    label: "Resources",
    icon: "Library",
  },
  {
    value: "Website",
    label: "Website",
    icon: "Globe",
  },
  {
    value: "Admissions",
    label: "Admissions",
    icon: "ClipboardPenLine",
  },
  {
    value: "Examinations",
    label: "Examinations",
    icon: "ClipboardCheck",
  },
  {
    value: "Results",
    label: "Results",
    icon: "Trophy",
  },
  {
    value: "Academic",
    label: "Academic",
    icon: "GraduationCap",
  },
  {
    value: "Student Portal",
    label: "Student Portal",
    icon: "UserRound",
  },
  {
    value: "Faculty Portal",
    label: "Faculty Portal",
    icon: "UsersRound",
  },
  {
    value: "Notice / Announcements",
    label: "Notice / Announcements",
    icon: "Megaphone",
  },
  {
    value: "Scholarship",
    label: "Scholarship",
    icon: "BadgeIndianRupee",
  },
  {
    value: "Registration",
    label: "Registration",
    icon: "FilePenLine",
  },
  {
    value: "Fees",
    label: "Fees",
    icon: "CreditCard",
  },
  {
    value: "Library",
    label: "Library",
    icon: "BookOpen",
  },
  {
    value: "Time Table",
    label: "Time Table",
    icon: "CalendarClock",
  },
  {
    value: "Syllabus",
    label: "Syllabus",
    icon: "BookMarked",
  },
  {
    value: "Placement",
    label: "Placement",
    icon: "Briefcase",
  },
  {
    value: "Alumni",
    label: "Alumni",
    icon: "Handshake",
  },
  {
    value: "Contact",
    label: "Contact",
    icon: "Phone",
  },
  {
    value: "Other",
    label: "Other",
    icon: "Link",
  },
];

const emptyForm = {
  type: "university" as InstitutionType,
  university_id: "",
  college_id: "",
  title: "",
  url: "",
  category: "",
  description: "",
  icon: "Link",
};

function getCategoryOption(category: string) {
  return CATEGORY_OPTIONS.find(
    (item) => item.value === category
  );
}

function getCategoryIconName(category: string | null) {
  if (!category) {
    return "Link";
  }

  return (
    getCategoryOption(category)?.icon ||
    "Link"
  );
}

function CategoryIcon({
  category,
  size = 17,
}: {
  category: string | null;
  size?: number;
}) {
  const iconName = getCategoryIconName(category);

  switch (iconName) {
    case "Library":
      return <Library size={size} />;

    case "Globe":
      return <Globe size={size} />;

    case "ClipboardPenLine":
      return <ClipboardPenLine size={size} />;

    case "ClipboardCheck":
      return <ClipboardCheck size={size} />;

    case "Trophy":
      return <Trophy size={size} />;

    case "GraduationCap":
      return <GraduationCap size={size} />;

    case "UserRound":
      return <UserRound size={size} />;

    case "UsersRound":
      return <UsersRound size={size} />;

    case "Megaphone":
      return <Megaphone size={size} />;

    case "BadgeIndianRupee":
      return <BadgeIndianRupee size={size} />;

    case "FilePenLine":
      return <FilePenLine size={size} />;

    case "CreditCard":
      return <CreditCard size={size} />;

    case "BookOpen":
      return <BookOpen size={size} />;

    case "CalendarClock":
      return <CalendarClock size={size} />;

    case "BookMarked":
      return <BookMarked size={size} />;

    case "Briefcase":
      return <Briefcase size={size} />;

    case "Handshake":
      return <Handshake size={size} />;

    case "Phone":
      return <Phone size={size} />;

    default:
      return <LinkIcon size={size} />;
  }
}

export default function InstitutionLinks() {
  const { data: profileData } = useProfile();
  const isCollegeAdmin = profileData?.roles.includes("college_admin") ?? false;
  const assignedUniversityId = isCollegeAdmin
    ? profileData?.profile?.university_id ?? null
    : null;
  const assignedCollegeId = isCollegeAdmin
    ? profileData?.profile?.college_id ?? null
    : null;
  const [universities, setUniversities] = useState<
    University[]
  >([]);

  const [colleges, setColleges] = useState<
    College[]
  >([]);

  const [links, setLinks] = useState<
    InstitutionLink[]
  >([]);

  const [form, setForm] = useState(emptyForm);

  const [editingId, setEditingId] =
    useState<string | null>(null);

  const [showForm, setShowForm] =
    useState(false);

  const [search, setSearch] =
    useState("");

  const [filterType, setFilterType] =
    useState<"all" | InstitutionType>("all");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  /* =========================================================
     LOAD DATA
  ========================================================= */

  const loadData = async () => {
    setLoading(true);
    setError("");

    try {
      const [
        universitiesResult,
        collegesResult,
        linksResult,
      ] = await Promise.all([
        supabase
          .from("universities")
          .select("id, name")
          .order("name"),

        supabase
          .from("colleges")
          .select(
            "id, name, university_id"
          )
          .order("name"),

        supabase
          .from("university_links")
          .select("*")
          .order("created_at", {
            ascending: false,
          }),
      ]);

      if (universitiesResult.error) {
        throw universitiesResult.error;
      }

      if (collegesResult.error) {
        throw collegesResult.error;
      }

      if (linksResult.error) {
        throw linksResult.error;
      }

      const scopedUniversities = assignedUniversityId
        ? (universitiesResult.data ?? []).filter(
          (university) => university.id === assignedUniversityId,
        )
        : universitiesResult.data ?? [];
      const scopedColleges = assignedCollegeId
        ? (collegesResult.data ?? []).filter(
          (college) => college.id === assignedCollegeId,
        )
        : collegesResult.data ?? [];
      const scopedLinks = isCollegeAdmin
        ? (linksResult.data ?? []).filter(
          (link) => link.college_id === assignedCollegeId,
        )
        : linksResult.data ?? [];

      setUniversities(scopedUniversities);

      setColleges(
        scopedColleges
      );

      setLinks(
        scopedLinks
      );
      if (isCollegeAdmin && assignedUniversityId && assignedCollegeId) {
        setForm((current) => ({
          ...current,
          type: "college",
          university_id: assignedUniversityId,
          college_id: assignedCollegeId,
        }));
      }
    } catch (err: any) {
      console.error(err);

      setError(
        err?.message ||
        "Failed to load institution links."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [isCollegeAdmin, assignedUniversityId, assignedCollegeId]);

  /* =========================================================
     FILTER COLLEGES BY UNIVERSITY
  ========================================================= */

  const filteredColleges = useMemo(() => {
    if (!form.university_id) {
      return [];
    }

    return colleges.filter(
      (college) =>
        college.university_id ===
        form.university_id
    );
  }, [
    colleges,
    form.university_id,
  ]);

  /* =========================================================
     NAME HELPERS
  ========================================================= */

  const getUniversityName = (
    id: string | null
  ) => {
    if (!id) {
      return "—";
    }

    return (
      universities.find(
        (university) =>
          university.id === id
      )?.name || "Unknown"
    );
  };

  const getCollegeName = (
    id: string | null
  ) => {
    if (!id) {
      return "—";
    }

    return (
      colleges.find(
        (college) =>
          college.id === id
      )?.name || "Unknown"
    );
  };

  /* =========================================================
     FORM HANDLERS
  ========================================================= */

  const openAddForm = () => {
    setEditingId(null);
    setForm(
      isCollegeAdmin
        ? {
          ...emptyForm,
          type: "college",
          university_id: assignedUniversityId ?? "",
          college_id: assignedCollegeId ?? "",
        }
        : emptyForm,
    );
    setMessage("");
    setError("");
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
    setMessage("");
    setError("");
  };

  const handleTypeChange = (
    type: InstitutionType
  ) => {
    setForm((prev) => ({
      ...prev,
      type,
      college_id: "",
    }));

    setError("");
  };

  const handleUniversityChange = (
    universityId: string
  ) => {
    setForm((prev) => ({
      ...prev,
      university_id: universityId,
      college_id: "",
    }));

    setError("");
  };

  const handleCategoryChange = (
    category: string
  ) => {
    const selected =
      CATEGORY_OPTIONS.find(
        (item) =>
          item.value === category
      );

    setForm((prev) => ({
      ...prev,
      category,
      icon:
        selected?.icon || "Link",
    }));

    setError("");
  };

  /* =========================================================
     EDIT
  ========================================================= */

  const handleEdit = (
    link: InstitutionLink
  ) => {
    const type: InstitutionType =
      link.college_id
        ? "college"
        : "university";

    setEditingId(link.id);

    const category =
      link.category || "";

    setForm({
      type,

      university_id:
        link.university_id || "",

      college_id:
        link.college_id || "",

      title:
        link.title || "",

      url:
        link.url || "",

      category,

      description:
        link.description || "",

      icon:
        getCategoryIconName(category),
    });

    setMessage("");
    setError("");
    setShowForm(true);
  };

  /* =========================================================
     SAVE
  ========================================================= */

  const handleSave = async () => {
    setMessage("");
    setError("");

    if (
      isCollegeAdmin &&
      (!assignedUniversityId || !assignedCollegeId)
    ) {
      setError("Your college or university assignment is missing.");
      return;
    }

    if (!form.university_id) {
      setError(
        "Please select a university."
      );
      return;
    }

    if (
      form.type === "college" &&
      !form.college_id
    ) {
      setError(
        "Please select a college."
      );
      return;
    }

    if (!form.title.trim()) {
      setError(
        "Please enter a title."
      );
      return;
    }

    if (!form.url.trim()) {
      setError(
        "Please enter the website URL."
      );
      return;
    }

    if (!form.category) {
      setError(
        "Please select a category."
      );
      return;
    }

    try {
      new URL(form.url.trim());
    } catch {
      setError(
        "Please enter a valid URL, for example https://example.com"
      );
      return;
    }

    /* =====================================================
       VERIFY COLLEGE BELONGS TO UNIVERSITY
    ===================================================== */

    if (
      form.type === "college"
    ) {
      const selectedCollege =
        colleges.find(
          (college) =>
            college.id ===
            form.college_id
        );

      if (!selectedCollege) {
        setError(
          "Selected college was not found."
        );
        return;
      }

      if (
        selectedCollege.university_id !==
        form.university_id
      ) {
        setError(
          "This college does not belong to the selected university."
        );
        return;
      }
    }

    setSaving(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const selectedCategory =
        CATEGORY_OPTIONS.find(
          (item) =>
            item.value ===
            form.category
        );

      const universityId = isCollegeAdmin
        ? assignedUniversityId
        : form.university_id;
      const collegeId = isCollegeAdmin
        ? assignedCollegeId
        : form.type === "college"
          ? form.college_id
          : null;

      /* =====================================================
         DATABASE STRUCTURE

         UNIVERSITY:
         university_id = selected university
         college_id    = NULL

         COLLEGE:
         university_id = selected university
         college_id    = selected college
      ===================================================== */

      const payload = {
        university_id: universityId ?? "",

        college_id: collegeId,

        title:
          form.title.trim(),

        url:
          form.url.trim(),

        category:
          form.category,

        description:
          form.description.trim() ||
          null,

        icon:
          selectedCategory?.icon ||
          "Link",

        updated_at:
          new Date().toISOString(),
      };

      /* =====================================================
         UPDATE
      ===================================================== */

      if (editingId) {
        const {
          error: updateError,
        } = await supabase
          .from("university_links")
          .update(payload)
          .eq(
            "id",
            editingId
          );

        if (updateError) {
          throw updateError;
        }

        setMessage(
          "Institution link updated successfully."
        );
      }

      /* =====================================================
         INSERT
      ===================================================== */

      else {
        const {
          error: insertError,
        } = await supabase
          .from("university_links")
          .insert({
            ...payload,
            added_by:
              user?.id ?? null,
          });

        if (insertError) {
          throw insertError;
        }

        setMessage(
          "Institution link added successfully."
        );
      }

      await loadData();

      setForm(emptyForm);
      setEditingId(null);

      setTimeout(() => {
        setShowForm(false);
        setMessage("");
      }, 800);
    } catch (err: any) {
      console.error(err);

      setError(
        err?.message ||
        "Failed to save institution link."
      );
    } finally {
      setSaving(false);
    }
  };

  /* =========================================================
     DELETE
  ========================================================= */

  const handleDelete = async (
    id: string
  ) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this institution link?"
      );

    if (!confirmed) {
      return;
    }

    setError("");
    setMessage("");

    try {
      const {
        error: deleteError,
      } = await supabase
        .from("university_links")
        .delete()
        .eq("id", id);

      if (deleteError) {
        throw deleteError;
      }

      setLinks((prev) =>
        prev.filter(
          (link) =>
            link.id !== id
        )
      );

      setMessage(
        "Institution link deleted successfully."
      );

      setTimeout(() => {
        setMessage("");
      }, 2000);
    } catch (err: any) {
      console.error(err);

      setError(
        err?.message ||
        "Failed to delete institution link."
      );
    }
  };

  /* =========================================================
     SEARCH + FILTER
  ========================================================= */

  const visibleLinks = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    return links.filter(
      (link) => {
        const isCollege =
          !!link.college_id;

        if (
          filterType ===
          "university" &&
          isCollege
        ) {
          return false;
        }

        if (
          filterType ===
          "college" &&
          !isCollege
        ) {
          return false;
        }

        if (!query) {
          return true;
        }

        const universityName =
          getUniversityName(
            link.university_id
          );

        const collegeName =
          getCollegeName(
            link.college_id
          );

        return (
          link.title
            ?.toLowerCase()
            .includes(query) ||

          link.url
            ?.toLowerCase()
            .includes(query) ||

          link.category
            ?.toLowerCase()
            .includes(query) ||

          link.description
            ?.toLowerCase()
            .includes(query) ||

          universityName
            .toLowerCase()
            .includes(query) ||

          collegeName
            .toLowerCase()
            .includes(query)
        );
      }
    );
  }, [
    links,
    search,
    filterType,
    universities,
    colleges,
  ]);

  /* =========================================================
     UI
  ========================================================= */

  return (
    <div className="space-y-6">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Institution Links
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Manage official university and
            college links shown to users.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Link
        </button>
      </div>

      {/* =====================================================
          MESSAGE
      ===================================================== */}

      {message && (
        <div className="rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* =====================================================
          FORM
      ===================================================== */}

      {showForm && (
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {editingId
                  ? "Edit Institution Link"
                  : "Add Institution Link"}
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Add an official link for a
                university or college.
              </p>
            </div>

            <button
              type="button"
              onClick={closeForm}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={20} />
            </button>
          </div>

          {/* =================================================
              INFO BOX
          ================================================= */}

          <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-4">

            <div className="flex items-start gap-3">

              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                <LinkIcon size={18} />
              </div>

              <div>
                <h4 className="font-semibold text-blue-900">
                  Institution Link Rules
                </h4>

                <div className="mt-2 space-y-1 text-sm text-blue-800">

                  <p>
                    <strong>
                      University:
                    </strong>{" "}
                    The link is available to
                    university users.
                  </p>

                  <p>
                    <strong>
                      College:
                    </strong>{" "}
                    The link is available only
                    to the selected college.
                  </p>

                  <p>
                    <strong>
                      Category:
                    </strong>{" "}
                    Selecting a category
                    automatically assigns its
                    icon.
                  </p>

                  <p>
                    <strong>
                      Important:
                    </strong>{" "}
                    A college can only be selected
                    from the selected university.
                  </p>

                </div>
              </div>

            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">

            {/* =================================================
                TYPE
            ================================================= */}

            {!isCollegeAdmin && <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Institution Type
              </label>

              <select
                value={form.type}
                onChange={(e) =>
                  handleTypeChange(
                    e.target.value as InstitutionType
                  )
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              >
                <option value="university">
                  University
                </option>

                <option value="college">
                  College
                </option>
              </select>

              <p className="mt-1.5 text-xs text-gray-500">
                Choose whether this link belongs
                to the university or a specific
                college.
              </p>
            </div>}

            {/* =================================================
                UNIVERSITY
            ================================================= */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                University
              </label>

              {isCollegeAdmin ? (
                <div className="rounded-lg border border-gray-200 bg-gray-50 px-3 py-2.5 text-sm text-gray-700">
                  {universities.find(
                    (university) => university.id === assignedUniversityId
                  )?.name ?? "Assigned university"}
                </div>
              ) : (
                <select
                  value={form.university_id}
                  onChange={(e) => handleUniversityChange(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Choose university</option>
                  {universities.map((university) => (
                    <option key={university.id} value={university.id}>
                      {university.name}
                    </option>
                  ))}
                </select>
              )}

              <p className="mt-1.5 text-xs text-gray-500">
                Select the university this link
                belongs to.
              </p>
            </div>

            {/* =================================================
                COLLEGE
            ================================================= */}

            {form.type ===
              "college" && (
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    College
                  </label>

                  <select
                    value={
                      form.college_id
                    }
                    onChange={(e) =>
                      setForm(
                        (prev) => ({
                          ...prev,
                          college_id:
                            e.target.value,
                        })
                      )
                    }
                    disabled={
                      !form.university_id
                    }
                    className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none disabled:cursor-not-allowed disabled:bg-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  >
                    <option value="">
                      {form.university_id
                        ? "Choose college"
                        : "Choose university first"}
                    </option>

                    {filteredColleges.map(
                      (college) => (
                        <option
                          key={
                            college.id
                          }
                          value={
                            college.id
                          }
                        >
                          {college.name}
                        </option>
                      )
                    )}
                  </select>

                  <p className="mt-1.5 text-xs text-gray-500">
                    Only colleges belonging to the
                    selected university are shown.
                  </p>
                </div>
              )}

            {/* =================================================
                TITLE
            ================================================= */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Link Title
              </label>

              <input
                type="text"
                value={form.title}
                onChange={(e) =>
                  setForm(
                    (prev) => ({
                      ...prev,
                      title:
                        e.target.value,
                    })
                  )
                }
                placeholder="Official Website"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* =================================================
                URL
            ================================================= */}

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Website URL
              </label>

              <input
                type="url"
                value={form.url}
                onChange={(e) =>
                  setForm(
                    (prev) => ({
                      ...prev,
                      url:
                        e.target.value,
                    })
                  )
                }
                placeholder="https://example.com"
                className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* =================================================
                CATEGORY
            ================================================= */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <div className="relative">

                <select
                  value={
                    form.category
                  }
                  onChange={(e) =>
                    handleCategoryChange(
                      e.target.value
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">
                    Select category
                  </option>

                  {CATEGORY_OPTIONS.map(
                    (item) => (
                      <option
                        key={
                          item.value
                        }
                        value={
                          item.value
                        }
                      >
                        {item.label}
                      </option>
                    )
                  )}
                </select>

              </div>

              {form.category && (
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-500">

                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-blue-50 text-blue-600">
                    <CategoryIcon
                      category={
                        form.category
                      }
                      size={15}
                    />
                  </span>

                  <span>
                    Icon automatically set to{" "}
                    <strong>
                      {form.icon}
                    </strong>
                  </span>

                </div>
              )}
            </div>

            {/* =================================================
                SELECTED ICON PREVIEW
            ================================================= */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Icon Preview
              </label>

              <div className="flex h-[42px] items-center gap-3 rounded-lg border border-gray-200 bg-gray-50 px-3">

                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-100 text-blue-600">
                  <CategoryIcon
                    category={
                      form.category
                    }
                    size={17}
                  />
                </div>

                <div className="text-sm text-gray-700">
                  {form.category ||
                    "Select a category"}
                </div>

              </div>

              <p className="mt-1.5 text-xs text-gray-500">
                The icon is automatically selected
                from the category.
              </p>
            </div>

            {/* =================================================
                DESCRIPTION
            ================================================= */}

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                value={
                  form.description
                }
                onChange={(e) =>
                  setForm(
                    (prev) => ({
                      ...prev,
                      description:
                        e.target.value,
                    })
                  )
                }
                rows={3}
                placeholder="Official website of the institution..."
                className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

          </div>

          {/* =================================================
              FORM BUTTONS
          ================================================= */}

          <div className="mt-6 flex justify-end gap-3">

            <button
              type="button"
              onClick={closeForm}
              disabled={saving}
              className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Link"
                  : "Save Link"}
            </button>

          </div>

        </div>
      )}

      {/* =====================================================
          SEARCH + FILTER
      ===================================================== */}

      <div className="flex flex-col gap-3 md:flex-row">

        <div className="relative flex-1">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch(
                e.target.value
              )
            }
            placeholder="Search institution, title, category or URL..."
            className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

        </div>

        <select
          value={filterType}
          onChange={(e) =>
            setFilterType(
              e.target.value as
              | "all"
              | InstitutionType
            )
          }
          className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >

          <option value="all">
            All Institutions
          </option>

          <option value="university">
            Universities
          </option>

          <option value="college">
            Colleges
          </option>

        </select>

      </div>

      {/* =====================================================
          TABLE
      ===================================================== */}

      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        {loading ? (

          <div className="p-10 text-center text-sm text-gray-500">
            Loading institution links...
          </div>

        ) : visibleLinks.length ===
          0 ? (

          <div className="p-10 text-center">

            <div className="text-sm font-medium text-gray-700">
              No institution links found
            </div>

            <p className="mt-1 text-sm text-gray-500">
              Add a university or college
              link to get started.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full min-w-[1050px]">

              <thead>

                <tr className="border-b border-gray-200 bg-gray-50 text-left">

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    Type
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    University
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    College
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    Link
                  </th>

                  <th className="px-5 py-4 text-sm font-semibold text-gray-700">
                    Category
                  </th>

                  <th className="px-5 py-4 text-right text-sm font-semibold text-gray-700">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>

                {visibleLinks.map(
                  (link) => {

                    const isCollege =
                      !!link.college_id;

                    return (
                      <tr
                        key={
                          link.id
                        }
                        className="border-b border-gray-100 last:border-b-0 hover:bg-gray-50"
                      >

                        {/* TYPE */}

                        <td className="px-5 py-4">

                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${isCollege
                              ? "bg-purple-100 text-purple-700"
                              : "bg-blue-100 text-blue-700"
                              }`}
                          >
                            {isCollege
                              ? "College"
                              : "University"}
                          </span>

                        </td>

                        {/* UNIVERSITY */}

                        <td className="px-5 py-4 text-sm text-gray-800">
                          {getUniversityName(
                            link.university_id
                          )}
                        </td>

                        {/* COLLEGE */}

                        <td className="px-5 py-4 text-sm text-gray-800">
                          {getCollegeName(
                            link.college_id
                          )}
                        </td>

                        {/* LINK */}

                        <td className="px-5 py-4">

                          <div className="max-w-[280px]">

                            <div className="font-medium text-gray-900">
                              {link.title ||
                                "Untitled"}
                            </div>

                            {link.url && (
                              <a
                                href={
                                  link.url
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-1 flex items-center gap-1 truncate text-xs text-blue-600 hover:underline"
                              >

                                {link.url}

                                <ExternalLink
                                  size={
                                    12
                                  }
                                />

                              </a>
                            )}

                          </div>

                        </td>

                        {/* CATEGORY */}

                        <td className="px-5 py-4">

                          <div className="flex items-center gap-2">

                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                              <CategoryIcon
                                category={
                                  link.category
                                }
                                size={17}
                              />
                            </div>

                            <div>

                              <div className="text-sm font-medium text-gray-800">
                                {link.category ||
                                  "Other"}
                              </div>

                              <div className="text-xs text-gray-400">
                                {getCategoryIconName(
                                  link.category
                                )}
                              </div>

                            </div>

                          </div>

                        </td>

                        {/* ACTIONS */}

                        <td className="px-5 py-4">

                          <div className="flex justify-end gap-2">

                            <button
                              type="button"
                              onClick={() =>
                                handleEdit(
                                  link
                                )
                              }
                              className="rounded-lg p-2 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                              title="Edit"
                            >
                              <Pencil
                                size={17}
                              />
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleDelete(
                                  link.id
                                )
                              }
                              className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                              title="Delete"
                            >
                              <Trash2
                                size={17}
                              />
                            </button>

                          </div>

                        </td>

                      </tr>
                    );
                  }
                )}

              </tbody>

            </table>

          </div>

        )}

      </div>

      {/* =====================================================
          INFORMATION BOX
      ===================================================== */}

      <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">

        <div className="flex items-start gap-3">

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <LinkIcon size={18} />
          </div>

          <div>

            <h4 className="font-semibold text-blue-900">
              How Institution Links work
            </h4>

            <div className="mt-2 space-y-1.5 text-sm text-blue-800">

              <p>
                <strong>
                  University:
                </strong>{" "}
                The link is stored with the
                selected university and
                <strong> college_id is NULL</strong>.
              </p>

              <p>
                <strong>
                  College:
                </strong>{" "}
                The link is stored with both the
                university and selected college.
              </p>

              <p>
                <strong>Category:</strong>{" "}
                Selecting a category automatically assigns the matching icon.
              </p>

              <p>
                <strong>
                  College filtering:
                </strong>{" "}
                Only colleges belonging to the
                selected university are available.
              </p>

              <p>
                <strong>
                  User dashboard:
                </strong>{" "}
                University users receive university
                links, while college users receive
                links belonging to their college.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}