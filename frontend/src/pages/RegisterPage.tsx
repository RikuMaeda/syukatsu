import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuthStore } from '@/stores/authStore'
import { Button, Input, Card } from '@/components/ui'

const registerSchema = z.object({
  name: z.string().min(1, '名前を入力してください'),
  email: z.string().email('有効なメールアドレスを入力してください'),
  password: z.string().min(8, 'パスワードは8文字以上で入力してください'),
  passwordConfirmation: z.string(),
}).refine((data) => data.password === data.passwordConfirmation, {
  message: 'パスワードが一致しません',
  path: ['passwordConfirmation'],
})

type RegisterForm = z.infer<typeof registerSchema>

const RegisterPage: React.FC = () => {
  const { register: registerUser, isAuthenticated, isLoading } = useAuthStore()
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  })

  // 既にログイン済みの場合はホームにリダイレクト
  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  const onSubmit = async (data: RegisterForm) => {
    try {
      setError(null)
      await registerUser(
        data.name, 
        data.email, 
        data.password, 
        data.passwordConfirmation
      )
    } catch (err: any) {
      setError(
        err.response?.data?.message || 
        'アカウント作成に失敗しました。入力内容を確認してください。'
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
            新しいアカウントを作成してください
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
                label="名前"
                type="text"
                placeholder="山田太郎"
                error={errors.name?.message}
                {...register('name')}
              />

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
                placeholder="8文字以上のパスワード"
                error={errors.password?.message}
                helperText="8文字以上で入力してください"
                {...register('password')}
              />

              <Input
                label="パスワード確認"
                type="password"
                placeholder="パスワードを再入力"
                error={errors.passwordConfirmation?.message}
                {...register('passwordConfirmation')}
              />

              <Button
                type="submit"
                className="w-full"
                loading={isLoading}
                disabled={isLoading}
              >
                アカウントを作成
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted">
                既にアカウントをお持ちの方は{' '}
                <Link
                  to="/login"
                  className="text-primary-600 hover:text-primary-700 underline"
                >
                  ログイン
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

export default RegisterPage