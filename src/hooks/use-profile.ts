import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type Profile = {
  user_id: string;
  full_name: string | null;
  avatar_url: string | null;
  email: string | null;
  college_id: string | null;
  university_id: string | null;
  department_id: string | null;
  semester_id: string | null;
  roll_number: string | null;
  bio: string | null;
  phone: string | null;
};

export function useProfile() {
  return useQuery({
    queryKey: ["profile"],
    queryFn: async (): Promise<{
      profile: Profile | null;
      isAdmin: boolean;
      roles: string[];
      scopedRoles: Array<{ role: string; university_id: string | null; department_id: string | null }>;
      university: {
        id: string;
        name: string;
        cover_url: string | null;
        logo_url: string | null;
      } | null;

      college: {
        id: string;
        name: string;
      } | null;

      department: {
        id: string;
        name: string;
        code: string | null;
      } | null;

      semester: {
        id: string;
        number: number;
      } | null;
    }> => {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData.user)
        return { profile: null, isAdmin: false, roles: [], scopedRoles: [], university: null, college: null, department: null, semester: null };

      const [{ data: profile }, { data: roles }, { data: scoped }] = await Promise.all([
        supabase.from("profiles").select("*").eq("user_id", userData.user.id).maybeSingle(),
        supabase.from("user_roles").select("role").eq("user_id", userData.user.id),
        supabase.from("role_assignments").select("role, university_id, college_id, department_id").eq("user_id", userData.user.id),
      ]);

      const roleList = [
        ...(roles ?? []).map((r) => r.role as string),
        ...(scoped ?? []).map((r) => r.role as string),
      ];
      const isAdmin = roleList.some((role) =>
        ["admin", "university_admin", "college_admin", "dept_moderator"].includes(role),
      );
      const assignedUniversityId =
        profile?.university_id ??
        (scoped ?? []).find((assignment) => assignment.university_id)?.university_id ??
        null;
      const assignedCollegeId =
        (scoped ?? []).find((assignment) => assignment.college_id)?.college_id ??
        profile?.college_id ??
        null;
      const effectiveProfile = profile
        ? ({
          ...profile,
          university_id: assignedUniversityId,
          college_id: assignedCollegeId,
        } as Profile)
        : null;

      let university = null;
      let college = null;
      let department = null;
      let semester = null;

      if (assignedUniversityId) {
        const { data } = await supabase
          .from("universities").select("id, name, cover_url, logo_url").eq("id", assignedUniversityId).maybeSingle();
        university = data;
      }
      if (profile?.college_id) {
        const { data } = await supabase
          .from("colleges")
          .select("id, name")
          .eq("id", profile.college_id)
          .maybeSingle();

        college = data;
      }
      if (profile?.department_id) {
        const { data } = await supabase
          .from("departments").select("id, name, code").eq("id", profile.department_id).maybeSingle();
        department = data;
      }
      if (profile?.semester_id) {
        const { data } = await supabase
          .from("semesters").select("id, number").eq("id", profile.semester_id).maybeSingle();
        semester = data;
      }

      return {
        profile: effectiveProfile,
        isAdmin,
        roles: roleList,
        scopedRoles: (scoped ?? []) as Array<{
          role: string;
          university_id: string | null;
          college_id: string | null;
          department_id: string | null;
        }>,
        university,
        college,
        department,
        semester,
      };
    },
  });
}
