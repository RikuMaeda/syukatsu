import { ButtonHTMLAttributes, forwardRef } from 'react'
import { clsx } from 'clsx'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: React.ReactNode
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading = false, disabled, children, ...props }, ref) => {
    return (
      <button
        className={clsx(
          // ベーススタイル
          'inline-flex items-center justify-center font-normal transition-colors duration-200 ease-in-out',
          'focus:outline-none focus:ring-1 focus:ring-primary-400 focus:ring-offset-1',
          'disabled:opacity-50 disabled:pointer-events-none',
          
          // サイズ
          {
            'px-3 py-1.5 text-sm rounded-sm': size === 'sm',
            'px-4 py-2 text-base rounded-sm': size === 'md',
            'px-6 py-3 text-lg rounded-sm': size === 'lg',
          },
          
          // バリアント
          {
            'bg-primary-700 text-white hover:bg-primary-800': variant === 'primary',
            'bg-primary-50 text-primary-600 border border-primary-300 hover:bg-primary-100': variant === 'secondary',
            'bg-transparent text-primary-600 hover:bg-primary-100': variant === 'ghost',
            'bg-red-600 text-white hover:bg-red-700': variant === 'danger',
          },
          
          className
        )}
        disabled={disabled || loading}
        ref={ref}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button