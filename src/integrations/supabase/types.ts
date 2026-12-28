export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type ClubRow = {
  id: string;
  owner_id: string;
  name: string;
  slug: string;
  description: string;
  university_id: string | null;
  college_id: string | null;
  category: string;
  established_year: number | null;
  organizer_name: string;
  organizer_role: string;
  public_contact_email: string | null;
  eligibility_type: string;
  eligibility_institution_ids: string[];
  eligibility_details: string | null;
  status: string;
  verified_at: string | null;
  verified_by: string | null;
  created_at: string;
  updated_at: string;
};

type ClubSubmissionRow = {
  id: string;
  club_id: string;
  applicant_id: string;
  poster_path: string;
  event_photo_paths: string[];
  college_id_path: string;
  applicant_notes: string | null;
  status: string;
  submission_type: string;
  proposed_changes: Json | null;
  reviewer_id: string | null;
  applicant_feedback: string | null;
  reviewed_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5";
  };
  public: {
    Tables: {
      clubs: {
        Row: ClubRow;
        Insert: Omit<
          ClubRow,
          | "id"
          | "slug"
          | "status"
          | "verified_at"
          | "verified_by"
          | "created_at"
          | "updated_at"
          | "eligibility_institution_ids"
        > & { eligibility_institution_ids?: string[] };
        Update: Partial<ClubRow>;
        Relationships: [];
      };
      club_verification_submissions: {
        Row: ClubSubmissionRow;
        Insert: Omit<
          ClubSubmissionRow,
          "created_at" | "updated_at" | "submission_type" | "proposed_changes"
        > & {
          submission_type?: string;
          proposed_changes?: Json | null;
        };
        Update: Partial<ClubSubmissionRow>;
        Relationships: [];
      };
      club_links: {
        Row: {
          id: string;
          club_id: string;
          platform: string;
          url: string;
          review_status: string;
          reviewer_id: string | null;
          reviewed_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          club_id: string;
          platform: string;
          url: string;
          review_status?: string;
          reviewer_id?: string | null;
          reviewed_at?: string | null;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["club_links"]["Row"]>;
        Relationships: [];
      };
      club_follows: {
        Row: { id: string; club_id: string; user_id: string; created_at: string };
        Insert: { id?: string; club_id: string; user_id: string; created_at?: string };
        Update: Partial<Database["public"]["Tables"]["club_follows"]["Row"]>;
        Relationships: [];
      };
      club_link_referrals: {
        Row: {
          id: string;
          club_id: string;
          club_link_id: string;
          user_id: string;
          first_clicked_at: string;
          last_clicked_at: string;
          click_count: number;
        };
        Insert: {
          id?: string;
          club_id: string;
          club_link_id: string;
          user_id: string;
          first_clicked_at?: string;
          last_clicked_at?: string;
          click_count?: number;
        };
        Update: Partial<Database["public"]["Tables"]["club_link_referrals"]["Row"]>;
        Relationships: [];
      };
      club_reports: {
        Row: {
          id: string;
          club_id: string;
          reporter_id: string;
          reason: string;
          description: string;
          status: string;
          resolution_notes: string | null;
          resolved_by: string | null;
          created_at: string;
          resolved_at: string | null;
        };
        Insert: {
          id?: string;
          club_id: string;
          reporter_id: string;
          reason: string;
          description: string;
          status?: string;
          resolution_notes?: string | null;
          resolved_by?: string | null;
          created_at?: string;
          resolved_at?: string | null;
        };
        Update: Partial<Database["public"]["Tables"]["club_reports"]["Row"]>;
        Relationships: [];
      };
      club_audit_log: {
        Row: {
          id: string;
          club_id: string;
          submission_id: string | null;
          actor_id: string | null;
          action: string;
          previous_status: string | null;
          new_status: string | null;
          reason: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          club_id: string;
          submission_id?: string | null;
          actor_id?: string | null;
          action: string;
          previous_status?: string | null;
          new_status?: string | null;
          reason?: string | null;
          metadata?: Json;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["club_audit_log"]["Row"]>;
        Relationships: [];
      };
      attendance_records: {
        Row: {
          created_at: string;
          date: string;
          id: string;
          note: string | null;
          status: string;
          subject_id: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          date?: string;
          id?: string;
          note?: string | null;
          status: string;
          subject_id: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          date?: string;
          id?: string;
          note?: string | null;
          status?: string;
          subject_id?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "attendance_records_subject_id_fkey";
            columns: ["subject_id"];
            isOneToOne: false;
            referencedRelation: "attendance_subjects";
            referencedColumns: ["id"];
          },
        ];
      };
      attendance_subjects: {
        Row: {
          code: string | null;
          created_at: string;
          id: string;
          name: string;
          target_percent: number;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          code?: string | null;
          created_at?: string;
          id?: string;
          name: string;
          target_percent?: number;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          code?: string | null;
          created_at?: string;
          id?: string;
          name?: string;
          target_percent?: number;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      colleges: {
        Row: {
          academic_status: string | null;
          address: string | null;
          code: string | null;
          college_type: string | null;
          cover_url: string | null;
          created_at: string;
          deleted_at: string | null;
          description: string | null;
          email: string | null;
          established_year: number | null;
          id: string;
          is_independent: boolean;
          is_verified: boolean;
          logo_url: string | null;
          name: string;
          ownership: string | null;
          phone: string | null;
          pincode: string | null;
          slug: string;
          short_name: string | null;
          state: string | null;
          city: string | null;
          status: string;
          university_id: string | null;
          updated_at: string;
          website: string | null;
        };
        Insert: {
          academic_status?: string | null;
          address?: string | null;
          code?: string | null;
          college_type?: string | null;
          cover_url?: string | null;
          created_at?: string;
          deleted_at?: string | null;
          description?: string | null;
          email?: string | null;
          established_year?: number | null;
          id?: string;
          is_independent?: boolean;
          is_verified?: boolean;
          logo_url?: string | null;
          name: string;
          ownership?: string | null;
          phone?: string | null;
          pincode?: string | null;
          slug: string;
          short_name?: string | null;
          state?: string | null;
          city?: string | null;
          status?: string;
          university_id?: string | null;
          updated_at?: string;
          website?: string | null;
        };
        Update: {
          academic_status?: string | null;
          address?: string | null;
          code?: string | null;
          college_type?: string | null;
          cover_url?: string | null;
          created_at?: string;
          deleted_at?: string | null;
          description?: string | null;
          email?: string | null;
          established_year?: number | null;
          id?: string;
          is_independent?: boolean;
          is_verified?: boolean;
          logo_url?: string | null;
          name?: string;
          ownership?: string | null;
          phone?: string | null;
          pincode?: string | null;
          slug?: string;
          short_name?: string | null;
          state?: string | null;
          city?: string | null;
          status?: string;
          university_id?: string | null;
          updated_at?: string;
          website?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "colleges_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      departments: {
        Row: {
          code: string | null;
          college_id: string | null;
          created_at: string;
          id: string;
          name: string;
          university_id: string;
          updated_at: string;
        };
        Insert: {
          code?: string | null;
          college_id?: string | null;
          created_at?: string;
          id?: string;
          name: string;
          university_id: string;
          updated_at?: string;
        };
        Update: {
          code?: string | null;
          college_id?: string | null;
          created_at?: string;
          id?: string;
          name?: string;
          university_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "departments_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "departments_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      downloads: {
        Row: {
          category: string | null;
          college_id: string | null;
          created_at: string;
          department_id: string | null;
          description: string | null;
          file_size: number | null;
          file_url: string;
          id: string;
          title: string;
          university_id: string;
          updated_at: string;
          uploader_id: string;
        };
        Insert: {
          category?: string | null;
          college_id?: string | null;
          created_at?: string;
          department_id?: string | null;
          description?: string | null;
          file_size?: number | null;
          file_url: string;
          id?: string;
          title: string;
          university_id: string;
          updated_at?: string;
          uploader_id: string;
        };
        Update: {
          category?: string | null;
          college_id?: string | null;
          created_at?: string;
          department_id?: string | null;
          description?: string | null;
          file_size?: number | null;
          file_url?: string;
          id?: string;
          title?: string;
          university_id?: string;
          updated_at?: string;
          uploader_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "downloads_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "downloads_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "downloads_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      download_history: {
        Row: {
          id: string;
          user_id: string;
          resource_type: string;
          resource_id: string;
          title: string;
          file_url: string;
          downloaded_at: string;
          university_id: string | null;
          college_id: string | null;
          department_id: string | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          resource_type: string;
          resource_id: string;
          title: string;
          file_url: string;
          downloaded_at?: string;
          university_id?: string | null;
          college_id?: string | null;
          department_id?: string | null;
        };
        Update: {
          id?: string;
          user_id?: string;
          resource_type?: string;
          resource_id?: string;
          title?: string;
          file_url?: string;
          downloaded_at?: string;
          university_id?: string | null;
          college_id?: string | null;
          department_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "download_history_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "download_history_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "download_history_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "download_history_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["user_id"];
          },
        ];
      };
      events: {
        Row: {
          about: string | null;
          college_id: string | null;
          created_at: string;
          created_by: string;
          department_id: string | null;
          ends_at: string | null;
          event_url: string | null;
          id: string;
          location: string | null;
          poster_url: string | null;
          registration_url: string | null;
          starts_at: string | null;
          title: string;
          university_id: string | null;
          updated_at: string;
          category: string | null;
        };
        Insert: {
          about?: string | null;
          college_id?: string | null;
          created_at?: string;
          created_by: string;
          department_id?: string | null;
          ends_at?: string | null;
          event_url?: string | null;
          id?: string;
          location?: string | null;
          poster_url?: string | null;
          registration_url?: string | null;
          starts_at?: string | null;
          title: string;
          university_id?: string | null;
          updated_at?: string;
          category?: string | null;
        };
        Update: {
          about?: string | null;
          college_id?: string | null;
          created_at?: string;
          created_by?: string;
          department_id?: string | null;
          ends_at?: string | null;
          event_url?: string | null;
          id?: string;
          location?: string | null;
          poster_url?: string | null;
          registration_url?: string | null;
          starts_at?: string | null;
          title?: string;
          university_id?: string | null;
          updated_at?: string;
          category?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "events_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "events_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "events_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      exam_routines: {
        Row: {
          created_at: string;
          department_id: string;
          college_id?: string | null;
          end_date: string | null;
          id: string;
          payload: Json;
          semester_id: string | null;
          start_date: string | null;
          title: string;
          university_id: string;
          updated_at: string;
          uploader_id: string;
          document_path: string | null;
          document_name: string | null;
        };
        Insert: {
          created_at?: string;
          department_id: string;
          college_id?: string | null;
          end_date?: string | null;
          id?: string;
          payload?: Json;
          semester_id?: string | null;
          start_date?: string | null;
          title: string;
          university_id: string;
          updated_at?: string;
          uploader_id: string;
          document_path: string | null;
          document_name: string | null;
        };
        Update: {
          created_at?: string;
          department_id?: string;
          college_id?: string | null;
          end_date?: string | null;
          id?: string;
          payload?: Json;
          semester_id?: string | null;
          start_date?: string | null;
          title?: string;
          university_id?: string;
          updated_at?: string;
          uploader_id?: string;
          document_path?: string | null;
          document_name?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "exam_routines_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "exam_routines_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "exam_routines_semester_id_fkey";
            columns: ["semester_id"];
            isOneToOne: false;
            referencedRelation: "semesters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "exam_routines_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      internships: {
        Row: {
          apply_url: string | null;
          company: string;
          created_at: string;
          deadline: string | null;
          description: string | null;
          id: string;
          location: string | null;
          posted_by: string;
          stipend: string | null;
          title: string;
          university_id: string;
          updated_at: string;
        };
        Insert: {
          apply_url?: string | null;
          company: string;
          created_at?: string;
          deadline?: string | null;
          description?: string | null;
          id?: string;
          location?: string | null;
          posted_by: string;
          stipend?: string | null;
          title: string;
          university_id: string;
          updated_at?: string;
        };
        Update: {
          apply_url?: string | null;
          company?: string;
          created_at?: string;
          deadline?: string | null;
          description?: string | null;
          id?: string;
          location?: string | null;
          posted_by?: string;
          stipend?: string | null;
          title?: string;
          university_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "internships_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      lost_found: {
        Row: {
          contact: string | null;
          created_at: string;
          description: string | null;
          id: string;
          image_url: string | null;
          location: string | null;
          reporter_id: string;
          status: string;
          title: string;
          type: string;
          university_id: string;
          updated_at: string;
        };
        Insert: {
          contact?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          image_url?: string | null;
          location?: string | null;
          reporter_id: string;
          status?: string;
          title: string;
          type: string;
          university_id: string;
          updated_at?: string;
        };
        Update: {
          contact?: string | null;
          created_at?: string;
          description?: string | null;
          id?: string;
          image_url?: string | null;
          location?: string | null;
          reporter_id?: string;
          status?: string;
          title?: string;
          type?: string;
          university_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "lost_found_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };

      marketplace_items: {
        Row: {
          id: string;
          seller_id: string;
          university_id: string;
          title: string;
          description: string | null;
          price: number;
          category: string | null;
          condition: string | null;
          images: string[];
          contact: string | null;
          status: string;
          created_at: string;
          updated_at: string;
          address: string | null;

          subject: string | null;
          author: string | null;
          edition: string | null;
          original_price: number | null;
          negotiable: boolean;
          free_after: string | null;
          contact_method: string;
          auto_hide: boolean;
          expires_at: string | null;
        };

        Insert: {
          id?: string;
          seller_id: string;
          university_id: string;
          title: string;
          description?: string | null;
          price?: number;
          category?: string | null;
          condition?: string | null;
          images?: string[];
          contact?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
          address?: string | null;

          subject?: string | null;
          author?: string | null;
          edition?: string | null;
          original_price?: number | null;
          negotiable?: boolean;
          free_after?: string | null;
          contact_method?: string;
          auto_hide?: boolean;
          expires_at?: string | null;
        };

        Update: {
          id?: string;
          seller_id?: string;
          university_id?: string;
          title?: string;
          description?: string | null;
          price?: number;
          category?: string | null;
          condition?: string | null;
          images?: string[];
          contact?: string | null;
          status?: string;
          created_at?: string;
          updated_at?: string;
          address?: string | null;

          subject?: string | null;
          author?: string | null;
          edition?: string | null;
          original_price?: number | null;
          negotiable?: boolean;
          free_after?: string | null;
          contact_method?: string;
          auto_hide?: boolean;
          expires_at?: string | null;
        };

        Relationships: [
          {
            foreignKeyName: "marketplace_items_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };

      notes: {
        Row: {
          created_at: string;
          department_id: string;
          college_id: string | null;
          description: string | null;
          id: string;
          is_free: boolean;
          pdf_url: string | null;
          semester_id: string;
          subject_id: string;
          title: string;
          university_id: string;
          updated_at: string;
          uploader_id: string;
          file_size: number | null;
          uploader_name: string | null;
        };
        Insert: {
          created_at?: string;
          department_id: string;
          college_id: string | null;
          description?: string | null;
          id?: string;
          is_free?: boolean;
          pdf_url?: string | null;
          semester_id: string;
          subject_id: string;
          title: string;
          university_id: string;
          updated_at?: string;
          uploader_id: string;
          file_size: number | null;
          uploader_name: string | null;
        };
        Update: {
          created_at?: string;
          department_id?: string;
          college_id: string | null;
          description?: string | null;
          id?: string;
          is_free?: boolean;
          pdf_url?: string | null;
          semester_id?: string;
          subject_id?: string;
          title?: string;
          university_id?: string;
          updated_at?: string;
          uploader_id?: string;
          file_size?: number | null;
          uploader_name?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "notes_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "notes_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "notes_semester_id_fkey";
            columns: ["semester_id"];
            isOneToOne: false;
            referencedRelation: "semesters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "notes_subject_id_fkey";
            columns: ["subject_id"];
            isOneToOne: false;
            referencedRelation: "subjects";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "notes_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      notifications: {
        Row: {
          body: string | null;
          created_at: string;
          id: string;
          read_at: string | null;
          title: string;
          university_id: string | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          body?: string | null;
          created_at?: string;
          id?: string;
          read_at?: string | null;
          title: string;
          university_id?: string | null;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          body?: string | null;
          created_at?: string;
          id?: string;
          read_at?: string | null;
          title?: string;
          university_id?: string | null;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "notifications_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      notices: {
        Row: {
          attachment_url: string | null;
          category: string;
          created_at: string;
          created_by: string | null;
          department_id: string | null;
          description: string | null;
          id: string;
          is_active: boolean;
          title: string;
          updated_at: string;
        };
        Insert: {
          attachment_url?: string | null;
          category: string;
          created_at?: string;
          created_by?: string | null;
          department_id?: string | null;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          title: string;
          updated_at?: string;
        };
        Update: {
          attachment_url?: string | null;
          category?: string;
          created_at?: string;
          created_by?: string | null;
          department_id?: string | null;
          description?: string | null;
          id?: string;
          is_active?: boolean;
          title?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "notices_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          bio: string | null;
          college_id: string | null;
          created_at: string;
          department_id: string | null;
          email: string | null;
          full_name: string | null;
          phone: string | null;
          roll_number: string | null;
          semester_id: string | null;
          university_id: string | null;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          avatar_url?: string | null;
          bio?: string | null;
          college_id?: string | null;
          created_at?: string;
          department_id?: string | null;
          email?: string | null;
          full_name?: string | null;
          phone?: string | null;
          roll_number?: string | null;
          semester_id?: string | null;
          university_id?: string | null;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          avatar_url?: string | null;
          bio?: string | null;
          college_id?: string | null;
          created_at?: string;
          department_id?: string | null;
          email?: string | null;
          full_name?: string | null;
          phone?: string | null;
          roll_number?: string | null;
          semester_id?: string | null;
          university_id?: string | null;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profiles_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profiles_semester_id_fkey";
            columns: ["semester_id"];
            isOneToOne: false;
            referencedRelation: "semesters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profiles_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      projects: {
        Row: {
          cover_url: string | null;
          created_at: string;
          demo_url: string | null;
          department_id: string | null;
          description: string | null;
          github_url: string | null;
          id: string;
          owner_id: string;
          tech_stack: string[];
          title: string;
          university_id: string;
          updated_at: string;
        };
        Insert: {
          cover_url?: string | null;
          created_at?: string;
          demo_url?: string | null;
          department_id?: string | null;
          description?: string | null;
          github_url?: string | null;
          id?: string;
          owner_id: string;
          tech_stack?: string[];
          title: string;
          university_id: string;
          updated_at?: string;
        };
        Update: {
          cover_url?: string | null;
          created_at?: string;
          demo_url?: string | null;
          department_id?: string | null;
          description?: string | null;
          github_url?: string | null;
          id?: string;
          owner_id?: string;
          tech_stack?: string[];
          title?: string;
          university_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "projects_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "projects_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      pyqs: {
        Row: {
          created_at: string;
          department_id: string;
          college_id: string | null;
          id: string;
          pdf_url: string | null;
          semester_id: string;
          subject_id: string;
          university_id: string;
          updated_at: string;
          uploader_id: string;
          year: number;
          exam_type: string | null;
          file_size: number | null;
          uploader_name: string | null;
        };
        Insert: {
          created_at?: string;
          department_id: string;
          college_id: string | null;
          id?: string;
          pdf_url?: string | null;
          semester_id: string;
          subject_id: string;
          university_id: string;
          updated_at?: string;
          uploader_id: string;
          year: number;
          exam_type: string | null;
          file_size: number | null;
          uploader_name: string | null;
        };
        Update: {
          created_at?: string;
          department_id?: string;
          college_id: string | null;
          id?: string;
          pdf_url?: string | null;
          semester_id?: string;
          subject_id?: string;
          university_id?: string;
          updated_at?: string;
          uploader_id?: string;
          year?: number;
          exam_type?: string | null;
          file_size?: number | null;
          uploader_name?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "pyqs_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pyqs_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pyqs_semester_id_fkey";
            columns: ["semester_id"];
            isOneToOne: false;
            referencedRelation: "semesters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pyqs_subject_id_fkey";
            columns: ["subject_id"];
            isOneToOne: false;
            referencedRelation: "subjects";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pyqs_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      role_assignments: {
        Row: {
          college_id: string | null;
          created_at: string;
          department_id: string | null;
          granted_by: string | null;
          id: string;
          role: Database["public"]["Enums"]["app_role"];
          university_id: string | null;
          user_id: string;
        };
        Insert: {
          college_id?: string | null;
          created_at?: string;
          department_id?: string | null;
          granted_by?: string | null;
          id?: string;
          role: Database["public"]["Enums"]["app_role"];
          university_id?: string | null;
          user_id: string;
        };
        Update: {
          college_id?: string | null;
          created_at?: string;
          department_id?: string | null;
          granted_by?: string | null;
          id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          university_id?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "role_assignments_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "role_assignments_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "role_assignments_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
        ];
      };
      semesters: {
        Row: {
          created_at: string;
          department_id: string;
          id: string;
          number: number;
          updated_at: string;
        };
        Insert: {
          created_at?: string;
          department_id: string;
          id?: string;
          number: number;
          updated_at?: string;
        };
        Update: {
          created_at?: string;
          department_id?: string;
          id?: string;
          number?: number;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "semesters_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
        ];
      };
      student_documents: {
        Row: {
          created_at: string;
          document_type: string;
          file_name: string;
          file_path: string;
          file_size: number | null;
          id: string;
          mime_type: string | null;
          semester_id: string | null;
          title: string;
          updated_at: string;
          user_id: string;
        };
        Insert: {
          created_at?: string;
          document_type: string;
          file_name: string;
          file_path: string;
          file_size?: number | null;
          id?: string;
          mime_type?: string | null;
          semester_id?: string | null;
          title: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          created_at?: string;
          document_type?: string;
          file_name?: string;
          file_path?: string;
          file_size?: number | null;
          id?: string;
          mime_type?: string | null;
          semester_id?: string | null;
          title?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "student_documents_semester_id_fkey";
            columns: ["semester_id"];
            isOneToOne: false;
            referencedRelation: "semesters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "student_documents_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["user_id"];
          },
        ];
      };
      subjects: {
        Row: {
          code: string | null;
          created_at: string;
          department_id: string;
          id: string;
          name: string;
          semester_id: string;
          updated_at: string;
        };
        Insert: {
          code?: string | null;
          created_at?: string;
          department_id: string;
          id?: string;
          name: string;
          semester_id: string;
          updated_at?: string;
        };
        Update: {
          code?: string | null;
          created_at?: string;
          department_id?: string;
          id?: string;
          name?: string;
          semester_id?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: "subjects_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "subjects_semester_id_fkey";
            columns: ["semester_id"];
            isOneToOne: false;
            referencedRelation: "semesters";
            referencedColumns: ["id"];
          },
        ];
      };
      universities: {
        Row: {
          address: string | null;
          cover_url: string | null;
          created_at: string;
          description: string | null;
          deleted_at: string | null;
          institution_type: string | null;
          id: string;
          is_verified: boolean;
          logo_url: string | null;
          name: string;
          slug: string;
          short_name: string | null;
          state: string | null;
          city: string | null;
          status: string;
          updated_at: string;
          website: string | null;
        };
        Insert: {
          address?: string | null;
          cover_url?: string | null;
          created_at?: string;
          description?: string | null;
          deleted_at?: string | null;
          institution_type?: string | null;
          id?: string;
          is_verified?: boolean;
          logo_url?: string | null;
          name: string;
          slug: string;
          short_name?: string | null;
          state?: string | null;
          city?: string | null;
          status?: string;
          updated_at?: string;
          website?: string | null;
        };
        Update: {
          address?: string | null;
          cover_url?: string | null;
          created_at?: string;
          description?: string | null;
          deleted_at?: string | null;
          institution_type?: string | null;
          id?: string;
          is_verified?: boolean;
          logo_url?: string | null;
          name?: string;
          slug?: string;
          short_name?: string | null;
          state?: string | null;
          city?: string | null;
          status?: string;
          updated_at?: string;
          website?: string | null;
        };
        Relationships: [];
      };
      university_links: {
        Row: {
          added_by: string | null;
          category: string;
          college_id: string | null;
          created_at: string;
          description: string | null;
          icon: string | null;
          id: string;
          title: string;
          university_id: string;
          updated_at: string;
          url: string;
        };
        Insert: {
          added_by?: string | null;
          category?: string;
          college_id?: string | null;
          created_at?: string;
          description?: string | null;
          icon?: string | null;
          id?: string;
          title: string;
          university_id: string;
          updated_at?: string;
          url: string;
        };
        Update: {
          added_by?: string | null;
          category?: string;
          college_id?: string | null;
          created_at?: string;
          description?: string | null;
          icon?: string | null;
          id?: string;
          title?: string;
          university_id?: string;
          updated_at?: string;
          url?: string;
        };
        Relationships: [
          {
            foreignKeyName: "university_links_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "university_links_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
        ];
      };
      user_roles: {
        Row: {
          id: string;
          user_id: string;
          role: Database["public"]["Enums"]["app_role"];
          university_id: string | null;
          college_id: string | null;
          department_id: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string | null;
        };

        Insert: {
          id?: string;
          user_id: string;
          role: Database["public"]["Enums"]["app_role"];
          university_id?: string | null;
          college_id?: string | null;
          department_id?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string | null;
        };

        Update: {
          id?: string;
          user_id?: string;
          role?: Database["public"]["Enums"]["app_role"];
          university_id?: string | null;
          college_id?: string | null;
          department_id?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string | null;
        };

        Relationships: [
          {
            foreignKeyName: "user_roles_university_id_fkey";
            columns: ["university_id"];
            isOneToOne: false;
            referencedRelation: "universities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_roles_college_id_fkey";
            columns: ["college_id"];
            isOneToOne: false;
            referencedRelation: "colleges";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_roles_department_id_fkey";
            columns: ["department_id"];
            isOneToOne: false;
            referencedRelation: "departments";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      can_review_club: {
        Args: { _university: string; _college?: string | null };
        Returns: boolean;
      };
      is_safe_club_link: { Args: { _platform: string; _url: string }; Returns: boolean };
      submit_club_application: {
        Args: { _application_id: string; _payload: Json };
        Returns: string;
      };
      resubmit_club_application: {
        Args: { _submission_id: string; _payload: Json };
        Returns: undefined;
      };
      review_club_link: {
        Args: { _link_id: string; _decision: string; _reason?: string | null };
        Returns: undefined;
      };
      review_club_report: {
        Args: { _report_id: string; _decision: string; _notes?: string | null };
        Returns: undefined;
      };
      review_club_application: {
        Args: {
          _submission_id: string;
          _decision: string;
          _reason?: string | null;
          _internal_note?: string | null;
        };
        Returns: undefined;
      };
      submit_club_edit: {
        Args: {
          _club_id: string;
          _base_submission_id: string;
          _submission_id: string;
          _payload: Json;
        };
        Returns: string;
      };
      record_club_link_referral: { Args: { _link_id: string }; Returns: undefined };
      get_my_club_link_referrals: {
        Args: { _club_id: string };
        Returns: {
          club_link_id: string;
          user_id: string;
          platform: string;
          full_name: string | null;
          college_name: string | null;
          university_name: string | null;
          first_clicked_at: string;
        }[];
      };
      current_college_id: { Args: never; Returns: string };
      current_department_id: { Args: never; Returns: string };
      current_university_id: { Args: never; Returns: string };
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"];
          _user_id: string;
        };
        Returns: boolean;
      };
      has_scoped_role: {
        Args: {
          _department: string;
          _role: Database["public"]["Enums"]["app_role"];
          _university: string;
          _user_id: string;
        };
        Returns: boolean;
      };
    };
    Enums: {
      app_role:
        | "admin"
        | "student"
        | "university_admin"
        | "college_admin"
        | "dept_moderator"
        | "content_contributor";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "student", "dept_moderator", "university_admin", "content_contributor"],
    },
  },
} as const;
