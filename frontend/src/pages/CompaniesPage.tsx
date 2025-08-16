import { useEffect, useState } from 'react'
import { PlusIcon, SearchIcon, FilterIcon } from 'lucide-react'
import { useCompaniesStore } from '@/stores/companiesStore'
import { Button, Input, Select, Card, Table, Badge, LoadingSpinner } from '@/components/ui'
import type { UserCompany } from '@/types/api'

const CompaniesPage: React.FC = () => {
  const {
    userCompanies,
    userCompaniesLoading,
    userCompaniesError,
    filters,
    pagination,
    fetchUserCompanies,
    setFilters,
    clearFilters,
  } = useCompaniesStore()

  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    fetchUserCompanies()
  }, [fetchUserCompanies])

  const handleSearch = (search: string) => {
    setFilters({ search })
    fetchUserCompanies({ page: 1 })
  }

  const handleFilterChange = (key: string, value: string) => {
    setFilters({ [key]: value })
    fetchUserCompanies({ page: 1 })
  }

  const handlePageChange = (page: number) => {
    fetchUserCompanies({ page })
  }

  const handleClearFilters = () => {
    clearFilters()
    fetchUserCompanies({ page: 1 })
  }

  const rankOptions = [
    { value: '', label: '全ての志望度' },
    { value: 'S', label: 'Sランク' },
    { value: 'A', label: 'Aランク' },
    { value: 'B', label: 'Bランク' },
    { value: 'C', label: 'Cランク' },
  ]

  const statusOptions = [
    { value: '', label: '全ての選考状況' },
    { value: 'interested', label: '興味あり' },
    { value: 'entry_planned', label: 'エントリー予定' },
    { value: 'entry_completed', label: 'エントリー済み' },
    { value: 'document_review', label: '書類選考中' },
    { value: 'interview_1st', label: '一次面接' },
    { value: 'interview_2nd', label: '二次面接' },
    { value: 'interview_final', label: '最終面接' },
    { value: 'offer_received', label: '内定' },
    { value: 'offer_accepted', label: '内定承諾' },
    { value: 'rejected', label: '不合格' },
    { value: 'withdrawn', label: '辞退' },
  ]

  const getStatusLabel = (status: string) => {
    const option = statusOptions.find(opt => opt.value === status)
    return option?.label || status
  }

  if (userCompaniesLoading && userCompanies.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* ページヘッダー */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-normal text-primary-700">企業管理</h1>
          <p className="text-muted mt-1">
            志望企業の管理と選考進捗の追跡
          </p>
        </div>
        
        <Button>
          <PlusIcon className="mr-2 h-4 w-4" />
          企業を追加
        </Button>
      </div>

      {/* 検索・フィルター */}
      <Card>
        <Card.Body>
          <div className="space-y-4">
            {/* 検索バー */}
            <div className="flex gap-4">
              <div className="flex-1">
                <Input
                  placeholder="企業名で検索..."
                  value={filters.search}
                  onChange={(e) => handleSearch(e.target.value)}
                  leftIcon={<SearchIcon className="h-4 w-4" />}
                />
              </div>
              
              <Button
                variant="secondary"
                onClick={() => setShowFilters(!showFilters)}
              >
                <FilterIcon className="mr-2 h-4 w-4" />
                フィルター
              </Button>
            </div>

            {/* フィルター */}
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-soft">
                <Select
                  label="志望度"
                  options={rankOptions}
                  value={filters.rank}
                  onChange={(e) => handleFilterChange('rank', e.target.value)}
                />
                
                <Select
                  label="選考状況"
                  options={statusOptions}
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                />
                
                <div className="flex items-end">
                  <Button
                    variant="ghost"
                    onClick={handleClearFilters}
                    className="w-full"
                  >
                    フィルターをクリア
                  </Button>
                </div>
              </div>
            )}
          </div>
        </Card.Body>
      </Card>

      {/* エラー表示 */}
      {userCompaniesError && (
        <Card className="border-red-200 bg-red-50">
          <Card.Body>
            <p className="text-red-600">{userCompaniesError}</p>
          </Card.Body>
        </Card>
      )}

      {/* 企業一覧テーブル */}
      <Card>
        <Table>
          <Table.Header>
            <Table.Row>
              <Table.Cell header>企業名</Table.Cell>
              <Table.Cell header>業界</Table.Cell>
              <Table.Cell header>志望度</Table.Cell>
              <Table.Cell header>選考状況</Table.Cell>
              <Table.Cell header>タグ</Table.Cell>
              <Table.Cell header>エントリー日</Table.Cell>
              <Table.Cell header>アクション</Table.Cell>
            </Table.Row>
          </Table.Header>
          
          <Table.Body>
            {userCompanies.map((userCompany: UserCompany) => (
              <Table.Row key={userCompany.id}>
                <Table.Cell>
                  <div>
                    <p className="font-medium text-primary-700">
                      {userCompany.company?.name}
                    </p>
                    {userCompany.company?.location && (
                      <p className="text-sm text-muted">
                        {userCompany.company.location}
                      </p>
                    )}
                  </div>
                </Table.Cell>
                
                <Table.Cell>
                  <span className="text-sm text-muted">
                    {userCompany.company?.industry || '-'}
                  </span>
                </Table.Cell>
                
                <Table.Cell>
                  <Badge variant="rank" rank={userCompany.rank}>
                    {userCompany.rank}ランク
                  </Badge>
                </Table.Cell>
                
                <Table.Cell>
                  <Badge variant="status" status={userCompany.status}>
                    {getStatusLabel(userCompany.status)}
                  </Badge>
                </Table.Cell>
                
                <Table.Cell>
                  <div className="flex flex-wrap gap-1">
                    {userCompany.tags?.map((tag, index) => (
                      <Badge key={index}>{tag}</Badge>
                    ))}
                  </div>
                </Table.Cell>
                
                <Table.Cell>
                  <span className="text-sm text-muted">
                    {userCompany.applied_at 
                      ? new Date(userCompany.applied_at).toLocaleDateString('ja-JP')
                      : '-'
                    }
                  </span>
                </Table.Cell>
                
                <Table.Cell>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm">
                      詳細
                    </Button>
                    <Button variant="ghost" size="sm">
                      編集
                    </Button>
                  </div>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>

        {/* ローディング状態 */}
        {userCompaniesLoading && (
          <div className="flex items-center justify-center py-8">
            <LoadingSpinner />
          </div>
        )}

        {/* 空の状態 */}
        {!userCompaniesLoading && userCompanies.length === 0 && (
          <div className="text-center py-12">
            <BuildingIcon className="mx-auto h-12 w-12 text-primary-400" />
            <h3 className="mt-4 text-lg font-normal text-primary-700">
              企業が登録されていません
            </h3>
            <p className="mt-2 text-muted">
              最初の企業を追加して就活管理を始めましょう
            </p>
            <div className="mt-6">
              <Button>
                <PlusIcon className="mr-2 h-4 w-4" />
                企業を追加
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* ページネーション */}
      {pagination && pagination.last_page > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted">
            {pagination.total}件中 {((pagination.current_page - 1) * pagination.per_page) + 1}-
            {Math.min(pagination.current_page * pagination.per_page, pagination.total)}件を表示
          </p>
          
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              disabled={pagination.current_page === 1}
              onClick={() => handlePageChange(pagination.current_page - 1)}
            >
              前へ
            </Button>
            
            <Button
              variant="secondary"
              size="sm"
              disabled={pagination.current_page === pagination.last_page}
              onClick={() => handlePageChange(pagination.current_page + 1)}
            >
              次へ
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}

export default CompaniesPage