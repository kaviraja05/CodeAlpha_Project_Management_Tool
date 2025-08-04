'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { 
  FolderIcon, 
  CheckCircleIcon, 
  ClockIcon, 
  UserGroupIcon,
  PlusIcon,
  ArrowRightIcon 
} from '@heroicons/react/24/outline'
import Link from 'next/link'

export default function DashboardPage() {
  const { user, profile } = useAuth()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    activeProjects: 0,
    tasksAssigned: 0,
    pendingTasks: 0,
    teamMembers: 0
  })
  const [recentProjects, setRecentProjects] = useState<any[]>([])
  const [recentTasks, setRecentTasks] = useState<any[]>([])

  const fetchDashboardData = async () => {
    if (!user) return

    try {
      // Fetch user's projects
      const { data: projects } = await supabase
        .from('projects')
        .select('*')
        .eq('owner_id', user.id)

      // Fetch user's tasks
      const { data: tasks } = await supabase
        .from('tasks')
        .select(`
          *,
          projects(name)
        `)
        .or(`created_by.eq.${user.id},assignee_id.eq.${user.id}`)

      // Calculate stats
      const activeProjects = projects?.length || 0
      const tasksAssigned = tasks?.filter(t => t.assignee_id === user.id).length || 0
      const pendingTasks = tasks?.filter(t => t.status !== 'done').length || 0

      setStats({
        activeProjects,
        tasksAssigned,
        pendingTasks,
        teamMembers: 1 // Just current user for now
      })

      setRecentProjects(projects?.slice(0, 3) || [])
      setRecentTasks(tasks?.slice(0, 3) || [])

    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboardData()
  }, [user])

  const statsDisplay = [
    {
      name: 'Active Projects',
      value: stats.activeProjects.toString(),
      icon: FolderIcon,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      name: 'Tasks Assigned',
      value: stats.tasksAssigned.toString(),
      icon: CheckCircleIcon,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      name: 'Pending Tasks',
      value: stats.pendingTasks.toString(),
      icon: ClockIcon,
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
    },
    {
      name: 'Team Members',
      value: stats.teamMembers.toString(),
      icon: UserGroupIcon,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  // Static data removed - using real data from state

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 dark:from-primary-700 dark:to-primary-800 rounded-lg shadow-lg dark:shadow-xl p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {profile?.full_name || 'User'}! 👋
        </h1>
        <p className="text-primary-100 dark:text-primary-200 mb-4">
          Here's what's happening with your projects today.
        </p>
        <Link href="/dashboard/projects" className="inline-flex items-center bg-white dark:bg-dark-800 text-primary-600 dark:text-primary-400 px-4 py-2 rounded-lg font-medium hover:bg-primary-50 dark:hover:bg-dark-700 transition-colors">
          <PlusIcon className="h-5 w-5 mr-2" />
          Go to Projects
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsDisplay.map((stat) => (
          <div key={stat.name} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Projects */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Projects</h2>
            <Link href="/dashboard/projects" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
              View all
              <ArrowRightIcon className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="space-y-4">
            {recentProjects.length > 0 ? (
              recentProjects.map((project) => (
                <div key={project.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{project.name}</h3>
                    <span className="text-sm text-gray-500">1 member</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{project.description || 'No description'}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Created {new Date(project.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No projects yet. Create your first project!</p>
            )}
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">My Recent Tasks</h2>
            <Link href="/dashboard/tasks" className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center">
              View all
              <ArrowRightIcon className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="space-y-4">
            {recentTasks.length > 0 ? (
              recentTasks.map((task) => (
                <div key={task.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-900">{task.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      task.priority === 'high' ? 'bg-red-100 text-red-800' :
                      task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{task.projects?.name || 'Unknown Project'}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Status: {task.status}</span>
                    {task.due_date && <span className="text-gray-500">Due: {new Date(task.due_date).toLocaleDateString()}</span>}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-4">No tasks yet. Create your first task!</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link href="/dashboard/projects" className="flex items-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            <FolderIcon className="h-8 w-8 text-primary-600 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Create Project</h3>
              <p className="text-sm text-gray-600">Start a new project</p>
            </div>
          </Link>
          <Link href="/dashboard/tasks" className="flex items-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            <CheckCircleIcon className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">View Tasks</h3>
              <p className="text-sm text-gray-600">Manage your tasks</p>
            </div>
          </Link>
          <Link href="/dashboard/notifications" className="flex items-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow">
            <UserGroupIcon className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <h3 className="font-medium text-gray-900">Notifications</h3>
              <p className="text-sm text-gray-600">Check updates</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
