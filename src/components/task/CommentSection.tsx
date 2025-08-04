'use client'

import { useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { supabase } from '@/lib/supabase'
import { Database } from '@/types/database'
import { useRealtime } from '@/hooks/useRealtime'
import Button from '@/components/ui/Button'
import Textarea from '@/components/ui/Textarea'
import { PaperAirplaneIcon } from '@heroicons/react/24/outline'
import toast from 'react-hot-toast'

type Comment = Database['public']['Tables']['comments']['Row'] & {
  profiles: Database['public']['Tables']['profiles']['Row']
}

interface CommentSectionProps {
  taskId: string
  comments: Comment[]
  onCommentAdded: () => void
}

export default function CommentSection({ taskId, comments, onCommentAdded }: CommentSectionProps) {
  const { user } = useAuth()
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(false)

  // Temporarily disable real-time for better performance
  // TODO: Re-enable after optimizing
  // useRealtime({
  //   table: 'comments',
  //   filter: `task_id=eq.${taskId}`,
  //   onInsert: () => {
  //     onCommentAdded()
  //   },
  //   onUpdate: onCommentAdded,
  //   onDelete: onCommentAdded,
  // })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user || !newComment.trim()) return

    setLoading(true)
    try {
      const { error } = await supabase
        .from('comments')
        .insert([
          {
            content: newComment.trim(),
            task_id: taskId,
            author_id: user.id,
          }
        ])

      if (error) {
        toast.error('Failed to add comment')
        return
      }

      setNewComment('')
      onCommentAdded()
      toast.success('Comment added')
    } catch (error) {
      toast.error('An unexpected error occurred')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60)
      return diffInMinutes <= 1 ? 'just now' : `${diffInMinutes} minutes ago`
    } else if (diffInHours < 24) {
      const hours = Math.floor(diffInHours)
      return `${hours} hour${hours > 1 ? 's' : ''} ago`
    } else if (diffInHours < 168) { // 7 days
      const days = Math.floor(diffInHours / 24)
      return `${days} day${days > 1 ? 's' : ''} ago`
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
      })
    }
  }

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">
        Comments ({comments.length})
      </h3>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex space-x-3">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-medium">
                  {(comment.profiles.full_name || comment.profiles.email).charAt(0).toUpperCase()}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-900">
                    {comment.profiles.full_name || comment.profiles.email}
                  </span>
                  <span className="text-xs text-gray-500">
                    {formatDate(comment.created_at)}
                  </span>
                </div>
                <div className="mt-1">
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">
                    {comment.content}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add Comment Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="flex space-x-3">
          <div className="flex-shrink-0">
            <div className="h-8 w-8 rounded-full bg-primary-600 flex items-center justify-center text-white text-sm font-medium">
              {user && (user.user_metadata?.full_name || user.email)?.charAt(0).toUpperCase()}
            </div>
          </div>
          <div className="flex-1">
            <Textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              rows={3}
              className="resize-none"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <Button
            type="submit"
            size="sm"
            loading={loading}
            disabled={!newComment.trim()}
          >
            <PaperAirplaneIcon className="h-4 w-4 mr-1" />
            Comment
          </Button>
        </div>
      </form>
    </div>
  )
}
