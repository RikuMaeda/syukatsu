import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  BuildingIcon, 
  CalendarIcon, 
  CheckSquareIcon, 
  FileTextIcon,
  TrendingUpIcon,
  ClockIcon,
  AlertCircleIcon,
  PlusIcon
} from 'lucide-react'
import { useCompaniesStore } from '@/stores/companiesStore'
import { Card, Button, Badge, LoadingSpinner } from '@/components/ui'

const HomePage: React.FC = () => {
  const {
    userCompanies,
    stats,
    userCompaniesLoading,
    fetchUserCompanies,
    fetchStats,
  } = useCompaniesStore()

  useEffect(() => {
    fetchUserCompanies({ per_page: 5 }) // 最新5件のみ取得
    fetchStats()
  }, [fetchUserCompanies, fetchStats])

  const quickStats = [
    {
      title: '管理企業数',
      value: stats?.total || 0,
      icon: BuildingIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Sランク企業',
      value: stats?.by_rank?.S || 0,
      icon: TrendingUpIcon,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
    {
      title: '面接予定',
      value: (stats?.by_status?.interview_1st || 0) + 
             (stats?.by_status?.interview_2nd || 0) + 
             (stats?.by_status?.interview_final || 0),
      icon: CalendarIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: '内定獲得',
      value: (stats?.by_status?.offer_received || 0) + 
             (stats?.by_status?.offer_accepted || 0),
      icon: CheckSquareIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
  ]

  const getStatusLabel = (status: string) => {
    const statusLabels: Record<string, string> = {
      interested: '興味あり',
      entry_planned: 'エントリー予定',
      entry_completed: 'エントリー済み',
      document_review: '書類選考中',
      interview_1st: '一次面接',
      interview_2nd: '二次面接',
      interview_final: '最終面接',
      offer_received: '内定',
      offer_accepted: '内定承諾',
      rejected: '不合格',
      withdrawn: '辞退',
    }
    return statusLabels[status] || status
  }

  return (
    <div className="space-y-6">
      {/* ウェルカムセクション */}
      <div>
        <h1 className="text-2xl font-normal text-primary-700">
          ダッシュボード
        </h1>
        <p className="text-muted mt-1">
          就職活動の進捗を一目で確認
        </p>
      </div>

      {/* クイック統計 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index}>
              <Card.Body>
                <div className="flex items-center">
                  <div className={`p-3 rounded-sm ${stat.bgColor}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="ml-4">
                    <p className="text-2xl font-normal text-primary-700">
                      {stat.value}
                    </p>
                    <p className="text-sm text-muted">
                      {stat.title}
                    </p>
                  </div>
                </div>
              </Card.Body>
            </Card>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 最近の企業 */}
        <Card>
          <Card.Header>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-normal text-primary-700">
                最近追加した企業
              </h3>
              <Link to="/companies">
                <Button variant="ghost" size="sm">
                  すべて見る
                </Button>
              </Link>
            </div>
          </Card.Header>
          
          <Card.Body>
            {userCompaniesLoading ? (
              <div className="flex items-center justify-center py-8">
                <LoadingSpinner />
              </div>
            ) : userCompanies.length > 0 ? (
              <div className="space-y-4">
                {userCompanies.slice(0, 5).map((userCompany) => (
                  <div key={userCompany.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div>
                        <p className="font-medium text-primary-700">
                          {userCompany.company?.name}
                        </p>
                        <p className="text-sm text-muted">
                          {userCompany.company?.industry}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Badge variant="rank" rank={userCompany.rank}>
                        {userCompany.rank}
                      </Badge>
                      <Badge variant="status" status={userCompany.status}>
                        {getStatusLabel(userCompany.status)}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BuildingIcon className="mx-auto h-8 w-8 text-primary-400" />
                <p className="mt-2 text-sm text-muted">
                  まだ企業が追加されていません
                </p>
                <Link to="/companies" className="mt-3 inline-block">
                  <Button size="sm">
                    <PlusIcon className="mr-2 h-4 w-4" />
                    企業を追加
                  </Button>
                </Link>
              </div>
            )}
          </Card.Body>
        </Card>

        {/* 今日のタスク */}
        <Card>
          <Card.Header>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-normal text-primary-700">
                今日のタスク
              </h3>
              <Link to="/tasks">
                <Button variant="ghost" size="sm">
                  すべて見る
                </Button>
              </Link>
            </div>
          </Card.Header>
          
          <Card.Body>
            <div className="text-center py-8">
              <CheckSquareIcon className="mx-auto h-8 w-8 text-primary-400" />
              <p className="mt-2 text-sm text-muted">
                今日のタスクはありません
              </p>
              <Link to="/tasks" className="mt-3 inline-block">
                <Button size="sm">
                  <PlusIcon className="mr-2 h-4 w-4" />
                  タスクを追加
                </Button>
              </Link>
            </div>
          </Card.Body>
        </Card>

        {/* 今週の予定 */}
        <Card>
          <Card.Header>
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-normal text-primary-700">
                今週の予定
              </h3>
              <Link to="/calendar">
                <Button variant="ghost" size="sm">
                  カレンダーを見る
                </Button>
              </Link>
            </div>
          </Card.Header>
          
          <Card.Body>
            <div className="text-center py-8">
              <CalendarIcon className="mx-auto h-8 w-8 text-primary-400" />
              <p className="mt-2 text-sm text-muted">
                今週の予定はありません
              </p>
              <Link to="/calendar" className="mt-3 inline-block">
                <Button size="sm">
                  <PlusIcon className="mr-2 h-4 w-4" />
                  予定を追加
                </Button>
              </Link>
            </div>
          </Card.Body>
        </Card>

        {/* 進捗グラフ */}
        <Card>
          <Card.Header>
            <h3 className="text-lg font-normal text-primary-700">
              選考進捗
            </h3>
          </Card.Header>
          
          <Card.Body>
            {stats?.by_status ? (
              <div className="space-y-3">
                {Object.entries(stats.by_status).map(([status, count]) => (
                  <div key={status} className="flex items-center justify-between">
                    <span className="text-sm text-muted">
                      {getStatusLabel(status)}
                    </span>
                    <span className="text-sm font-medium text-primary-700">
                      {count}社
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <TrendingUpIcon className="mx-auto h-8 w-8 text-primary-400" />
                <p className="mt-2 text-sm text-muted">
                  データがありません
                </p>
              </div>
            )}
          </Card.Body>
        </Card>
      </div>

      {/* クイックアクション */}
      <Card>
        <Card.Header>
          <h3 className="text-lg font-normal text-primary-700">
            クイックアクション
          </h3>
        </Card.Header>
        
        <Card.Body>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link to="/companies">
              <Button variant="secondary" className="w-full h-20 flex-col">
                <BuildingIcon className="h-6 w-6 mb-2" />
                企業を追加
              </Button>
            </Link>
            
            <Link to="/calendar">
              <Button variant="secondary" className="w-full h-20 flex-col">
                <CalendarIcon className="h-6 w-6 mb-2" />
                予定を登録
              </Button>
            </Link>
            
            <Link to="/tasks">
              <Button variant="secondary" className="w-full h-20 flex-col">
                <CheckSquareIcon className="h-6 w-6 mb-2" />
                タスクを作成
              </Button>
            </Link>
            
            <Link to="/es">
              <Button variant="secondary" className="w-full h-20 flex-col">
                <FileTextIcon className="h-6 w-6 mb-2" />
                ESを作成
              </Button>
            </Link>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default HomePage