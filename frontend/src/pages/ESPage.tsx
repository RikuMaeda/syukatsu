import { Card } from '@/components/ui'

const ESPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-normal text-primary-700">ES管理</h1>
        <p className="text-muted mt-1">
          エントリーシートとテンプレートの管理
        </p>
      </div>

      <Card>
        <Card.Body>
          <div className="text-center py-12">
            <p className="text-muted">
              ES管理機能は実装中です
            </p>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default ESPage