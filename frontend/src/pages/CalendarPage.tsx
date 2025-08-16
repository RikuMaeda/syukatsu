import { Card } from '@/components/ui'

const CalendarPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-normal text-primary-700">カレンダー</h1>
        <p className="text-muted mt-1">
          面接やイベントのスケジュール管理
        </p>
      </div>

      <Card>
        <Card.Body>
          <div className="text-center py-12">
            <p className="text-muted">
              カレンダー機能は実装中です
            </p>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default CalendarPage