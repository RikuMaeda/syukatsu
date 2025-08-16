import api from './auth'
import type { 
  ApiResponse, 
  PaginatedResponse, 
  Company, 
  UserCompany 
} from '@/types/api'

// 企業API
export const companiesApi = {
  // 企業一覧取得
  getCompanies: async (params?: {
    page?: number
    per_page?: number
    search?: string
    industry?: string
    employee_count?: string
    location?: string
    sort_by?: string
    sort_order?: 'asc' | 'desc'
  }): Promise<PaginatedResponse<Company>> => {
    const response = await api.get('/companies', { params })
    return response.data
  },

  // 企業詳細取得
  getCompany: async (id: number): Promise<ApiResponse<Company>> => {
    const response = await api.get(`/companies/${id}`)
    return response.data
  },

  // 企業作成
  createCompany: async (data: {
    name: string
    industry?: string
    website?: string
    description?: string
    logo_url?: string
    employee_count?: string
    location?: string
  }): Promise<ApiResponse<Company>> => {
    const response = await api.post('/companies', data)
    return response.data
  },

  // 企業更新
  updateCompany: async (id: number, data: Partial<{
    name: string
    industry?: string
    website?: string
    description?: string
    logo_url?: string
    employee_count?: string
    location?: string
  }>): Promise<ApiResponse<Company>> => {
    const response = await api.put(`/companies/${id}`, data)
    return response.data
  },

  // 企業削除
  deleteCompany: async (id: number): Promise<ApiResponse> => {
    const response = await api.delete(`/companies/${id}`)
    return response.data
  },

  // 業界一覧取得
  getIndustries: async (): Promise<ApiResponse<string[]>> => {
    const response = await api.get('/companies-industries')
    return response.data
  },

  // 従業員数一覧取得
  getEmployeeCounts: async (): Promise<ApiResponse<string[]>> => {
    const response = await api.get('/companies-employee-counts')
    return response.data
  },
}

// ユーザー企業管理API
export const userCompaniesApi = {
  // ユーザー企業一覧取得
  getUserCompanies: async (params?: {
    page?: number
    per_page?: number
    rank?: string
    status?: string
    tag?: string
    search?: string
    sort_by?: string
    sort_order?: 'asc' | 'desc'
  }): Promise<PaginatedResponse<UserCompany>> => {
    const response = await api.get('/user-companies', { params })
    return response.data
  },

  // ユーザー企業詳細取得
  getUserCompany: async (id: number): Promise<ApiResponse<UserCompany>> => {
    const response = await api.get(`/user-companies/${id}`)
    return response.data
  },

  // ユーザー企業追加
  createUserCompany: async (data: {
    company_id: number
    rank: 'S' | 'A' | 'B' | 'C'
    status: string
    tags?: string[]
    mypage_url?: string
    mypage_id?: string
    mypage_password?: string
    notes?: string
    applied_at?: string
  }): Promise<ApiResponse<UserCompany>> => {
    const response = await api.post('/user-companies', data)
    return response.data
  },

  // ユーザー企業更新
  updateUserCompany: async (id: number, data: Partial<{
    rank: 'S' | 'A' | 'B' | 'C'
    status: string
    tags?: string[]
    mypage_url?: string
    mypage_id?: string
    mypage_password?: string
    notes?: string
    applied_at?: string
  }>): Promise<ApiResponse<UserCompany>> => {
    const response = await api.put(`/user-companies/${id}`, data)
    return response.data
  },

  // ユーザー企業削除
  deleteUserCompany: async (id: number): Promise<ApiResponse> => {
    const response = await api.delete(`/user-companies/${id}`)
    return response.data
  },

  // 統計情報取得
  getStats: async (): Promise<ApiResponse<{
    total: number
    by_rank: Record<string, number>
    by_status: Record<string, number>
  }>> => {
    const response = await api.get('/user-companies-stats')
    return response.data
  },
}