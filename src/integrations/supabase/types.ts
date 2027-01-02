export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

type InternshipListingRow = {
  id: string
  source_id: string | null
  external_id: string | null
  dedup_fingerprint: string | null
  company: string | null
  apply_url: string | null
  deadline: string | null
  academic_streams: string[] | null
  skills: string[] | null
  title: string
  organisation_name: string | null
  organisation_logo: string | null
  description: string | null
  category: string | null
  internship_type: string | null
  eligible_streams: string[]
  eligible_courses: string[]
  eligible_years: string[]
  required_skills: string[]
  location: string | null
  city: string | null
  state: string | null
  country: string
  work_mode: string | null
  duration: string | null
  stipend_amount: number | null
  stipend_type: string
  positions: number | null
  eligibility: string | null
  application_url: string | null
  source_url: string
  published_at: string | null
  application_deadline: string | null
  verification_status: string
  verified_by: string | null
  verified_at: string | null
  contact_information: string | null
  admin_notes: string | null
  status: string
  created_by: string | null
  search_document: string
  search_document_vector: string
  created_at: string
  updated_at: string
}

type InternshipSourceRow = {
  id: string
  name: string
  description: string | null
  website_url: string
  internship_url: string | null
  logo_url: string | null
  category: string
  country: string
  state: string | null
  location: string | null
  verification_status: string
  last_checked_at: string | null
  is_active: boolean
  created_by: string | null
  created_at: string
  updated_at: string
  integration_type: string
  source_category: string
  sync_status: string
  last_synced_at: string | null
  last_successful_sync_at: string | null
  last_error: string | null
}

