import { create } from 'zustand'
import type { Company, UserCompany } from '@/types/api'
import { companiesApi, userCompaniesApi } from '@/api/companies'

interface CompaniesState {
  // 企業管理
  companies: Company[]
  currentCompany: Company | null
  companiesLoading: boolean
  companiesError: string | null
  
  // ユーザー企業管理
  userCompanies: UserCompany[]
  currentUserCompany: UserCompany | null
  userCompaniesLoading: boolean
  userCompaniesError: string | null
  
  // 統計情報
  stats: {
    total: number
    by_rank: Record<string, number>
    by_status: Record<string, number>
  } | null
  
  // フィルター・検索
  filters: {
    search: string
    industry: string
    rank: string
    status: string
    tag: string
  }
  
  // ページネーション
  pagination: {
    current_page: number
    last_page: number
    per_page: number
    total: number
  } | null

  // Actions
  // 企業管理
  fetchCompanies: (params?: any) => Promise<void>
  fetchCompany: (id: number) => Promise<void>
  createCompany: (data: any) => Promise<void>
  updateCompany: (id: number, data: any) => Promise<void>
  deleteCompany: (id: number) => Promise<void>
  
  // ユーザー企業管理
  fetchUserCompanies: (params?: any) => Promise<void>
  fetchUserCompany: (id: number) => Promise<void>
  createUserCompany: (data: any) => Promise<void>
  updateUserCompany: (id: number, data: any) => Promise<void>
  deleteUserCompany: (id: number) => Promise<void>
  fetchStats: () => Promise<void>
  
  // フィルター・検索
  setFilters: (filters: Partial<CompaniesState['filters']>) => void
  clearFilters: () => void
  
  // エラーハンドリング
  clearErrors: () => void
}

