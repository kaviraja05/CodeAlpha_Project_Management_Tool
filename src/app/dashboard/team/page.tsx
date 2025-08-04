'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Modal from '@/components/ui/Modal'
import { 
  UserGroupIcon, 
  PlusIcon, 
  EnvelopeIcon,
  UserIcon 
} from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

interface TeamMember {
  id: string
  user_id: string
  project_id: string
  role: string
  created_at: string
  profiles: {
    full_name: string | null
    email: string
  }
  projects: {
    name: string
  }
}

export default function TeamPage() {
  const { user } = useAuth()
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [loading, setLoading] = useState(true)
  const [showInviteModal, setShowInviteModal] = useState(false)
  const [availableUsers, setAvailableUsers] = useState<any[]>([])
  const [selectedProject, setSelectedProject] = useState('')
  const [selectedUser, setSelectedUser] = useState('')
  const [userProjects, setUserProjects] = useState<any[]>([])

  const fetchTeamMembers = async () => {
    if (!user) return

    try {
      // Get all team members from projects where current user is a member
      const { data, error } = await supabase
        .from('project_members')
        .select(`
          *,
          profiles(full_name, email),
          projects(name)
        `)
        .neq('user_id', user.id) // Exclude current user

      if (error) {
        console.error('Error fetching team members:', error)
        toast.error('Failed to fetch team members')
        return
      }

      setTeamMembers(data || [])
    } catch (error) {
      console.error('Unexpected error:', error)
      toast.error('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const fetchAvailableUsers = async () => {
    if (!user) return

    try {
      console.log('Current user ID:', user.id)

      // Get all registered users except current user
      const { data, error } = await supabase
        .from('profiles')
        .select('id, full_name, email')
        .neq('id', user.id)

      console.log('Available users query result:', { data, error })

      if (error) {
        console.error('Error fetching users:', error)
        toast.error(`Error fetching users: ${error.message}`)
        return
      }

      // Also try to get all profiles to see what's there
      const { data: allProfiles, error: allError } = await supabase
        .from('profiles')
        .select('id, full_name, email')

      console.log('All profiles (including current user):', { allProfiles, allError })

      console.log('Setting available users:', data)
      setAvailableUsers(data || [])
    } catch (error) {
      console.error('Error fetching users:', error)
      toast.error('Failed to fetch available users')
    }
  }

  const fetchUserProjects = async () => {
    if (!user) return

    try {
      // Get projects owned by current user
      const { data, error } = await supabase
        .from('projects')
        .select('id, name')
        .eq('owner_id', user.id)

      if (error) {
        console.error('Error fetching projects:', error)
        return
      }

      setUserProjects(data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
    }
  }

  // Debug function to create a test user profile
  const createTestUser = async () => {
    try {
      const testUserId = 'test-user-' + Date.now()
      const { data, error } = await supabase
        .from('profiles')
        .insert([
          {
            id: testUserId,
            email: 'test@example.com',
            full_name: 'Test User'
          }
        ])
        .select()

      if (error) {
        console.error('Error creating test user:', error)
        toast.error('Failed to create test user')
        return
      }

      toast.success('Test user created!')
      fetchAvailableUsers()
    } catch (error) {
      console.error('Error creating test user:', error)
      toast.error('Failed to create test user')
    }
  }

  useEffect(() => {
    if (user) {
      fetchTeamMembers()
      fetchAvailableUsers()
      fetchUserProjects()
    }
  }, [user])

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedUser || !selectedProject || !user) {
      toast.error('Please select both a user and a project')
      return
    }

    try {
      // Check if user is already a member of this project
      const { data: existingMember, error: checkError } = await supabase
        .from('project_members')
        .select('id')
        .eq('user_id', selectedUser)
        .eq('project_id', selectedProject)
        .single()

      if (existingMember) {
        toast.error('User is already a member of this project')
        return
      }

      // Add user to project
      const { error: insertError } = await supabase
        .from('project_members')
        .insert([
          {
            user_id: selectedUser,
            project_id: selectedProject,
            role: 'member'
          }
        ])

      if (insertError) {
        console.error('Error adding member:', insertError)
        toast.error('Failed to add member to project')
        return
      }

      // Get user details for success message
      const selectedUserData = availableUsers.find(u => u.id === selectedUser)
      const selectedProjectData = userProjects.find(p => p.id === selectedProject)

      toast.success(`Successfully added ${selectedUserData?.full_name || selectedUserData?.email} to ${selectedProjectData?.name}`)

      // Reset form and refresh data
      setSelectedUser('')
      setSelectedProject('')
      setShowInviteModal(false)
      fetchTeamMembers()
    } catch (error) {
      console.error('Error adding member:', error)
      toast.error('Failed to add member')
    }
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
          <h1 className="text-2xl font-bold text-gray-900">Team Members</h1>
          <p className="text-gray-600">Manage your team and collaborate on projects</p>
        </div>
        <div className="flex space-x-2">
          <Button onClick={() => setShowInviteModal(true)}>
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Member
          </Button>
          <Button onClick={createTestUser} variant="secondary">
            Create Test User
          </Button>
        </div>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <div className="flex items-center">
            <UserGroupIcon className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Members</p>
              <p className="text-2xl font-bold text-gray-900">{teamMembers.length + 1}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <UserIcon className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Active Projects</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(teamMembers.map(m => m.project_id)).size}
              </p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <EnvelopeIcon className="h-8 w-8 text-purple-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Pending Invites</p>
              <p className="text-2xl font-bold text-gray-900">0</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Team Members List */}
      <Card>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Team Members</h2>
        
        {teamMembers.length === 0 ? (
          <div className="text-center py-8">
            <UserGroupIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No team members yet</h3>
            <p className="text-gray-600 mb-4">Add registered users to your projects to start collaborating</p>
            <Button onClick={() => setShowInviteModal(true)}>
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Your First Member
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Current User */}
            <div className="flex items-center justify-between p-4 bg-primary-50 rounded-lg">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-medium">
                  You
                </div>
                <div className="ml-3">
                  <p className="font-medium text-gray-900">{user?.email}</p>
                  <p className="text-sm text-gray-600">Owner</p>
                </div>
              </div>
              <span className="px-2 py-1 bg-primary-100 text-primary-800 text-xs font-medium rounded-full">
                You
              </span>
            </div>

            {/* Other Team Members */}
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-gray-600 flex items-center justify-center text-white font-medium">
                    {(member.profiles.full_name || member.profiles.email).charAt(0).toUpperCase()}
                  </div>
                  <div className="ml-3">
                    <p className="font-medium text-gray-900">
                      {member.profiles.full_name || member.profiles.email}
                    </p>
                    <p className="text-sm text-gray-600">{member.profiles.email}</p>
                    <p className="text-xs text-gray-500">Project: {member.projects.name}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full capitalize">
                    {member.role}
                  </span>
                  <Button variant="secondary" size="sm">
                    Manage
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Invite Modal */}
      <Modal
        isOpen={showInviteModal}
        onClose={() => {
          setShowInviteModal(false)
          setSelectedUser('')
          setSelectedProject('')
        }}
        title="Add Team Member to Project"
        size="md"
      >
        <form onSubmit={handleInvite} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select User
            </label>
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            >
              <option value="">Choose a user...</option>
              {availableUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.full_name || user.email} ({user.email})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Select Project
            </label>
            <select
              value={selectedProject}
              onChange={(e) => setSelectedProject(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 dark:border-dark-600 bg-white dark:bg-dark-800 text-gray-900 dark:text-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            >
              <option value="">Choose a project...</option>
              {userProjects.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.name}
                </option>
              ))}
            </select>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            Add registered users to your projects as team members. They will be able to view and collaborate on the selected project.
          </p>

          <div className="flex justify-end space-x-3">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setShowInviteModal(false)
                setSelectedUser('')
                setSelectedProject('')
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Member
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}
