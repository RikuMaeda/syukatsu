import axios from 'axios'
import type { ApiResponse, AuthResponse, LoginForm, RegisterForm, User } from '@/types/api'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

// Axios インスタンス作成
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// リクエストインターセプター（認証トークン付与）
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// レスポンスインターセプター（認証エラー処理）
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth_token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// 認証API
export const authApi = {
  // ユーザー登録
  register: async (data: RegisterForm): Promise<ApiResponse<AuthResponse>> => {
    const response = await api.post('/auth/register', data)
    return response.data
  },

  // ログイン
  login: async (data: LoginForm): Promise<ApiResponse<AuthResponse>> => {
    const response = await api.post('/auth/login', data)
    return response.data
  },

  // ログアウト
  logout: async (): Promise<ApiResponse> => {
    const response = await api.post('/auth/logout')
    return response.data
  },

  // 全デバイスからログアウト
  logoutAll: async (): Promise<ApiResponse> => {
    const response = await api.post('/auth/logout-all')
    return response.data
  },

  // 認証ユーザー情報取得
  getUser: async (): Promise<ApiResponse<User>> => {
    const response = await api.get('/auth/user')
    return response.data
  },
}

// ヘルスチェック
export const healthCheck = async (): Promise<ApiResponse> => {
  const response = await api.get('/health')
  return response.data
}

export default api