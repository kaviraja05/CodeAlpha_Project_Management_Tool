'use client'

import { useEffect, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import { RealtimeChannel } from '@supabase/supabase-js'

interface UseRealtimeProps {
  table: string
  filter?: string
  onInsert?: (payload: any) => void
  onUpdate?: (payload: any) => void
  onDelete?: (payload: any) => void
}

export function useRealtime({
  table,
  filter,
  onInsert,
  onUpdate,
  onDelete,
}: UseRealtimeProps) {
  const channelRef = useRef<RealtimeChannel | null>(null)

  useEffect(() => {
    // Debounce to prevent too many subscriptions
    const timeoutId = setTimeout(() => {
      // Create channel with unique ID
      const channelId = `realtime-${table}-${filter || 'all'}-${Date.now()}`
      const channel = supabase.channel(channelId)

      // Set up subscription
      let subscription = channel.on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table,
          filter,
        },
        (payload) => {
          switch (payload.eventType) {
            case 'INSERT':
              onInsert?.(payload)
              break
            case 'UPDATE':
              onUpdate?.(payload)
              break
            case 'DELETE':
              onDelete?.(payload)
              break
          }
        }
      )

      // Subscribe to channel
      channel.subscribe()
      channelRef.current = channel
    }, 100)

    return () => {
      clearTimeout(timeoutId)
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current)
        channelRef.current = null
      }
    }
  }, [table, filter, onInsert, onUpdate, onDelete])

  return channelRef.current
}

// Hook for project-specific real-time updates
export function useProjectRealtime(projectId: string, callbacks: {
  onTaskUpdate?: () => void
  onCommentAdded?: () => void
  onMemberAdded?: () => void
}) {
  // Tasks real-time
  useRealtime({
    table: 'tasks',
    filter: `project_id=eq.${projectId}`,
    onInsert: callbacks.onTaskUpdate,
    onUpdate: callbacks.onTaskUpdate,
    onDelete: callbacks.onTaskUpdate,
  })

  // Comments real-time (for tasks in this project)
  useRealtime({
    table: 'comments',
    onInsert: callbacks.onCommentAdded,
    onUpdate: callbacks.onCommentAdded,
    onDelete: callbacks.onCommentAdded,
  })

  // Project members real-time
  useRealtime({
    table: 'project_members',
    filter: `project_id=eq.${projectId}`,
    onInsert: callbacks.onMemberAdded,
    onUpdate: callbacks.onMemberAdded,
    onDelete: callbacks.onMemberAdded,
  })
}

// Hook for user-specific notifications
export function useNotificationRealtime(userId: string, onNotification?: () => void) {
  useRealtime({
    table: 'notifications',
    filter: `user_id=eq.${userId}`,
    onInsert: onNotification,
    onUpdate: onNotification,
  })
}
