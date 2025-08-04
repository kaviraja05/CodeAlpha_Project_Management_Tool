'use client'

import { useState } from 'react'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { Database } from '@/types/database'
import Badge from '@/components/ui/Badge'
import TaskDetailModal from '@/components/task/TaskDetailModal'
import {
  CalendarIcon,
  ChatBubbleLeftIcon,
  PaperClipIcon
} from '@heroicons/react/24/outline'
import clsx from 'clsx'

type Task = Database['public']['Tables']['tasks']['Row'] & {
  assignee: Database['public']['Tables']['profiles']['Row'] | null
  created_by_profile: Database['public']['Tables']['profiles']['Row']
  projects?: Database['public']['Tables']['projects']['Row']
}

interface TaskCardProps {
  task: Task
  isDragging?: boolean
  onTaskUpdate?: () => void
}

export default function TaskCard({ task, isDragging, onTaskUpdate }: TaskCardProps) {
  const [showDetailModal, setShowDetailModal] = useState(false)
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging: isSortableDragging,
  } = useSortable({ id: task.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'danger'
      case 'high':
        return 'warning'
      case 'medium':
        return 'primary'
      case 'low':
        return 'default'
      default:
        return 'default'
    }
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    })
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setShowDetailModal(true)
  }

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        onClick={handleClick}
        className={clsx(
          'bg-white rounded-lg border border-gray-200 p-4 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow duration-200',
          (isDragging || isSortableDragging) && 'opacity-50 shadow-lg'
        )}
      >
      <div className="space-y-3">
        {/* Priority Badge */}
        <div className="flex items-start justify-between">
          <Badge variant={getPriorityColor(task.priority)} size="sm">
            {task.priority}
          </Badge>
        </div>

        {/* Task Title */}
        <h4 className="font-medium text-gray-900 line-clamp-2">
          {task.title}
        </h4>

        {/* Task Description */}
        {task.description && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {task.description}
          </p>
        )}

        {/* Task Meta */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-3">
            {task.due_date && (
              <div className="flex items-center">
                <CalendarIcon className="h-3 w-3 mr-1" />
                <span>{formatDate(task.due_date)}</span>
              </div>
            )}
            <div className="flex items-center">
              <ChatBubbleLeftIcon className="h-3 w-3 mr-1" />
              <span>0</span>
            </div>
            <div className="flex items-center">
              <PaperClipIcon className="h-3 w-3 mr-1" />
              <span>0</span>
            </div>
          </div>
        </div>

        {/* Assignee */}
        {task.assignee && (
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="h-6 w-6 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-medium">
                {(task.assignee.full_name || task.assignee.email).charAt(0).toUpperCase()}
              </div>
              <span className="ml-2 text-xs text-gray-600 truncate">
                {task.assignee.full_name || task.assignee.email}
              </span>
            </div>
          </div>
        )}
      </div>
      </div>

      <TaskDetailModal
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        task={task as any}
        onTaskUpdate={onTaskUpdate || (() => {})}
      />
    </>
  )
}
