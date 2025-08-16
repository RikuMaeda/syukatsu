import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuthStore } from '@/stores/authStore'
import { Button, Input, Card } from '@/components/ui'

const loginSchema = z.object({
  email: z.string().email('有効なメールアドレスを入力してください'),
  password: z.string().min(1, 'パスワードを入力してください'),
})

type LoginForm = z.infer<typeof loginSchema>

const LoginPage: React.FC = () => {
  const { login, isAuthenticated, isLoading } = useAuthStore()
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  })

  // 既にログイン済みの場合はホームにリダイレクト
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const onSubmit = async (data: LoginForm) => {
    try {
      setError(null)
      await login(data.email, data.password)
    } catch (err: any) {
      setError(
        err.response?.data?.message || 
        'ログインに失敗しました。メールアドレスとパスワードを確認してください。'
      )
    }
  }

  return (
    <div className="min-h-screen bg-primary-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-normal text-primary-700">
            就活企業管理アプリ
          </h1>
          <p className="mt-2 text-muted">
            アカウントにログインしてください
          </p>
        </div>

        <Card>
          <Card.Body>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-sm p-3">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              <Input
                label="メールアドレス"
                type="email"
                placeholder="your@email.com"
                error={errors.email?.message}
                {...register('email')}
              />

              <Input
                label="パスワード"
                type="password"
                placeholder="パスワードを入力"
                error={errors.password?.message}
                {...register('password')}
              />

              <Button
                type="submit"
                className="w-full"
                loading={isLoading}
                disabled={isLoading}
              >
                ログイン
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted">
                アカウントをお持ちでない方は{' '}
                <Link
                  to="/register"
                  className="text-primary-600 hover:text-primary-700 underline"
                >
                  新規登録
                </Link>
              </p>
            </div>
          </Card.Body>
        </Card>

        {/* フッター */}
        <div className="mt-8 text-center">
          <p className="text-xs text-muted">
            シンプルで効率的な就職活動管理ツール
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage