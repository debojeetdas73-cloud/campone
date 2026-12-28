export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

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
