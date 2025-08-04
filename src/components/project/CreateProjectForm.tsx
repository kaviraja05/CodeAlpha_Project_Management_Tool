'use client'

import { useState, useRef } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import toast from 'react-hot-toast'

interface CreateProjectFormProps {
  onSuccess: () => void
  onCancel: () => void
}

export default function CreateProjectForm({ onSuccess, onCancel }: CreateProjectFormProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const isSubmittingRef = useRef(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Prevent multiple submissions with ref
    if (loading || isSubmittingRef.current) {
      console.log('Already creating project, ignoring duplicate submission')
      return
    }

    isSubmittingRef.current = true

    if (!user) {
      toast.error('User not found')
      return
    }

    if (!formData.name.trim()) {
      toast.error('Project name is required')
      return
    }

    console.log('Starting project creation...', { user: user.id, formData })
    setLoading(true)

    try {
      // Create project
      console.log('Creating project...')
      const { data: project, error: projectError } = await supabase
        .from('projects')
        .insert([
          {
            name: formData.name.trim(),
            description: formData.description.trim() || null,
            owner_id: user.id,
          }
        ])
        .select()
        .single()

      console.log('Project creation result:', { project, projectError })

      if (projectError) {
        console.error('Project creation error:', projectError)
        toast.error(`Failed to create project: ${projectError.message}`)
        setLoading(false)
        return
      }

      if (!project) {
        console.error('No project data returned')
        toast.error('Project created but no data returned')
        setLoading(false)
        return
      }

      // Add owner as project member
      console.log('Adding project member...')
      const { data: memberData, error: memberError } = await supabase
        .from('project_members')
        .insert([
          {
            project_id: project.id,
            user_id: user.id,
            role: 'owner',
          }
        ])
        .select()

      console.log('Member creation result:', { memberData, memberError })

      if (memberError) {
        console.error('Failed to add owner as member:', memberError)
        toast.error(`Failed to add member: ${memberError.message}`)
        // Don't return here - project was created successfully
      }

      console.log('Project creation completed successfully')

      // Reset form
      setFormData({
        name: '',
        description: '',
      })

      toast.success('Project created successfully!')
      onSuccess()
    } catch (error) {
      console.error('Unexpected error during project creation:', error)
      toast.error('An unexpected error occurred')
    } finally {
      setLoading(false)
      isSubmittingRef.current = false
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input
        label="Project Name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Enter project name"
        required
      />

      <Textarea
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Describe your project (optional)"
        rows={4}
      />

      <div className="flex justify-end space-x-3">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          loading={loading}
          disabled={loading || !formData.name.trim()}
        >
          {loading ? 'Creating...' : 'Create Project'}
        </Button>
      </div>
    </form>
  )
}
