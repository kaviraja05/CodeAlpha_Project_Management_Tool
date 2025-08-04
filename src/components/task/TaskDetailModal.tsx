'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/database'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import CommentSection from './CommentSection'
import { 
  CalendarIcon, 
  UserIcon, 
  FlagIcon,
  PencilIcon 
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

type Task = Database['public']['Tables']['tasks']['Row'] & {
  assignee: Database['public']['Tables']['profiles']['Row'] | null
  created_by_profile: Database['public']['Tables']['profiles']['Row']
  projects?: Database['public']['Tables']['projects']['Row'] | null
}

type Comment = Database['public']['Tables']['comments']['Row'] & {
  profiles: Database['public']['Tables']['profiles']['Row']
}

interface TaskDetailModalProps {
  isOpen: boolean
  onClose: () => void
  task: Task | null
  onTaskUpdate: () => void
}

export default function TaskDetailModal({ isOpen, onClose, task, onTaskUpdate }: TaskDetailModalProps) {
  const { user } = useAuth()
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(false)

  const fetchComments = async () => {
    if (!task) return

    try {
      const { data, error } = await supabase
        .from('comments')
        .select(`
          *,
          profiles(*)
        `)
        .eq('task_id', task.id)
        .order('created_at', { ascending: true })

      if (error) {
        toast.error('Failed to fetch comments')
        return
      }

      setComments(data || [])
    } catch (error) {
      toast.error('An unexpected error occurred')
    }
  }

  useEffect(() => {
    if (isOpen && task) {
      fetchComments()
    }
  }, [isOpen, task])

  const handleCommentAdded = () => {
    fetchComments()
  }

  const handleStatusChange = async (newStatus: string) => {
    if (!task) return

    setLoading(true)
    try {
      const { error } = await supabase
        .from('tasks')
        .update({ status: newStatus })
        .eq('id', task.id)

      if (error) {
        toast.error('Failed to update task status')
        return
      }

      onTaskUpdate()
      toast.success('Task status updated')
    } catch (error) {
      toast.error('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo':
        return 'default'
      case 'in_progress':
        return 'primary'
      case 'review':
        return 'warning'
      case 'done':
        return 'success'
      default:
        return 'default'
    }
  }

  const formatStatus = (status: string) => {
    switch (status) {
      case 'todo':
        return 'To Do'
      case 'in_progress':
        return 'In Progress'
      case 'review':
        return 'Review'
      case 'done':
        return 'Done'
      default:
        return status
    }
  }

  if (!task) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={task.title}
      size="xl"
    >
      <div className="space-y-6">
        {/* Task Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <Badge variant={getPriorityColor(task.priority)} size="sm">
              <FlagIcon className="h-3 w-3 mr-1" />
              {task.priority}
            </Badge>
            <Badge variant={getStatusColor(task.status)} size="sm">
              {formatStatus(task.status)}
            </Badge>
          </div>
          <Button variant="secondary" size="sm">
            <PencilIcon className="h-4 w-4 mr-1" />
            Edit
          </Button>
        </div>

        {/* Task Description */}
        {task.description && (
          <div>
            <h3 className="text-sm font-medium text-gray-900 mb-2">Description</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{task.description}</p>
          </div>
        )}

        {/* Task Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-2">Project</h3>
              <p className="text-gray-700">{task.projects?.name || 'Unknown Project'}</p>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-2">Assignee</h3>
              {task.assignee ? (
                <div className="flex items-center">
                  <div className="h-6 w-6 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-medium">
                    {(task.assignee.full_name || task.assignee.email).charAt(0).toUpperCase()}
                  </div>
                  <span className="ml-2 text-gray-700">
                    {task.assignee.full_name || task.assignee.email}
                  </span>
                </div>
              ) : (
                <p className="text-gray-500">Unassigned</p>
              )}
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-2">Created by</h3>
              <div className="flex items-center">
                <div className="h-6 w-6 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-medium">
                  {(task.created_by_profile.full_name || task.created_by_profile.email).charAt(0).toUpperCase()}
                </div>
                <span className="ml-2 text-gray-700">
                  {task.created_by_profile.full_name || task.created_by_profile.email}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {task.due_date && (
              <div>
                <h3 className="text-sm font-medium text-gray-900 mb-2">Due Date</h3>
                <div className="flex items-center text-gray-700">
                  <CalendarIcon className="h-4 w-4 mr-2" />
                  {new Date(task.due_date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-2">Status</h3>
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                disabled={loading}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </div>

            <div>
              <h3 className="text-sm font-medium text-gray-900 mb-2">Created</h3>
              <p className="text-gray-700">
                {new Date(task.created_at).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Comments Section */}
        <div className="border-t border-gray-200 pt-6">
          <CommentSection
            taskId={task.id}
            comments={comments}
            onCommentAdded={handleCommentAdded}
          />
        </div>
      </div>
    </Modal>
  )
}
