import { clsx } from 'clsx'
import type { CompanyRank, CompanyStatus } from '@/types/api'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'rank' | 'status' | 'default'
  rank?: CompanyRank
  status?: CompanyStatus
  className?: string
}

const getRankStyles = (rank: CompanyRank) => {
  switch (rank) {
    case 'S':
      return 'badge-rank-s'
    case 'A':
      return 'badge-rank-a'
    case 'B':
      return 'badge-rank-b'
    case 'C':
      return 'badge-rank-c'
    default:
      return 'badge-rank-c'
  }
}

const getStatusStyles = (status: CompanyStatus) => {
  switch (status) {
    case 'offer_received':
    case 'offer_accepted':
      return 'bg-green-100 border-green-400 text-green-700'
    case 'interview_1st':
    case 'interview_2nd':
    case 'interview_final':
      return 'bg-blue-100 border-blue-400 text-blue-700'
    case 'document_review':
    case 'entry_completed':
      return 'bg-yellow-100 border-yellow-400 text-yellow-700'
    case 'rejected':
    case 'withdrawn':
      return 'bg-red-100 border-red-400 text-red-700'
    case 'interested':
    case 'entry_planned':
      return 'bg-primary-100 border-primary-400 text-primary-700'
    default:
      return 'bg-primary-100 border-primary-400 text-primary-700'
  }
}

const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'default', 
  rank, 
  status, 
  className 
}) => {
  let variantStyles = ''

  if (variant === 'rank' && rank) {
    variantStyles = getRankStyles(rank)
  } else if (variant === 'status' && status) {
    variantStyles = getStatusStyles(status)
  } else {
    variantStyles = 'bg-primary-100 border-primary-300 text-primary-600'
  }

  return (
    <span
      className={clsx(
        'badge',
        variantStyles,
        className
      )}
    >
      {children}
    </span>
  )
}

export default Badge