type ApprenticeshipListingRow = {
  id: string
  source_id: string | null
  title: string
  organisation_name: string
  organisation_logo: string | null
  description: string
  location: string | null
  city: string | null
  state: string | null
  country: string
  eligible_streams: string[]
  required_skills: string[]
  eligibility: string | null
  duration: string | null
  stipend_amount: number | null
  application_url: string
  source_url: string
  application_deadline: string
  verification_status: string
  verified_by: string | null
  verified_at: string | null
  status: string
  published_at: string | null
  created_by: string | null
  created_at: string
  updated_at: string
}

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      attendance_records: {
        Row: {
          created_at: string
          date: string
          id: string
          note: string | null
          status: string
          subject_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          date?: string
          id?: string
          note?: string | null
          status: string
          subject_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          note?: string | null
          status?: string
          subject_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_records_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "attendance_subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_subjects: {
        Row: {
          code: string | null
          created_at: string
          id: string
          name: string
          target_percent: number
          updated_at: string
          user_id: string
        }
        Insert: {
          code?: string | null
          created_at?: string
          id?: string
          name: string
          target_percent?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          code?: string | null
          created_at?: string
          id?: string
          name?: string
          target_percent?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      backlog_reminders: {
        Row: {
          backlog_id: string
          id: string
          milestone: string
          sent_at: string
          user_id: string
        }
        Insert: {
          backlog_id: string
          id?: string
          milestone: string
          sent_at?: string
          user_id: string
        }
        Update: {
          backlog_id?: string
          id?: string
          milestone?: string
          sent_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "backlog_reminders_backlog_id_fkey"
            columns: ["backlog_id"]
            isOneToOne: false
            referencedRelation: "backlogs"
            referencedColumns: ["id"]
          },
        ]
      }
      backlogs: {
        Row: {
          created_at: string
          exam_date: string | null
          id: string
          semester_label: string
          status: string
          subject_id: string | null
          subject_name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          exam_date?: string | null
          id?: string
          semester_label: string
          status?: string
          subject_id?: string | null
          subject_name: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          exam_date?: string | null
          id?: string
          semester_label?: string
          status?: string
          subject_id?: string | null
          subject_name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "backlogs_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
        ]
      }
      colleges: {
        Row: {
          academic_status: string | null
          address: string | null
          aicte_approved: boolean | null
          city: string | null
          code: string | null
          college_type: string | null
          cover_url: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          email: string | null
          established_year: number | null
          id: string
          is_independent: boolean
          is_verified: boolean | null
          logo_url: string | null
          naac_grade: string | null
          name: string
          nirf_rank: number | null
          ownership: string | null
          phone: string | null
          pincode: string | null
          short_name: string | null
          slug: string
          state: string | null
          status: string | null
          ugc_approved: boolean | null
          university_id: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          academic_status?: string | null
          address?: string | null
          aicte_approved?: boolean | null
          city?: string | null
          code?: string | null
          college_type?: string | null
          cover_url?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          email?: string | null
          established_year?: number | null
          id?: string
          is_independent?: boolean
          is_verified?: boolean | null
          logo_url?: string | null
          naac_grade?: string | null
          name: string
          nirf_rank?: number | null
          ownership?: string | null
          phone?: string | null
          pincode?: string | null
          short_name?: string | null
          slug: string
          state?: string | null
          status?: string | null
          ugc_approved?: boolean | null
          university_id?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          academic_status?: string | null
          address?: string | null
          aicte_approved?: boolean | null
          city?: string | null
          code?: string | null
          college_type?: string | null
          cover_url?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          email?: string | null
          established_year?: number | null
          id?: string
          is_independent?: boolean
          is_verified?: boolean | null
          logo_url?: string | null
          naac_grade?: string | null
          name?: string
          nirf_rank?: number | null
          ownership?: string | null
          phone?: string | null
          pincode?: string | null
          short_name?: string | null
          slug?: string
          state?: string | null
          status?: string | null
          ugc_approved?: boolean | null
          university_id?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "colleges_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      departments: {
        Row: {
          code: string | null
          college_id: string | null
          created_at: string
          deleted_at: string | null
          id: string
          name: string
          short_name: string | null
          status: string
          university_id: string
          updated_at: string
        }
        Insert: {
          code?: string | null
          college_id?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          name: string
          short_name?: string | null
          status?: string
          university_id: string
          updated_at?: string
        }
        Update: {
          code?: string | null
          college_id?: string | null
          created_at?: string
          deleted_at?: string | null
          id?: string
          name?: string
          short_name?: string | null
          status?: string
          university_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "departments_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "departments_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      download_history: {
        Row: {
          college_id: string | null
          department_id: string | null
          downloaded_at: string | null
          file_url: string
          id: string
          resource_id: string
          resource_type: string
          title: string
          university_id: string | null
          user_id: string
        }
        Insert: {
          college_id?: string | null
          department_id?: string | null
          downloaded_at?: string | null
          file_url: string
          id?: string
          resource_id: string
          resource_type: string
          title: string
          university_id?: string | null
          user_id: string
        }
        Update: {
          college_id?: string | null
          department_id?: string | null
          downloaded_at?: string | null
          file_url?: string
          id?: string
          resource_id?: string
          resource_type?: string
          title?: string
          university_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "download_history_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "download_history_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "download_history_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "download_history_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      downloads: {
        Row: {
          category: string | null
          college_id: string | null
          created_at: string
          department_id: string | null
          description: string | null
          file_size: number | null
          file_url: string
          id: string
          title: string
          university_id: string
          updated_at: string
          uploader_id: string
        }
        Insert: {
          category?: string | null
          college_id?: string | null
          created_at?: string
          department_id?: string | null
          description?: string | null
          file_size?: number | null
          file_url: string
          id?: string
          title: string
          university_id: string
          updated_at?: string
          uploader_id: string
        }
        Update: {
          category?: string | null
          college_id?: string | null
          created_at?: string
          department_id?: string | null
          description?: string | null
          file_size?: number | null
          file_url?: string
          id?: string
          title?: string
          university_id?: string
          updated_at?: string
          uploader_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "downloads_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "downloads_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "downloads_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          about: string | null
          college_id: string | null
          created_at: string
          created_by: string
          department_id: string | null
          ends_at: string | null
          event_url: string | null
          id: string
          location: string | null
          poster_url: string | null
          registration_url: string | null
          starts_at: string | null
          title: string
          university_id: string | null
          updated_at: string
        }
        Insert: {
          about?: string | null
          college_id?: string | null
          created_at?: string
          created_by: string
          department_id?: string | null
          ends_at?: string | null
          event_url?: string | null
          id?: string
          location?: string | null
          poster_url?: string | null
          registration_url?: string | null
          starts_at?: string | null
          title: string
          university_id?: string | null
          updated_at?: string
        }
        Update: {
          about?: string | null
          college_id?: string | null
          created_at?: string
          created_by?: string
          department_id?: string | null
          ends_at?: string | null
          event_url?: string | null
          id?: string
          location?: string | null
          poster_url?: string | null
          registration_url?: string | null
          starts_at?: string | null
          title?: string
          university_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "events_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      exam_routines: {
        Row: {
          college_id: string | null
          created_at: string
          department_id: string
          end_date: string | null
          id: string
          payload: Json
          semester_id: string | null
          start_date: string | null
          title: string
          university_id: string
          updated_at: string
          uploader_id: string
        }
        Insert: {
          college_id?: string | null
          created_at?: string
          department_id: string
          end_date?: string | null
          id?: string
          payload?: Json
          semester_id?: string | null
          start_date?: string | null
          title: string
          university_id: string
          updated_at?: string
          uploader_id: string
        }
        Update: {
          college_id?: string | null
          created_at?: string
          department_id?: string
          end_date?: string | null
          id?: string
          payload?: Json
          semester_id?: string | null
          start_date?: string | null
          title?: string
          university_id?: string
          updated_at?: string
          uploader_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "exam_routines_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_routines_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_routines_semester_id_fkey"
            columns: ["semester_id"]
            isOneToOne: false
            referencedRelation: "semesters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "exam_routines_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      internships: {
        Row: {
          apply_url: string | null
          company: string
          created_at: string
          deadline: string | null
          description: string | null
          id: string
          location: string | null
          posted_by: string
          stipend: string | null
          title: string
          university_id: string
          updated_at: string
        }
        Insert: {
          apply_url?: string | null
          company: string
          created_at?: string
          deadline?: string | null
          description?: string | null
          id?: string
          location?: string | null
          posted_by: string
          stipend?: string | null
          title: string
          university_id: string
          updated_at?: string
        }
        Update: {
          apply_url?: string | null
          company?: string
          created_at?: string
          deadline?: string | null
          description?: string | null
          id?: string
          location?: string | null
          posted_by?: string
          stipend?: string | null
          title?: string
          university_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "internships_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      internship_listings: {
        Row: InternshipListingRow
        Insert: Omit<
          Partial<InternshipListingRow>,
          | "title"
          | "organisation_name"
          | "description"
          | "category"
          | "application_url"
          | "source_url"
          | "application_deadline"
        > & {
          title: string
          organisation_name: string
          description: string
          category: string
          application_url: string
          source_url: string
          application_deadline: string
        }
        Update: Partial<InternshipListingRow>
        Relationships: [
          {
            foreignKeyName: "internship_listings_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "internship_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      internship_sources: {
        Row: InternshipSourceRow
        Insert: Omit<Partial<InternshipSourceRow>, "name" | "website_url"> & {
          name: string
          website_url: string
        }
        Update: Partial<InternshipSourceRow>
        Relationships: []
      }
      apprenticeship_listings: {
        Row: ApprenticeshipListingRow
        Insert: Omit<
          Partial<ApprenticeshipListingRow>,
          | "title"
          | "organisation_name"
          | "description"
          | "application_url"
          | "source_url"
          | "application_deadline"
        > & {
          title: string
          organisation_name: string
          description: string
          application_url: string
          source_url: string
          application_deadline: string
        }
        Update: Partial<ApprenticeshipListingRow>
        Relationships: [
          {
            foreignKeyName: "apprenticeship_listings_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "internship_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      internship_admin_activity: {
        Row: {
          id: string
          admin_user_id: string | null
          action: string
          entity_type: string
          entity_id: string | null
          listing_id: string | null
          details: Json
          created_at: string
        }
        Insert: {
          id?: string
          admin_user_id?: string | null
          action: string
          entity_type: string
          entity_id?: string | null
          listing_id?: string | null
          details?: Json
          created_at?: string
        }
        Update: {
          id?: string
          admin_user_id?: string | null
          action?: string
          entity_type?: string
          entity_id?: string | null
          listing_id?: string | null
          details?: Json
          created_at?: string
        }
        Relationships: []
      }
      internship_cleanup_runs: {
        Row: {
          id: string
          deleted_count: number
          executed_at: string
        }
        Insert: {
          id?: string
          deleted_count?: number
          executed_at?: string
        }
        Update: {
          id?: string
          deleted_count?: number
          executed_at?: string
        }
        Relationships: []
      }
      lost_found: {
        Row: {
          contact: string | null
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          location: string | null
          reporter_id: string
          status: string
          title: string
          type: string
          university_id: string
          updated_at: string
        }
        Insert: {
          contact?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          location?: string | null
          reporter_id: string
          status?: string
          title: string
          type: string
          university_id: string
          updated_at?: string
        }
        Update: {
          contact?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          location?: string | null
          reporter_id?: string
          status?: string
          title?: string
          type?: string
          university_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lost_found_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_items: {
        Row: {
          category: string | null
          condition: string | null
          contact: string | null
          created_at: string
          description: string | null
          id: string
          images: string[]
          price: number
          seller_id: string
          status: string
          title: string
          university_id: string
          updated_at: string
        }
        Insert: {
          category?: string | null
          condition?: string | null
          contact?: string | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[]
          price?: number
          seller_id: string
          status?: string
          title: string
          university_id: string
          updated_at?: string
        }
        Update: {
          category?: string | null
          condition?: string | null
          contact?: string | null
          created_at?: string
          description?: string | null
          id?: string
          images?: string[]
          price?: number
          seller_id?: string
          status?: string
          title?: string
          university_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_items_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      notes: {
        Row: {
          college_id: string | null
          created_at: string
          department_id: string
          description: string | null
          id: string
          is_free: boolean
          pdf_url: string | null
          semester_id: string
          subject_id: string
          title: string
          university_id: string
          updated_at: string
          uploader_id: string
        }
        Insert: {
          college_id?: string | null
          created_at?: string
          department_id: string
          description?: string | null
          id?: string
          is_free?: boolean
          pdf_url?: string | null
          semester_id: string
          subject_id: string
          title: string
          university_id: string
          updated_at?: string
          uploader_id: string
        }
        Update: {
          college_id?: string | null
          created_at?: string
          department_id?: string
          description?: string | null
          id?: string
          is_free?: boolean
          pdf_url?: string | null
          semester_id?: string
          subject_id?: string
          title?: string
          university_id?: string
          updated_at?: string
          uploader_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notes_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_semester_id_fkey"
            columns: ["semester_id"]
            isOneToOne: false
            referencedRelation: "semesters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notes_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string | null
          college_id: string | null
          created_at: string
          id: string
          read_at: string | null
          title: string
          university_id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          body?: string | null
          college_id?: string | null
          created_at?: string
          id?: string
          read_at?: string | null
          title: string
          university_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          body?: string | null
          college_id?: string | null
          created_at?: string
          id?: string
          read_at?: string | null
          title?: string
          university_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          college_id: string | null
          created_at: string
          department_id: string | null
          email: string | null
          full_name: string | null
          phone: string | null
          roll_number: string | null
          semester_id: string | null
          university_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          college_id?: string | null
          created_at?: string
          department_id?: string | null
          email?: string | null
          full_name?: string | null
          phone?: string | null
          roll_number?: string | null
          semester_id?: string | null
          university_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          college_id?: string | null
          created_at?: string
          department_id?: string | null
          email?: string | null
          full_name?: string | null
          phone?: string | null
          roll_number?: string | null
          semester_id?: string | null
          university_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_semester_id_fkey"
            columns: ["semester_id"]
            isOneToOne: false
            referencedRelation: "semesters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          cover_url: string | null
          created_at: string
          demo_url: string | null
          department_id: string | null
          description: string | null
          github_url: string | null
          id: string
          owner_id: string
          tech_stack: string[]
          title: string
          university_id: string
          updated_at: string
        }
        Insert: {
          cover_url?: string | null
          created_at?: string
          demo_url?: string | null
          department_id?: string | null
          description?: string | null
          github_url?: string | null
          id?: string
          owner_id: string
          tech_stack?: string[]
          title: string
          university_id: string
          updated_at?: string
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          demo_url?: string | null
          department_id?: string | null
          description?: string | null
          github_url?: string | null
          id?: string
          owner_id?: string
          tech_stack?: string[]
          title?: string
          university_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      pyqs: {
        Row: {
          college_id: string | null
          created_at: string
          department_id: string
          id: string
          pdf_url: string | null
          semester_id: string
          subject_id: string
          university_id: string
          updated_at: string
          uploader_id: string
          year: number
        }
        Insert: {
          college_id?: string | null
          created_at?: string
          department_id: string
          id?: string
          pdf_url?: string | null
          semester_id: string
          subject_id: string
          university_id: string
          updated_at?: string
          uploader_id: string
          year: number
        }
        Update: {
          college_id?: string | null
          created_at?: string
          department_id?: string
          id?: string
          pdf_url?: string | null
          semester_id?: string
          subject_id?: string
          university_id?: string
          updated_at?: string
          uploader_id?: string
          year?: number
        }
        Relationships: [
          {
            foreignKeyName: "pyqs_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pyqs_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pyqs_semester_id_fkey"
            columns: ["semester_id"]
            isOneToOne: false
            referencedRelation: "semesters"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pyqs_subject_id_fkey"
            columns: ["subject_id"]
            isOneToOne: false
            referencedRelation: "subjects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pyqs_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      role_assignments: {
        Row: {
          college_id: string | null
          created_at: string
          department_id: string | null
          granted_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          university_id: string | null
          user_id: string
        }
        Insert: {
          college_id?: string | null
          created_at?: string
          department_id?: string | null
          granted_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          university_id?: string | null
          user_id: string
        }
        Update: {
          college_id?: string | null
          created_at?: string
          department_id?: string | null
          granted_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          university_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "role_assignments_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "role_assignments_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "role_assignments_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      semesters: {
        Row: {
          created_at: string
          deleted_at: string | null
          department_id: string
          id: string
          number: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          deleted_at?: string | null
          department_id: string
          id?: string
          number: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          deleted_at?: string | null
          department_id?: string
          id?: string
          number?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "semesters_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
        ]
      }
      subjects: {
        Row: {
          code: string | null
          college_id: string | null
          created_at: string
          deleted_at: string | null
          department_id: string
          id: string
          name: string
          semester_id: string
          updated_at: string
        }
        Insert: {
          code?: string | null
          college_id?: string | null
          created_at?: string
          deleted_at?: string | null
          department_id: string
          id?: string
          name: string
          semester_id: string
          updated_at?: string
        }
        Update: {
          code?: string | null
          college_id?: string | null
          created_at?: string
          deleted_at?: string | null
          department_id?: string
          id?: string
          name?: string
          semester_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "subjects_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subjects_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subjects_semester_id_fkey"
            columns: ["semester_id"]
            isOneToOne: false
            referencedRelation: "semesters"
            referencedColumns: ["id"]
          },
        ]
      }
      universities: {
        Row: {
          address: string | null
          city: string | null
          cover_url: string | null
          created_at: string
          deleted_at: string | null
          description: string | null
          email: string | null
          id: string
          institution_type: string | null
          is_verified: boolean | null
          logo_url: string | null
          name: string
          phone: string | null
          short_name: string | null
          slug: string
          state: string | null
          status: string | null
          updated_at: string
          website: string | null
        }
        Insert: {
          address?: string | null
          city?: string | null
          cover_url?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          email?: string | null
          id?: string
          institution_type?: string | null
          is_verified?: boolean | null
          logo_url?: string | null
          name: string
          phone?: string | null
          short_name?: string | null
          slug: string
          state?: string | null
          status?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          city?: string | null
          cover_url?: string | null
          created_at?: string
          deleted_at?: string | null
          description?: string | null
          email?: string | null
          id?: string
          institution_type?: string | null
          is_verified?: boolean | null
          logo_url?: string | null
          name?: string
          phone?: string | null
          short_name?: string | null
          slug?: string
          state?: string | null
          status?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: []
      }
      university_links: {
        Row: {
          added_by: string | null
          category: string
          college_id: string | null
          created_at: string
          description: string | null
          icon: string | null
          id: string
          title: string
          university_id: string
          updated_at: string
          url: string
        }
        Insert: {
          added_by?: string | null
          category?: string
          college_id?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          title: string
          university_id: string
          updated_at?: string
          url: string
        }
        Update: {
          added_by?: string | null
          category?: string
          college_id?: string | null
          created_at?: string
          description?: string | null
          icon?: string | null
          id?: string
          title?: string
          university_id?: string
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "university_links_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "university_links_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          college_id: string | null
          created_at: string
          department_id: string | null
          id: string
          is_active: boolean
          role: Database["public"]["Enums"]["app_role"]
          university_id: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          college_id?: string | null
          created_at?: string
          department_id?: string | null
          id?: string
          is_active?: boolean
          role: Database["public"]["Enums"]["app_role"]
          university_id?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          college_id?: string | null
          created_at?: string
          department_id?: string | null
          id?: string
          is_active?: boolean
          role?: Database["public"]["Enums"]["app_role"]
          university_id?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_roles_college_id_fkey"
            columns: ["college_id"]
            isOneToOne: false
            referencedRelation: "colleges"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_department_id_fkey"
            columns: ["department_id"]
            isOneToOne: false
            referencedRelation: "departments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_roles_university_id_fkey"
            columns: ["university_id"]
            isOneToOne: false
            referencedRelation: "universities"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      current_college_id: { Args: never; Returns: string }
      current_department_id: { Args: never; Returns: string }
      current_university_id: { Args: never; Returns: string }
      has_college_admin_scope: {
        Args: { _college_id: string; _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_scoped_role: {
        Args: {
          _department: string
          _role: Database["public"]["Enums"]["app_role"]
          _university: string
          _user_id: string
        }
        Returns: boolean
      }
      search_managed_internships: {
        Args: {
          p_search?: string | null
          p_category?: string | null
          p_stream?: string | null
          p_location?: string | null
          p_state?: string | null
          p_city?: string | null
          p_work_mode?: string | null
          p_stipend_type?: string | null
          p_min_stipend?: number | null
          p_max_stipend?: number | null
          p_duration?: string | null
          p_deadline_within_days?: number | null
        }
        Returns: InternshipListingRow[]
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "student"
        | "dept_moderator"
        | "university_admin"
        | "content_contributor"
        | "college_admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: [
        "admin",
        "student",
        "dept_moderator",
        "university_admin",
        "content_contributor",
        "college_admin",
      ],
    },
  },
} as const
