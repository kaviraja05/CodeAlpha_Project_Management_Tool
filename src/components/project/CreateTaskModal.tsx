'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/database'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import Textarea from '@/components/ui/Textarea'
import Select from '@/components/ui/Select'
import toast from 'react-hot-toast'

type ProjectMember = Database['public']['Tables']['project_members']['Row'] & {
  profiles: Database['public']['Tables']['profiles']['Row']
}

interface CreateTaskModalProps {
  isOpen: boolean
  onClose: () => void
  projectId: string
  initialStatus: 'todo' | 'in_progress' | 'review' | 'done'
  members: ProjectMember[]
  onSuccess: () => void
}

export default function CreateTaskModal({
  isOpen,
  onClose,
  projectId,
  initialStatus,
  members,
  onSuccess
}: CreateTaskModalProps) {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    assignee_id: '',
    due_date: '',
  })

  const statusOptions = [
    { value: 'todo', label: 'To Do' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'review', label: 'Review' },
    { value: 'done', label: 'Done' },
  ]

  const priorityOptions = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' },
  ]

  const memberOptions = [
    { value: '', label: 'Unassigned' },
    ...members.map(member => ({
      value: member.user_id,
      label: member.profiles.full_name || member.profiles.email
    }))
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) {
      toast.error('User not found')
      return
    }

    console.log('Starting task creation...', {
      user: user.id,
      projectId,
      formData,
      initialStatus
    })

    setLoading(true)

    try {
      const taskData = {
        title: formData.title,
        description: formData.description || null,
        status: initialStatus,
        priority: formData.priority as any,
        project_id: projectId,
        assignee_id: formData.assignee_id || null,
        created_by: user.id,
        due_date: formData.due_date || null,
      }

      console.log('Inserting task with data:', taskData)

      const { data, error } = await supabase
        .from('tasks')
        .insert([taskData])
        .select()

      console.log('Task creation result:', { data, error })

      if (error) {
        console.error('Task creation error:', error)
        toast.error(`Failed to create task: ${error.message}`)
        return
      }

      if (!data || data.length === 0) {
        console.error('No data returned from task creation')
        toast.error('Task creation failed - no data returned')
        return
      }

      console.log('Task created successfully:', data[0])

      // Reset form
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        assignee_id: '',
        due_date: '',
      })

      onSuccess()
      toast.success('Task created successfully!')
    } catch (error) {
      console.error('Unexpected error during task creation:', error)
      toast.error('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Task"
      size="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Task Title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter task title"
          required
        />

        <Textarea
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe the task (optional)"
          rows={4}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Select
            label="Priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            options={priorityOptions}
          />

          <Select
            label="Assignee"
            name="assignee_id"
            value={formData.assignee_id}
            onChange={handleChange}
            options={memberOptions}
          />
        </div>

        <Input
          label="Due Date"
          name="due_date"
          type="date"
          value={formData.due_date}
          onChange={handleChange}
        />

        <div className="flex justify-end space-x-3">
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            loading={loading}
            disabled={!formData.title.trim()}
          >
            Create Task
          </Button>
        </div>
      </form>
    </Modal>
  )
}
