import { Outlet, Link, useLocation, Navigate } from 'react-router-dom'
import { 
  HomeIcon, 
  BuildingIcon, 
  CalendarIcon, 
  CheckSquareIcon, 
  FileTextIcon,
  LogOutIcon,
  UserIcon
} from 'lucide-react'
import { useAuthStore } from '@/stores/authStore'
import { Button } from '@/components/ui'

const Layout: React.FC = () => {
  const location = useLocation()
  const { user, isAuthenticated, logout } = useAuthStore()

  // 未認証の場合はログインページにリダイレクト
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const handleLogout = async () => {
    try {
      await logout()
    } catch (error) {
      console.error('Logout failed:', error)
    }
  }

  const navigation = [
    { name: 'ホーム', href: '/', icon: HomeIcon },
    { name: '企業管理', href: '/companies', icon: BuildingIcon },
    { name: 'カレンダー', href: '/calendar', icon: CalendarIcon },
    { name: 'タスク', href: '/tasks', icon: CheckSquareIcon },
    { name: 'ES管理', href: '/es', icon: FileTextIcon },
  ]

  return (
    <div className="min-h-screen bg-primary-50">
      {/* サイドバー */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-primary-200">
        {/* ロゴ・タイトル */}
        <div className="flex items-center justify-center h-16 px-4 border-b border-primary-200">
          <h1 className="text-lg font-normal text-primary-700">
            就活企業管理
          </h1>
        </div>

        {/* ナビゲーション */}
        <nav className="flex-1 px-4 py-6 space-y-1">
          {navigation.map((item) => {
            const isActive = location.pathname === item.href
            const Icon = item.icon

            return (
              <Link
                key={item.name}
                to={item.href}
                className={`group flex items-center px-3 py-2 text-sm font-normal rounded-sm transition-colors ${
                  isActive
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-primary-600 hover:bg-primary-50 hover:text-primary-700'
                }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* ユーザー情報・ログアウト */}
        <div className="border-t border-primary-200 p-4">
          <div className="flex items-center mb-3">
            <div className="flex-shrink-0">
              <UserIcon className="h-8 w-8 text-primary-500" />
            </div>
            <div className="ml-3">
              <p className="text-sm font-normal text-primary-700">
                {user?.name}
              </p>
              <p className="text-xs text-primary-500">
                {user?.email}
              </p>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="w-full justify-start"
          >
            <LogOutIcon className="mr-2 h-4 w-4" />
            ログアウト
          </Button>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="ml-64">
        {/* ヘッダー */}
        <header className="bg-white border-b border-primary-200 h-16 flex items-center justify-between px-6">
          <div>
            {/* パンくずリストやページタイトルをここに追加 */}
          </div>
          
          <div>
            {/* ヘッダーアクションをここに追加 */}
          </div>
        </header>

        {/* ページコンテンツ */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout