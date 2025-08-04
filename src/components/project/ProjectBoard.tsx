'use client'

import { useState } from 'react'
import { DndContext, DragEndEvent, DragOverlay, DragStartEvent } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Database } from '@/types/database'
import { supabase } from '@/lib/supabase'
import { useProjectRealtime } from '@/hooks/useRealtime'
import BoardColumn from './BoardColumn'
import TaskCard from './TaskCard'
import CreateTaskModal from './CreateTaskModal'
import toast from 'react-hot-toast'

type Task = Database['public']['Tables']['tasks']['Row'] & {
  assignee: Database['public']['Tables']['profiles']['Row'] | null
  created_by_profile: Database['public']['Tables']['profiles']['Row']
}

type ProjectMember = Database['public']['Tables']['project_members']['Row'] & {
  profiles: Database['public']['Tables']['profiles']['Row']
}

interface ProjectBoardProps {
  projectId: string
  tasks: Task[]
  onTaskUpdate: () => void
  members: ProjectMember[]
}

const COLUMNS = [
  { id: 'todo', title: 'To Do', color: 'bg-gray-100' },
  { id: 'in_progress', title: 'In Progress', color: 'bg-blue-100' },
  { id: 'review', title: 'Review', color: 'bg-yellow-100' },
  { id: 'done', title: 'Done', color: 'bg-green-100' },
]

export default function ProjectBoard({ projectId, tasks, onTaskUpdate, members }: ProjectBoardProps) {
  const [activeTask, setActiveTask] = useState<Task | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [createModalColumn, setCreateModalColumn] = useState<string>('todo')

  // Temporarily disable real-time for better performance
  // TODO: Re-enable after optimizing
  // useProjectRealtime(projectId, {
  //   onTaskUpdate: () => {
  //     setTimeout(() => {
  //       onTaskUpdate()
  //     }, 500)
  //   },
  //   onCommentAdded: () => {
  //     // Comments are handled in TaskDetailModal
  //   },
  //   onMemberAdded: () => {
  //     setTimeout(() => {
  //       onTaskUpdate()
  //     }, 500)
  //   },
  // })

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find(t => t.id === event.active.id)
    setActiveTask(task || null)
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    setActiveTask(null)

    if (!over) return

    const taskId = active.id as string
    const newStatus = over.id as string

    const task = tasks.find(t => t.id === taskId)
    if (!task || task.status === newStatus) return

    try {
      const { error } = await supabase
        .from('tasks')
        .update({ status: newStatus as any })
        .eq('id', taskId)

      if (error) {
        toast.error('Failed to update task status')
        return
      }

      onTaskUpdate()
      toast.success('Task status updated')
    } catch (error) {
      toast.error('An unexpected error occurred')
    }
  }

  const handleCreateTask = (columnId: string) => {
    setCreateModalColumn(columnId)
    setShowCreateModal(true)
  }

  const handleTaskCreated = () => {
    setShowCreateModal(false)
    onTaskUpdate()
  }

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status)
  }

  return (
    <div className="h-full">
      <DndContext onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-full">
          {COLUMNS.map((column) => {
            const columnTasks = getTasksByStatus(column.id)
            return (
              <SortableContext
                key={column.id}
                items={columnTasks.map(task => task.id)}
                strategy={verticalListSortingStrategy}
              >
                <BoardColumn
                  id={column.id}
                  title={column.title}
                  color={column.color}
                  tasks={columnTasks}
                  onCreateTask={() => handleCreateTask(column.id)}
                />
              </SortableContext>
            )
          })}
        </div>

        <DragOverlay>
          {activeTask ? (
            <TaskCard task={activeTask} isDragging />
          ) : null}
        </DragOverlay>
      </DndContext>

      <CreateTaskModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        projectId={projectId}
        initialStatus={createModalColumn as any}
        members={members}
        onSuccess={handleTaskCreated}
      />
    </div>
  )
}
