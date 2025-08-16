import { Card } from '@/components/ui'

const TasksPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-normal text-primary-700">タスク管理</h1>
        <p className="text-muted mt-1">
          就活に関するタスクとTODOの管理
        </p>
      </div>

      <Card>
        <Card.Body>
          <div className="text-center py-12">
            <p className="text-muted">
              タスク管理機能は実装中です
            </p>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}

export default TasksPage