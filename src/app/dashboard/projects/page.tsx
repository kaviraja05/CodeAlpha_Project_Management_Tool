'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/database'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Modal from '@/components/ui/Modal'
import CreateProjectForm from '@/components/project/CreateProjectForm'
import { ProjectCardSkeleton } from '@/components/ui/LoadingSkeleton'
import {
  PlusIcon,
  FolderIcon,
  UsersIcon,
  CalendarIcon,
  EllipsisVerticalIcon
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

type Project = Database['public']['Tables']['projects']['Row'] & {
  project_members: { count: number }[]
}

export default function ProjectsPage() {
  const { user } = useAuth()
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const fetchProjects = async () => {
    if (!user) return

    try {
      console.log('Fetching projects for user:', user.id)

      // Simple but reliable query
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('owner_id', user.id)
        .order('created_at', { ascending: false })

      console.log('Projects query result:', { data, error })

      if (error) {
        console.error('Projects error:', error)
        toast.error(`Failed to fetch projects: ${error.message}`)
        return
      }

      // Add member count for display
      const projectsWithCount = data?.map(project => ({
        ...project,
        project_members: [{ count: 1 }]
      })) || []

      console.log('Setting projects:', projectsWithCount)
      setProjects(projectsWithCount)
    } catch (error) {
      console.error('Projects catch error:', error)
      toast.error('Failed to fetch projects')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (user) {
      fetchProjects()
    }
  }, [user])

  const handleProjectCreated = () => {
    setShowCreateModal(false)
    fetchProjects()
    // Don't show toast here - form already shows it
  }



  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Projects</h1>
          <p className="text-gray-600">Manage and organize your team projects</p>
        </div>
        <Button onClick={() => setShowCreateModal(true)}>
          <PlusIcon className="h-5 w-5 mr-2" />
          New Project
        </Button>
      </div>

      {/* Projects Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <ProjectCardSkeleton key={i} />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <Card className="text-center py-12">
          <FolderIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
          <p className="text-gray-600 mb-6">Get started by creating your first project</p>
          <Button onClick={() => setShowCreateModal(true)}>
            <PlusIcon className="h-5 w-5 mr-2" />
            Create Project
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id} className="hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    <Link 
                      href={`/dashboard/projects/${project.id}`}
                      className="hover:text-primary-600 transition-colors"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {project.description || 'No description provided'}
                  </p>
                </div>
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <EllipsisVerticalIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center">
                  <UsersIcon className="h-4 w-4 mr-1" />
                  <span>{project.project_members?.[0]?.count || 0} members</span>
                </div>
                <div className="flex items-center">
                  <CalendarIcon className="h-4 w-4 mr-1" />
                  <span>{new Date(project.created_at).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200">
                <Link 
                  href={`/dashboard/projects/${project.id}`}
                  className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                >
                  View Project →
                </Link>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Create Project Modal */}
      <Modal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        title="Create New Project"
        size="md"
      >
        <CreateProjectForm 
          onSuccess={handleProjectCreated}
          onCancel={() => setShowCreateModal(false)}
        />
      </Modal>
    </div>
  )
}
