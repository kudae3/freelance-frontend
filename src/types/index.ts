// ─── Lookup Types ───────────────────────────────────────────────

export interface Category {
  id: number;
  name: string;
}

export interface Skill {
  id: number;
  name: string;
}

// ─── User-related Types ─────────────────────────────────────────

export interface Profile {
  id: number;
  display_name: string;
  avatar: string | null;
}

export interface FreelancerData {
  id: number;
  bio: string | null;
  experience_level: 'junior' | 'mid' | 'senior';
  urls: string[] | null;
  category: Category | null;
}

export interface ClientData {
  id: number;
  description: string | null;
  website: string | null;
  address: string | null;
}

export type UserRole = 'admin' | 'client' | 'freelancer';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  is_verified: boolean;
  profile: Profile | null;
  freelancer: FreelancerData | null;
  client: ClientData | null;
  skills: Skill[];
  created_at: string;
}

// ─── Project Types ──────────────────────────────────────────────

export interface Project {
  id: number;
  title: string;
  description: string;
  min_budget: string;
  max_budget: string;
  duration: number;
  status: string;
  contact_email: string | null;
  contact_phone: string | null;
  contact_note: string | null;
  category: Category | null;
  client: User | null;
  skills: Skill[];
  created_at: string;
  updated_at: string;
}

// ─── Pagination ─────────────────────────────────────────────────

export interface PaginationLink {
  url: string | null;
  label: string;
  active: boolean;
}

export interface PaginationMeta {
  current_page: number;
  from: number | null;
  last_page: number;
  path: string;
  per_page: number;
  to: number | null;
  total: number;
  links: PaginationLink[];
}

export interface PaginatedResponse<T> {
  data: T[];
  links: {
    first: string | null;
    last: string | null;
    prev: string | null;
    next: string | null;
  };
  meta: PaginationMeta;
}

// ─── Dashboard ──────────────────────────────────────────────────

export interface DashboardStats {
  total_projects: number;
  in_progress: number;
  completed: number;
  closed: number;
}

export interface DashboardResponse {
  stats: DashboardStats;
  projects: PaginatedResponse<Project>;
}

// ─── Auth Payloads ──────────────────────────────────────────────

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterFreelancerPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone?: string;
  display_name: string;
  bio?: string;
  experience_level: 'junior' | 'mid' | 'senior';
  category_id: number;
  urls?: string[];
  skill_ids?: number[];
}

export interface RegisterClientPayload {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
  phone?: string;
  display_name: string;
  description?: string;
  website?: string;
  address?: string;
}

export interface AuthResponse {
  message?: string;
  user: User;
  token: string;
}

// ─── Project Payloads ───────────────────────────────────────────

export interface CreateProjectPayload {
  title: string;
  description: string;
  category_id: number;
  min_budget: number;
  max_budget: number;
  duration: number;
  contact_email?: string;
  contact_phone?: string;
  contact_note?: string;
  skill_ids?: number[];
}

// ─── API Error ──────────────────────────────────────────────────

export interface ApiValidationError {
  message: string;
  errors: Record<string, string[]>;
}
