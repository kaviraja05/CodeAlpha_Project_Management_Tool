'use client'

import { useDroppable } from '@dnd-kit/core'
import { Database } from '@/types/database'
import TaskCard from './TaskCard'
import Button from '@/components/ui/Button'
import { PlusIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'

type Task = Database['public']['Tables']['tasks']['Row'] & {
  assignee: Database['public']['Tables']['profiles']['Row'] | null
  created_by_profile: Database['public']['Tables']['profiles']['Row']
}

interface BoardColumnProps {
  id: string
  title: string
  color: string
  tasks: Task[]
  onCreateTask: () => void
}

export default function BoardColumn({ id, title, color, tasks, onCreateTask }: BoardColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  })

  return (
    <div className="flex flex-col h-full">
      <div className={clsx('rounded-lg p-3 mb-4', color)}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <span className="bg-white text-gray-600 text-sm px-2 py-1 rounded-full">
            {tasks.length}
          </span>
        </div>
      </div>

      <div
        ref={setNodeRef}
        className={clsx(
          'flex-1 space-y-3 p-2 rounded-lg transition-colors duration-200',
          isOver ? 'bg-primary-50 border-2 border-primary-200 border-dashed' : 'bg-gray-50'
        )}
      >
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}

        <Button
          variant="ghost"
          className="w-full justify-start text-gray-600 hover:text-gray-900 border-2 border-dashed border-gray-300 hover:border-gray-400"
          onClick={onCreateTask}
        >
          <PlusIcon className="h-4 w-4 mr-2" />
          Add task
        </Button>
      </div>
    </div>
  )
}