export const useCompaniesStore = create<CompaniesState>((set, get) => ({
  // 初期状態
  companies: [],
  currentCompany: null,
  companiesLoading: false,
  companiesError: null,
  
  userCompanies: [],
  currentUserCompany: null,
  userCompaniesLoading: false,
  userCompaniesError: null,
  
  stats: null,
  
  filters: {
    search: '',
    industry: '',
    rank: '',
    status: '',
    tag: '',
  },
  
  pagination: null,

  // 企業管理アクション
  fetchCompanies: async (params = {}) => {
    set({ companiesLoading: true, companiesError: null })
    
    try {
      const response = await companiesApi.getCompanies({
        ...get().filters,
        ...params,
      })
      
      set({
        companies: response.data,
        pagination: response.meta,
        companiesLoading: false,
      })
    } catch (error: any) {
      set({
        companiesError: error.response?.data?.message || '企業一覧の取得に失敗しました',
        companiesLoading: false,
      })
    }
  },

  fetchCompany: async (id: number) => {
    set({ companiesLoading: true, companiesError: null })
    
    try {
      const response = await companiesApi.getCompany(id)
      set({
        currentCompany: response.data,
        companiesLoading: false,
      })
    } catch (error: any) {
      set({
        companiesError: error.response?.data?.message || '企業詳細の取得に失敗しました',
        companiesLoading: false,
      })
    }
  },

  createCompany: async (data: any) => {
    set({ companiesLoading: true, companiesError: null })
    
    try {
      const response = await companiesApi.createCompany(data)
      set((state) => ({
        companies: [response.data, ...state.companies],
        companiesLoading: false,
      }))
    } catch (error: any) {
      set({
        companiesError: error.response?.data?.message || '企業の作成に失敗しました',
        companiesLoading: false,
      })
      throw error
    }
  },

  updateCompany: async (id: number, data: any) => {
    set({ companiesLoading: true, companiesError: null })
    
    try {
      const response = await companiesApi.updateCompany(id, data)
      set((state) => ({
        companies: state.companies.map(company => 
          company.id === id ? response.data : company
        ),
        currentCompany: state.currentCompany?.id === id ? response.data : state.currentCompany,
        companiesLoading: false,
      }))
    } catch (error: any) {
      set({
        companiesError: error.response?.data?.message || '企業の更新に失敗しました',
        companiesLoading: false,
      })
      throw error
    }
  },

  deleteCompany: async (id: number) => {
    set({ companiesLoading: true, companiesError: null })
    
    try {
      await companiesApi.deleteCompany(id)
      set((state) => ({
        companies: state.companies.filter(company => company.id !== id),
        currentCompany: state.currentCompany?.id === id ? null : state.currentCompany,
        companiesLoading: false,
      }))
    } catch (error: any) {
      set({
        companiesError: error.response?.data?.message || '企業の削除に失敗しました',
        companiesLoading: false,
      })
      throw error
    }
  },

  // ユーザー企業管理アクション
  fetchUserCompanies: async (params = {}) => {
    set({ userCompaniesLoading: true, userCompaniesError: null })
    
    try {
      const response = await userCompaniesApi.getUserCompanies({
        ...get().filters,
        ...params,
      })
      
      set({
        userCompanies: response.data,
        pagination: response.meta,
        userCompaniesLoading: false,
      })
    } catch (error: any) {
      set({
        userCompaniesError: error.response?.data?.message || 'ユーザー企業一覧の取得に失敗しました',
        userCompaniesLoading: false,
      })
    }
  },

  fetchUserCompany: async (id: number) => {
    set({ userCompaniesLoading: true, userCompaniesError: null })
    
    try {
      const response = await userCompaniesApi.getUserCompany(id)
      set({
        currentUserCompany: response.data,
        userCompaniesLoading: false,
      })
    } catch (error: any) {
      set({
        userCompaniesError: error.response?.data?.message || 'ユーザー企業詳細の取得に失敗しました',
        userCompaniesLoading: false,
      })
    }
  },

  createUserCompany: async (data: any) => {
    set({ userCompaniesLoading: true, userCompaniesError: null })
    
    try {
      const response = await userCompaniesApi.createUserCompany(data)
      set((state) => ({
        userCompanies: [response.data, ...state.userCompanies],
        userCompaniesLoading: false,
      }))
      
      // 統計情報を更新
      get().fetchStats()
    } catch (error: any) {
      set({
        userCompaniesError: error.response?.data?.message || '企業の追加に失敗しました',
        userCompaniesLoading: false,
      })
      throw error
    }
  },

  updateUserCompany: async (id: number, data: any) => {
    set({ userCompaniesLoading: true, userCompaniesError: null })
    
    try {
      const response = await userCompaniesApi.updateUserCompany(id, data)
      set((state) => ({
        userCompanies: state.userCompanies.map(uc => 
          uc.id === id ? response.data : uc
        ),
        currentUserCompany: state.currentUserCompany?.id === id ? response.data : state.currentUserCompany,
        userCompaniesLoading: false,
      }))
      
      // 統計情報を更新
      get().fetchStats()
    } catch (error: any) {
      set({
        userCompaniesError: error.response?.data?.message || '企業情報の更新に失敗しました',
        userCompaniesLoading: false,
      })
      throw error
    }
  },

  deleteUserCompany: async (id: number) => {
    set({ userCompaniesLoading: true, userCompaniesError: null })
    
    try {
      await userCompaniesApi.deleteUserCompany(id)
      set((state) => ({
        userCompanies: state.userCompanies.filter(uc => uc.id !== id),
        currentUserCompany: state.currentUserCompany?.id === id ? null : state.currentUserCompany,
        userCompaniesLoading: false,
      }))
      
      // 統計情報を更新
      get().fetchStats()
    } catch (error: any) {
      set({
        userCompaniesError: error.response?.data?.message || '企業の削除に失敗しました',
        userCompaniesLoading: false,
      })
      throw error
    }
  },

  fetchStats: async () => {
    try {
      const response = await userCompaniesApi.getStats()
      set({ stats: response.data })
    } catch (error: any) {
      console.error('統計情報の取得に失敗しました:', error)
    }
  },

  // フィルター・検索アクション
  setFilters: (filters) => {
    set((state) => ({
      filters: { ...state.filters, ...filters }
    }))
  },

  clearFilters: () => {
    set({
      filters: {
        search: '',
        industry: '',
        rank: '',
        status: '',
        tag: '',
      }
    })
  },

  // エラーハンドリング
  clearErrors: () => {
    set({
      companiesError: null,
      userCompaniesError: null,
    })
  },
}))