import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useProfile } from "@/hooks/use-profile";

type Role =
  | "admin"
  | "student"
  | "university_admin"
  | "college_admin"
  | "dept_moderator"
  | "content_contributor";

type Profile = {
  user_id: string;
  full_name: string | null;
  email: string | null;
  university_id?: string | null;
  college_id?: string | null;
};

type University = {
  id: string;
  name: string;
};

type College = {
  id: string;
  name: string;
  university_id: string | null;
};

type Department = {
  id: string;
  name: string;
  university_id: string | null;
  college_id: string | null;
};

type UserRole = {
  id: string;
  user_id: string;
  role: Role;
  university_id: string | null;
  college_id: string | null;
  department_id: string | null;
  created_at: string;
};

const ROLE_LABELS: Record<Role, string> = {
  admin: "Admin",
  student: "Student",
  university_admin: "University Admin",
  college_admin: "College Admin",
  dept_moderator: "Department Moderator",
  content_contributor: "Content Contributor",
};

const ROLE_INFO: Record<
  Role,
  {
    title: string;
    description: string;
    permissions: string[];
  }
> = {
  admin: {
    title: "Admin — full system access",
    description:
      "Admin has complete access to the CampOne administration system.",
    permissions: [
      "Manage universities, colleges and departments",
      "Manage students and user roles",
      "Manage subjects and semesters",
      "Manage notes, PYQs and academic content",
      "Access all administrative features",
    ],
  },

  student: {
    title: "Student — student access",
    description:
      "Student accounts can use the normal CampOne student features.",
    permissions: [
      "Access notes and study materials",
      "View and download PYQs",
      "View internships, projects and events",
      "Use the student dashboard",
      "Cannot modify administrative data",
    ],
  },

  university_admin: {
    title: "University Admin — university permissions",
    description:
      "University Admin manages one selected university and its academic structure.",
    permissions: [
      "Manage the assigned university",
      "Manage colleges under the university",
      "Manage departments and semesters",
      "Manage university academic content",
      "Cannot manage another university",
    ],
  },

  college_admin: {
    title: "College Admin — college permissions",
    description:
      "College Admin manages one selected college and its academic structure.",
    permissions: [
      "Manage the assigned college",
      "Manage departments under the college",
      "Manage semesters and subjects",
      "Manage college notes, PYQs and routines",
      "Manage students belonging to the assigned college",
      "Cannot manage another college",
    ],
  },

  dept_moderator: {
    title: "Department Moderator — department permissions",
    description:
      "Department Moderator manages academic content for one selected department.",
    permissions: [
      "Manage content for the assigned department",
      "Edit and delete notes, PYQs and routines",
      "Manage department subjects",
      "Manage department academic content",
      "Cannot modify other departments",
    ],
  },

  content_contributor: {
    title: "Content Contributor — content permissions",
    description:
      "Content Contributor can add and update academic content within the assigned scope.",
    permissions: [
      "Add academic content",
      "Upload notes and PYQs",
      "Update assigned content",
      "Manage content within the assigned scope",
      "Cannot manage users or administrative settings",
    ],
  },
};

function getRoleScope(role: Role) {
  return {
    university:
      role === "university_admin" ||
      role === "college_admin" ||
      role === "dept_moderator",

    college:
      role === "college_admin" ||
      role === "dept_moderator",

    department:
      role === "dept_moderator",
  };
}

