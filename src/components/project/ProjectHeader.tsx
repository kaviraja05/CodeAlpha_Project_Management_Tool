'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { Database } from '@/types/database'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { 
  ArrowLeftIcon, 
  PlusIcon, 
  UsersIcon, 
  Cog6ToothIcon,
  EllipsisVerticalIcon 
} from '@heroicons/react/24/outline'

type Project = Database['public']['Tables']['projects']['Row'] & {
  project_members: (Database['public']['Tables']['project_members']['Row'] & {
    profiles: Database['public']['Tables']['profiles']['Row']
  })[]
}

interface ProjectHeaderProps {
  project: Project
  onUpdate: () => void
  tasks?: any[] // Add tasks prop to calculate stats
}

export default function ProjectHeader({ project, onUpdate, tasks = [] }: ProjectHeaderProps) {
  const { user } = useAuth()
  const [showInviteModal, setShowInviteModal] = useState(false)

  const isOwner = project.owner_id === user?.id
  const isAdmin = project.project_members.some(
    member => member.user_id === user?.id && ['owner', 'admin'].includes(member.role)
  )

  // Calculate task statistics
  const totalTasks = tasks.length
  const inProgressTasks = tasks.filter(task =>
    task.status === 'in_progress' || task.status === 'review'
  ).length
  const completedTasks = tasks.filter(task =>
    task.status === 'done'
  ).length

  return (
    <div className="bg-white border-b border-gray-200 pb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link 
            href="/dashboard/projects"
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
            {project.description && (
              <p className="text-gray-600 mt-1">{project.description}</p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Team Members */}
          <div className="flex items-center space-x-2">
            <div className="flex -space-x-2">
              {project.project_members.slice(0, 4).map((member) => (
                <div
                  key={member.id}
                  className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-medium border-2 border-white"
                  title={member.profiles.full_name || member.profiles.email}
                >
                  {(member.profiles.full_name || member.profiles.email).charAt(0).toUpperCase()}
                </div>
              ))}
              {project.project_members.length > 4 && (
                <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 text-sm font-medium border-2 border-white">
                  +{project.project_members.length - 4}
                </div>
              )}
            </div>
            {(isOwner || isAdmin) && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowInviteModal(true)}
              >
                <PlusIcon className="h-4 w-4 mr-1" />
                Invite
              </Button>
            )}
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {(isOwner || isAdmin) && (
              <Button variant="secondary" size="sm">
                <Cog6ToothIcon className="h-4 w-4 mr-1" />
                Settings
              </Button>
            )}
            <Button variant="secondary" size="sm">
              <EllipsisVerticalIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Project Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Tasks</div>
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">{totalTasks}</div>
        </div>
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">In Progress</div>
          <div className="text-2xl font-bold text-blue-600">{inProgressTasks}</div>
        </div>
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Completed</div>
          <div className="text-2xl font-bold text-green-600">{completedTasks}</div>
        </div>
        <div className="bg-gray-50 dark:bg-dark-700 rounded-lg p-4">
          <div className="text-sm text-gray-600 dark:text-gray-400">Team Members</div>
          <div className="text-2xl font-bold text-purple-600">{project.project_members?.length || 1}</div>
        </div>
      </div>

      {/* Invite Modal */}
      <Modal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        title="Invite Team Members"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600">Invite team members to collaborate on this project.</p>
          <div className="text-center py-8 text-gray-500">
            Invite functionality coming soon...
          </div>
        </div>
      </Modal>
    </div>
  )
}
