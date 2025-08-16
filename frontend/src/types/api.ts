// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data: T
  message?: string
}

export interface ApiError {
  success: false
  error: {
    code: string
    message: string
    details?: any
  }
}

export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  }
}

// User Types
export interface User {
  id: number
  name: string
  email: string
  email_verified_at: string | null
  created_at: string
  updated_at: string
}

export interface AuthResponse {
  user: User
  token: string
}

// Form Types
export interface LoginForm {
  email: string
  password: string
}

export interface RegisterForm {
  name: string
  email: string
  password: string
  password_confirmation: string
}

// Company Types
export interface Company {
  id: number
  name: string
  industry: string | null
  website: string | null
  description: string | null
  logo_url: string | null
  employee_count: string | null
  location: string | null
  created_at: string
  updated_at: string
}

// User Company Types
export type CompanyRank = 'S' | 'A' | 'B' | 'C'
export type CompanyStatus = 
  | 'interested' 
  | 'entry_planned' 
  | 'entry_completed' 
  | 'document_review' 
  | 'interview_1st' 
  | 'interview_2nd' 
  | 'interview_final' 
  | 'offer_received' 
  | 'offer_accepted' 
  | 'rejected' 
  | 'withdrawn'

export interface UserCompany {
  id: number
  user_id: number
  company_id: number
  rank: CompanyRank
  status: CompanyStatus
  tags: string[] | null
  mypage_url: string | null
  mypage_id: string | null
  mypage_password: string | null
  notes: string | null
  applied_at: string | null
  created_at: string
  updated_at: string
  company?: Company
}

// Event Types
export type EventType = 
  | 'company_info' 
  | 'internship' 
  | 'interview' 
  | 'group_discussion' 
  | 'aptitude_test' 
  | 'es_deadline' 
  | 'result_announcement' 
  | 'other'

export type EventStatus = 'scheduled' | 'completed' | 'cancelled'
export type EventResult = 'passed' | 'failed' | 'pending' | 'not_applicable'

export interface Event {
  id: number
  user_id: number
  company_id: number | null
  user_company_id: number | null
  type: EventType
  title: string
  description: string | null
  start_datetime: string
  end_datetime: string | null
  location: string | null
  is_online: boolean
  meeting_url: string | null
  reminder_settings: any | null
  status: EventStatus
  result: EventResult | null
  notes: string | null
  created_at: string
  updated_at: string
  company?: Company
}

// Task Types
export type TaskPriority = 'high' | 'medium' | 'low'
export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled'

export interface Task {
  id: number
  user_id: number
  company_id: number | null
  user_company_id: number | null
  title: string
  description: string | null
  priority: TaskPriority
  status: TaskStatus
  due_date: string | null
  completed_at: string | null
  created_at: string
  updated_at: string
  company?: Company
}

// ES Template Types
export type EsTemplateType = 
  | 'motivation' 
  | 'self_pr' 
  | 'student_life' 
  | 'career_plan' 
  | 'strength' 
  | 'weakness' 
  | 'reason_choice' 
  | 'other'

export interface EsTemplate {
  id: number
  user_id: number
  type: EsTemplateType
  title: string
  content: string
  character_count: number
  is_default: boolean
  created_at: string
  updated_at: string
}

// ES Submission Types
export type EsSubmissionStatus = 'draft' | 'submitted' | 'passed' | 'failed'

export interface EsSubmission {
  id: number
  user_id: number
  company_id: number
  user_company_id: number
  template_id: number | null
  title: string
  content: string
  character_count: number
  status: EsSubmissionStatus
  submitted_at: string | null
  deadline: string | null
  created_at: string
  updated_at: string
  company?: Company
  template?: EsTemplate
}