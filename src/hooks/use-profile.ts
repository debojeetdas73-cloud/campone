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
        supabase.from("role_assignments").select("role, university_id, department_id").eq("user_id", userData.user.id),
      ]);

      const roleList = (roles ?? []).map((r) => r.role as string);
      const isAdmin = roleList.includes("admin");

      let university = null;
      let college = null;
      let department = null;
      let semester = null;

      if (profile?.university_id) {
        const { data } = await supabase
          .from("universities").select("id, name, cover_url, logo_url").eq("id", profile.university_id).maybeSingle();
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
        profile: (profile as Profile) ?? null,
        isAdmin,
        roles: roleList,
        scopedRoles: (scoped ?? []) as Array<{ role: string; university_id: string | null; department_id: string | null }>,
        university,
        college,
        department,
        semester,
      };
    },
  });
}