export default function Roles() {
  const { data: profileData } = useProfile();
  const isCollegeAdmin = profileData?.roles.includes("college_admin") ?? false;
  const assignedCollegeId = isCollegeAdmin
    ? profileData?.profile?.college_id ?? null
    : null;
  const assignedUniversityId = isCollegeAdmin
    ? profileData?.profile?.university_id ?? null
    : null;
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState<Profile[]>([]);
  const [selectedUser, setSelectedUser] =
    useState<Profile | null>(null);

  const [role, setRole] =
    useState<Role>("dept_moderator");

  const [universityId, setUniversityId] =
    useState("");

  const [collegeId, setCollegeId] =
    useState("");

  const [departmentId, setDepartmentId] =
    useState("");

  const [universities, setUniversities] =
    useState<University[]>([]);

  const [colleges, setColleges] =
    useState<College[]>([]);

  const [departments, setDepartments] =
    useState<Department[]>([]);

  const [userRoles, setUserRoles] =
    useState<UserRole[]>([]);

  const [profiles, setProfiles] =
    useState<Profile[]>([]);

  const [searching, setSearching] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  const [message, setMessage] =
    useState("");

  const [error, setError] =
    useState("");

  const scope = getRoleScope(role);
  const availableRoles = isCollegeAdmin
    ? (["student", "dept_moderator", "content_contributor"] as Role[])
    : (Object.keys(ROLE_LABELS) as Role[]);

  /*
   * ------------------------------------------------------------
   * LOAD INITIAL DATA
   * ------------------------------------------------------------
   */

  useEffect(() => {
    loadMetadata();
    loadRoles();
  }, [isCollegeAdmin, assignedCollegeId, assignedUniversityId]);

  useEffect(() => {
    if (!isCollegeAdmin) {
      return;
    }

    setUniversityId(assignedUniversityId ?? "");
    setCollegeId(assignedCollegeId ?? "");
    setDepartmentId("");
  }, [isCollegeAdmin, assignedCollegeId, assignedUniversityId]);

  async function loadMetadata() {
    setLoading(true);

    const [
      universitiesResult,
      collegesResult,
      departmentsResult,
    ] = await Promise.all([
      supabase
        .from("universities")
        .select("id, name")
        .order("name"),

      supabase
        .from("colleges")
        .select("id, name, university_id")
        .order("name"),

      supabase
        .from("departments")
        .select(
          "id, name, university_id, college_id"
        )
        .order("name"),
    ]);

    if (assignedUniversityId) {
      setUniversities(
        (universitiesResult.data ?? []).filter(
          (university) => university.id === assignedUniversityId,
        ) as University[],
      );
    } else if (universitiesResult.error) {
      setError(
        universitiesResult.error.message
      );
    } else {
      setUniversities(
        (universitiesResult.data ??
          []) as University[]
      );
    }

    if (assignedCollegeId) {
      setColleges(
        (collegesResult.data ?? []).filter(
          (college) => college.id === assignedCollegeId,
        ) as College[],
      );
    } else if (collegesResult.error) {
      setError(
        collegesResult.error.message
      );
    } else {
      setColleges(
        (collegesResult.data ??
          []) as College[]
      );
    }

    if (departmentsResult.error) {
      setError(
        departmentsResult.error.message
      );
    } else {
      setDepartments(
        (departmentsResult.data ?? []).filter((department) =>
          assignedCollegeId ? department.college_id === assignedCollegeId : true,
        ) as Department[],
      );
    }

    setLoading(false);
  }

  /*
   * ------------------------------------------------------------
   * LOAD CURRENT ROLES
   * ------------------------------------------------------------
   */

  async function loadRoles() {
    const {
      data,
      error: rolesError,
    } = await supabase
      .from("role_assignments")
      .select(
        `
          id,
          user_id,
          role,
          university_id,
          college_id,
          department_id,
          created_at
        `
      )
      .order("created_at", {
        ascending: false,
      });

    if (rolesError) {
      setError(rolesError.message);
      return;
    }

    const roles =
      (data ?? []) as UserRole[];

    setUserRoles(roles);

    const userIds = [
      ...new Set(
        roles.map(
          (item) => item.user_id
        )
      ),
    ];

    if (userIds.length === 0) {
      setProfiles([]);
      return;
    }

    const {
      data: profileData,
      error: profileError,
    } = await supabase
      .from("profiles")
      .select(
        "user_id, full_name, email, university_id, college_id"
      )
      .in("user_id", userIds);

    if (profileError) {
      setError(profileError.message);
      return;
    }

    setProfiles(
      (profileData ?? []) as Profile[]
    );
  }

  /*
   * ------------------------------------------------------------
   * AUTOMATIC USER SEARCH
   * ------------------------------------------------------------
   *
   * Search starts automatically after the admin stops typing
   * for 300ms.
   */

  useEffect(() => {
    const value = search.trim();

    if (!value) {
      setSearchResults([]);
      setSearching(false);
      return;
    }

    const timer = window.setTimeout(() => {
      searchUsers(value);
    }, 300);

    return () => {
      window.clearTimeout(timer);
    };
  }, [search]);

  async function searchUsers(
    searchValue: string
  ) {
    setSearching(true);
    setError("");
    setMessage("");

    const safeValue =
      searchValue.replace(
        /[%_,]/g,
        ""
      );

    if (!safeValue) {
      setSearchResults([]);
      setSearching(false);
      return;
    }

    const {
      data,
      error: searchError,
    } = await supabase
      .from("profiles")
      .select(
        "user_id, full_name, email, university_id, college_id"
      )
      .or(
        `full_name.ilike.%${safeValue}%,email.ilike.%${safeValue}%`
      )
      .limit(10);

    if (searchError) {
      setError(searchError.message);
      setSearchResults([]);
    } else {
      setSearchResults(
        (data ?? []).filter((profile) =>
          assignedCollegeId ? profile.college_id === assignedCollegeId : true,
        ) as Profile[],
      );
    }

    setSearching(false);
  }

  function selectUser(user: Profile) {
    setSelectedUser(user);
    setSearchResults([]);
    setSearch("");
    setMessage("");
    setError("");
  }

  /*
   * ------------------------------------------------------------
   * FILTER COLLEGES
   * ------------------------------------------------------------
   */

  const filteredColleges = useMemo(() => {
    if (!universityId) {
      return [];
    }

    return colleges.filter(
      (college) =>
        college.university_id ===
        universityId
    );
  }, [
    colleges,
    universityId,
  ]);

  /*
   * ------------------------------------------------------------
   * FILTER DEPARTMENTS
   * ------------------------------------------------------------
   */

  const filteredDepartments =
    useMemo(() => {
      if (!universityId) {
        return [];
      }

      return departments.filter(
        (department) => {
          /*
           * First make sure the department belongs
           * to the selected university.
           */
          if (
            department.university_id &&
            department.university_id !==
            universityId
          ) {
            return false;
          }

          /*
           * If a college is selected,
           * only show departments belonging
           * to that college.
           */
          if (collegeId) {
            return (
              department.college_id ===
              collegeId
            );
          }

          return true;
        }
      );
    }, [
      departments,
      universityId,
      collegeId,
    ]);

  /*
   * ------------------------------------------------------------
   * ROLE CHANGE
   * ------------------------------------------------------------
   */

  function handleRoleChange(
    nextRole: Role
  ) {
    setRole(nextRole);

    const nextScope =
      getRoleScope(nextRole);

    if (!nextScope.university) {
      setUniversityId("");
      setCollegeId("");
      setDepartmentId("");
      return;
    }

    if (!nextScope.college) {
      setCollegeId("");
      setDepartmentId("");
    }

    if (!nextScope.department) {
      setDepartmentId("");
    }

    setMessage("");
    setError("");
  }

  /*
   * ------------------------------------------------------------
   * UNIVERSITY CHANGE
   * ------------------------------------------------------------
   */

  function handleUniversityChange(
    value: string
  ) {
    setUniversityId(value);

    setCollegeId("");
    setDepartmentId("");

    setMessage("");
    setError("");
  }

  /*
   * ------------------------------------------------------------
   * COLLEGE CHANGE
   * ------------------------------------------------------------
   */

  function handleCollegeChange(
    value: string
  ) {
    setCollegeId(value);

    setDepartmentId("");

    setMessage("");
    setError("");
  }

  /*
   * ------------------------------------------------------------
   * VALIDATE ROLE
   * ------------------------------------------------------------
   */

  function validateRole() {
    if (!selectedUser?.user_id) {
      setError(
        "Please search and select a user first."
      );

      return false;
    }

    if (
      scope.university &&
      !universityId
    ) {
      setError(
        "Please select a university."
      );

      return false;
    }

    if (
      scope.college &&
      !collegeId
    ) {
      setError(
        "Please select a college."
      );

      return false;
    }

    if (
      scope.department &&
      !departmentId
    ) {
      setError(
        "Please select a department."
      );

      return false;
    }

    return true;
  }

  /*
   * ------------------------------------------------------------
   * GRANT / UPDATE ROLE
   * ------------------------------------------------------------
   */

  async function saveRole() {
    if (!validateRole()) {
      return;
    }

    if (!selectedUser?.user_id) {
      return;
    }

    if (
      isCollegeAdmin &&
      (!assignedCollegeId || selectedUser.college_id !== assignedCollegeId)
    ) {
      setError("You can only grant roles to users from your assigned college.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    const existingRole =
      userRoles.find(
        (item) =>
          item.user_id ===
          selectedUser.user_id
      );

    const payload = {
      user_id:
        selectedUser.user_id,

      role,

      university_id:
        isCollegeAdmin
          ? assignedUniversityId
          : scope.university
            ? universityId
            : null,

      college_id:
        isCollegeAdmin
          ? assignedCollegeId
          : scope.college
            ? collegeId
            : null,

      department_id:
        scope.department
          ? departmentId
          : null,

    };

    let saveError = null;

    if (existingRole) {
      const {
        error,
      } = await supabase
        .from("role_assignments")
        .update(payload)
        .eq(
          "id",
          existingRole.id
        );

      saveError = error;
    } else {
      const {
        error,
      } = await supabase
        .from("role_assignments")
        .insert(payload);

      saveError = error;
    }

    if (saveError) {
      setError(
        `Failed to save role: ${saveError.message}`
      );

      setSaving(false);
      return;
    }

    setMessage(
      `${ROLE_LABELS[role]} assigned to ${selectedUser.full_name ||
      selectedUser.email ||
      "selected user"
      }.`
    );

    /*
     * Reset form
     */

    setSelectedUser(null);
    setSearch("");
    setSearchResults([]);

    setRole("dept_moderator");

    setUniversityId("");
    setCollegeId("");
    setDepartmentId("");

    await loadRoles();

    setSaving(false);
  }

  /*
   * ------------------------------------------------------------
   * ENABLE / DISABLE ROLE
   * ------------------------------------------------------------
   */

  /*
   * ------------------------------------------------------------
   * REMOVE ROLE
   * ------------------------------------------------------------
   */

  async function removeRole(
    assignment: UserRole
  ) {
    const confirmed =
      window.confirm(
        "Are you sure you want to remove this role?"
      );

    if (!confirmed) {
      return;
    }

    const {
      error: deleteError,
    } = await supabase
      .from("role_assignments")
      .delete()
      .eq(
        "id",
        assignment.id
      );

    if (deleteError) {
      setError(
        deleteError.message
      );

      return;
    }

    setMessage(
      "Role removed successfully."
    );

    await loadRoles();
  }

  /*
   * ------------------------------------------------------------
   * HELPERS
   * ------------------------------------------------------------
   */

  function getProfile(
    userId: string
  ) {
    return profiles.find(
      (profile) =>
        profile.user_id ===
        userId
    );
  }

  function getUniversityName(
    id: string | null
  ) {
    if (!id) {
      return "—";
    }

    return (
      universities.find(
        (item) =>
          item.id === id
      )?.name || "—"
    );
  }

  function getCollegeName(
    id: string | null
  ) {
    if (!id) {
      return "—";
    }

    return (
      colleges.find(
        (item) =>
          item.id === id
      )?.name || "—"
    );
  }

  function getDepartmentName(
    id: string | null
  ) {
    if (!id) {
      return "—";
    }

    return (
      departments.find(
        (item) =>
          item.id === id
      )?.name || "—"
    );
  }

  /*
   * ------------------------------------------------------------
   * UI
   * ------------------------------------------------------------
   */

  return (
    <div className="space-y-6 p-6">

      {/* PAGE HEADER */}

      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Roles
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Manage user roles and permissions
          across CampOne.
        </p>
      </div>

      {/* ======================================================
          GRANT ROLE
      ====================================================== */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-6">
          <h3 className="text-xl font-semibold text-slate-900">
            Grant Role
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Search for a user and assign
            a role with the required scope.
          </p>
        </div>

        {/* USER SEARCH */}

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Find user by email or name
          </label>

          <div className="relative">

            <input
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Start typing name or email..."
              className="h-12 w-full rounded-xl border border-slate-200 px-4 pr-28 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />

            {searching && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400">
                Searching...
              </div>
            )}

          </div>

          {/* SEARCH RESULTS */}

          {searchResults.length > 0 && (
            <div className="mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">

              {searchResults.map(
                (user) => (
                  <button
                    key={
                      user.user_id
                    }
                    type="button"
                    onClick={() =>
                      selectUser(
                        user
                      )
                    }
                    className="block w-full border-b border-slate-100 px-4 py-3 text-left last:border-0 hover:bg-slate-50"
                  >

                    <div className="font-medium text-slate-900">
                      {user.full_name ||
                        "Unnamed user"}
                    </div>

                    <div className="text-sm text-slate-500">
                      {user.email ||
                        "No email"}
                    </div>

                  </button>
                )
              )}

            </div>
          )}

          {/* NO SEARCH RESULTS */}

          {search.trim() &&
            !searching &&
            searchResults.length === 0 &&
            !selectedUser && (
              <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-500">
                No users found.
              </div>
            )}

          {/* SELECTED USER */}

          {selectedUser && (
            <div className="mt-3 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">

              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-blue-600">
                  Selected User
                </p>

                <p className="mt-1 font-medium text-slate-900">
                  {selectedUser.full_name ||
                    "Unnamed user"}
                </p>

                <p className="text-sm text-slate-500">
                  {selectedUser.email ||
                    "No email"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelectedUser(
                    null
                  );

                  setSearch("");

                  setSearchResults(
                    []
                  );
                }}
                className="text-sm font-medium text-blue-700 hover:underline"
              >
                Change
              </button>

            </div>
          )}

        </div>

        {/* ROLE + SCOPE */}

        <div className="mt-6 grid gap-4 md:grid-cols-2">

          {/* ROLE */}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Role
            </label>

            <select
              value={role}
              onChange={(event) =>
                handleRoleChange(
                  event.target
                    .value as Role
                )
              }
              className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            >

              {availableRoles.map((value) => (
                <option key={value} value={value}>
                  {ROLE_LABELS[value]}
                </option>
              ))}
            </select>
          </div>

          {/* UNIVERSITY */}

          {scope.university && (
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                University
              </label>

              <select
                value={
                  universityId
                }
                onChange={(event) =>
                  handleUniversityChange(
                    event.target.value
                  )
                }
                className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              >

                <option value="">
                  Choose university
                </option>

                {universities.map(
                  (university) => (
                    <option
                      key={
                        university.id
                      }
                      value={
                        university.id
                      }
                    >
                      {
                        university.name
                      }
                    </option>
                  )
                )}

              </select>
            </div>
          )}

          {/* COLLEGE */}

          {scope.college && (
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                College
              </label>

              <select
                value={collegeId}
                onChange={(event) =>
                  handleCollegeChange(
                    event.target.value
                  )
                }
                disabled={
                  !universityId
                }
                className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none disabled:bg-slate-50 disabled:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              >

                <option value="">
                  {universityId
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
            </div>
          )}

          {/* DEPARTMENT */}

          {scope.department && (
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Department
              </label>

              <select
                value={
                  departmentId
                }
                onChange={(event) =>
                  setDepartmentId(
                    event.target.value
                  )
                }
                disabled={
                  !collegeId
                }
                className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none disabled:bg-slate-50 disabled:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              >

                <option value="">
                  {collegeId
                    ? "Choose department"
                    : "Choose college first"}
                </option>

                {filteredDepartments.map(
                  (department) => (
                    <option
                      key={
                        department.id
                      }
                      value={
                        department.id
                      }
                    >
                      {
                        department.name
                      }
                    </option>
                  )
                )}

              </select>
            </div>
          )}

        </div>

        {/* ==================================================
            PERMISSIONS BOX
        ================================================== */}

        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-700">

          <div className="flex gap-3">

            <div className="mt-0.5 text-lg">
              ⓘ
            </div>

            <div className="flex-1">

              <h4 className="font-semibold">
                {
                  ROLE_INFO[
                    role
                  ].title
                }
              </h4>

              <p className="mt-1 text-sm">
                {
                  ROLE_INFO[
                    role
                  ].description
                }
              </p>

              <ul className="mt-3 space-y-1 text-sm">

                {ROLE_INFO[
                  role
                ].permissions.map(
                  (permission) => (
                    <li
                      key={
                        permission
                      }
                    >
                      • {permission}
                    </li>
                  )
                )}

              </ul>

            </div>

          </div>

        </div>

        {/* MESSAGES */}

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {message}
          </div>
        )}

        {/* GRANT BUTTON */}

        <div className="mt-5">

          <button
            type="button"
            onClick={saveRole}
            disabled={
              saving ||
              loading ||
              !selectedUser
            }
            className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {saving
              ? "Saving..."
              : selectedUser
                ? `Grant ${ROLE_LABELS[
                role
                ]
                } to ${selectedUser.full_name ||
                selectedUser.email ||
                "Selected User"
                }`
                : `Grant ${ROLE_LABELS[
                role
                ]
                }`}
          </button>

        </div>

      </section>

      {/* ======================================================
          CURRENT ROLE ASSIGNMENTS
      ====================================================== */}

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="mb-5">

          <h3 className="text-xl font-semibold text-slate-900">
            Current Role Assignments
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            View and manage existing
            role assignments.
          </p>

        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">

          <table className="min-w-full text-sm">

            <thead className="bg-slate-50">

              <tr>

                <th className="px-4 py-3 text-left font-semibold text-slate-700">
                  User
                </th>

                <th className="px-4 py-3 text-left font-semibold text-slate-700">
                  Role
                </th>

                <th className="px-4 py-3 text-left font-semibold text-slate-700">
                  University
                </th>

                <th className="px-4 py-3 text-left font-semibold text-slate-700">
                  College
                </th>

                <th className="px-4 py-3 text-left font-semibold text-slate-700">
                  Department
                </th>

                <th className="px-4 py-3 text-left font-semibold text-slate-700">
                  Status
                </th>

                <th className="px-4 py-3 text-right font-semibold text-slate-700">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-slate-100">

              {userRoles.map(
                (assignment) => {
                  const profile =
                    getProfile(
                      assignment.user_id
                    );

                  return (
                    <tr
                      key={
                        assignment.id
                      }
                      className="hover:bg-slate-50"
                    >

                      {/* USER */}

                      <td className="px-4 py-4">

                        <div className="font-medium text-slate-900">
                          {profile?.full_name ||
                            "Unnamed user"}
                        </div>

                        <div className="text-xs text-slate-500">
                          {profile?.email ||
                            assignment.user_id}
                        </div>

                      </td>

                      {/* ROLE */}

                      <td className="px-4 py-4">

                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                          {
                            ROLE_LABELS[
                            assignment.role
                            ] ||
                            assignment.role
                          }
                        </span>

                      </td>

                      {/* UNIVERSITY */}

                      <td className="px-4 py-4 text-slate-700">
                        {getUniversityName(
                          assignment.university_id
                        )}
                      </td>

                      {/* COLLEGE */}

                      <td className="px-4 py-4 text-slate-700">
                        {getCollegeName(
                          assignment.college_id
                        )}
                      </td>

                      {/* DEPARTMENT */}

                      <td className="px-4 py-4 text-slate-700">
                        {getDepartmentName(
                          assignment.department_id
                        )}
                      </td>

                      {/* STATUS */}

                      <td className="px-4 py-4">

                        <span
                          className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700"
                        >
                          Active
                        </span>

                      </td>

                      {/* ACTIONS */}

                      <td className="px-4 py-4">

                        <div className="flex justify-end gap-2">

                          <button
                            type="button"
                            onClick={() =>
                              removeRole(
                                assignment
                              )
                            }
                            className="rounded-lg border border-red-200 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                          >
                            Remove
                          </button>

                        </div>

                      </td>

                    </tr>
                  );
                }
              )}

              {userRoles.length ===
                0 && (
                  <tr>

                    <td
                      colSpan={7}
                      className="px-4 py-10 text-center text-sm text-slate-500"
                    >
                      No role assignments
                      found.
                    </td>

                  </tr>
                )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}