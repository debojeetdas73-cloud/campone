import type { Database } from "@/integrations/supabase/types";

export type University = Database["public"]["Tables"]["universities"]["Row"];

export interface UniversityFormData {
  name: string;
  short_name: string;
  institution_type: string;
  state: string;
  city: string;
  website: string;
  description: string;
  logo_url: string;
}

export const createEmptyUniversityForm = (): UniversityFormData => ({
  name: "",
  short_name: "",
  institution_type: "state",
  state: "",
  city: "",
  website: "",
  description: "",
  logo_url: "",
});
