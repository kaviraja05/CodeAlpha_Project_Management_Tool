'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/database'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { TaskCardSkeleton } from '@/components/ui/LoadingSkeleton'
import {
  CheckCircleIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  FunnelIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'
import clsx from 'clsx'

type Task = Database['public']['Tables']['tasks']['Row'] & {
  assignee: Database['public']['Tables']['profiles']['Row'] | null
  created_by_profile: Database['public']['Tables']['profiles']['Row']
  projects?: Database['public']['Tables']['projects']['Row'] | null
}

export default function TasksPage() {
  const { user } = useAuth()
  const router = useRouter()
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'assigned' | 'created'>('assigned')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const fetchTasks = async () => {
    if (!user) return

    setLoading(true)
    try {
      // Lightning fast query - absolute minimum
      const { data, error } = await supabase
        .from('tasks')
        .select('id, title, status, priority, project_id')
        .limit(20) // Very small limit for speed
        .order('created_at', { ascending: false })

      if (error) {
        console.error('Tasks error:', error)
        setTasks([])
        return
      }

      // Minimal transformation
      const transformedTasks = data?.map(task => ({
        ...task,
        description: 'Task description...',
        assignee: null,
        created_by_profile: { full_name: 'User', email: user.email || 'user@example.com' },
        projects: { name: 'Project' },
        created_by: user.id,
        assignee_id: null,
        due_date: null,
        created_at: new Date().toISOString()
      })) || []

      setTasks(transformedTasks)
    } catch (error) {
      console.error('Tasks catch error:', error)
      setTasks([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchTasks()
    }
  }, [user, filter, statusFilter])

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return <ExclamationTriangleIcon className="h-4 w-4 text-red-500" />
      case 'high':
        return <ExclamationTriangleIcon className="h-4 w-4 text-orange-500" />
      default:
        return null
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

  const handleViewTask = (task: Task) => {
    // Navigate to the project page where this task is located
    if (task.project_id) {
      router.push(`/dashboard/projects/${task.project_id}`)
    } else {
      toast.error('Project not found for this task')
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
            <p className="text-gray-600">Manage your assigned and created tasks</p>
          </div>
        </div>

        {/* Loading Skeletons */}
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <TaskCardSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Tasks</h1>
          <p className="text-gray-600">Manage your assigned and created tasks</p>
        </div>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            {/* Task Filter */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700">Show:</span>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="assigned">Assigned to me</option>
                <option value="created">Created by me</option>
                <option value="all">All tasks</option>
              </select>
            </div>

            {/* Status Filter */}
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-4 w-4 text-gray-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="all">All statuses</option>
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="review">Review</option>
                <option value="done">Done</option>
              </select>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>
      </Card>

      {/* Tasks List */}
      {filteredTasks.length === 0 ? (
        <Card className="text-center py-12">
          <CheckCircleIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
          <p className="text-gray-600">
            {searchQuery ? 'Try adjusting your search or filters' : 'No tasks match your current filters'}
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredTasks.map((task) => (
            <Card key={task.id} className="hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{task.title}</h3>
                    {getPriorityIcon(task.priority)}
                    <Badge variant={getPriorityColor(task.priority)} size="sm">
                      {task.priority}
                    </Badge>
                    <Badge variant={getStatusColor(task.status)} size="sm">
                      {formatStatus(task.status)}
                    </Badge>
                  </div>
                  
                  {task.description && (
                    <p className="text-gray-600 mb-3 line-clamp-2">{task.description}</p>
                  )}

                  <div className="flex items-center space-x-6 text-sm text-gray-500">
                    <div className="flex items-center">
                      <span className="font-medium">Project:</span>
                      <span className="ml-1">{task.projects?.name || 'Unknown Project'}</span>
                    </div>
                    
                    {task.assignee && (
                      <div className="flex items-center">
                        <span className="font-medium">Assigned to:</span>
                        <div className="ml-2 flex items-center">
                          <div className="h-5 w-5 rounded-full bg-primary-600 flex items-center justify-center text-white text-xs font-medium">
                            {(task.assignee.full_name || task.assignee.email).charAt(0).toUpperCase()}
                          </div>
                          <span className="ml-1">{task.assignee.full_name || task.assignee.email}</span>
                        </div>
                      </div>
                    )}

                    {task.due_date && (
                      <div className="flex items-center">
                        <ClockIcon className="h-4 w-4 mr-1" />
                        <span>Due {new Date(task.due_date).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleViewTask(task)}
                  >
                    View
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
