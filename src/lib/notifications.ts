import { supabase } from './supabase'
import { Database } from '@/types/database'

type NotificationType = Database['public']['Tables']['notifications']['Row']['type']

interface CreateNotificationParams {
  userId: string
  title: string
  message: string
  type: NotificationType
  relatedId?: string
}

export async function createNotification({
  userId,
  title,
  message,
  type,
  relatedId
}: CreateNotificationParams) {
  try {
    const { error } = await supabase
      .from('notifications')
      .insert([
        {
          user_id: userId,
          title,
          message,
          type,
          related_id: relatedId,
        }
      ])

    if (error) {
      console.error('Failed to create notification:', error)
      return false
    }

    return true
  } catch (error) {
    console.error('Failed to create notification:', error)
    return false
  }
}

// Specific notification creators
export async function notifyTaskAssigned(
  assigneeId: string,
  taskTitle: string,
  projectName: string,
  taskId: string
) {
  return createNotification({
    userId: assigneeId,
    title: 'New Task Assigned',
    message: `You have been assigned to "${taskTitle}" in ${projectName}`,
    type: 'task_assigned',
    relatedId: taskId,
  })
}

export async function notifyTaskUpdated(
  userId: string,
  taskTitle: string,
  updatedBy: string,
  taskId: string
) {
  return createNotification({
    userId,
    title: 'Task Updated',
    message: `"${taskTitle}" was updated by ${updatedBy}`,
    type: 'task_updated',
    relatedId: taskId,
  })
}

export async function notifyCommentAdded(
  userId: string,
  taskTitle: string,
  commenterName: string,
  taskId: string
) {
  return createNotification({
    userId,
    title: 'New Comment',
    message: `${commenterName} commented on "${taskTitle}"`,
    type: 'comment_added',
    relatedId: taskId,
  })
}

export async function notifyProjectInvite(
  userId: string,
  projectName: string,
  inviterName: string,
  projectId: string
) {
  return createNotification({
    userId,
    title: 'Project Invitation',
    message: `${inviterName} invited you to join "${projectName}"`,
    type: 'project_invite',
    relatedId: projectId,
  })
}

// Batch notification for multiple users
export async function createBatchNotifications(notifications: CreateNotificationParams[]) {
  try {
    const { error } = await supabase
      .from('notifications')
      .insert(
        notifications.map(notif => ({
          user_id: notif.userId,
          title: notif.title,
          message: notif.message,
          type: notif.type,
          related_id: notif.relatedId,
        }))
      )

    if (error) {
      console.error('Failed to create batch notifications:', error)
      return false
    }

    return true
  } catch (error) {
    console.error('Failed to create batch notifications:', error)
    return false
  }
}

// Get unread notification count for a user
export async function getUnreadNotificationCount(userId: string): Promise<number> {
  try {
    const { count, error } = await supabase
      .from('notifications')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId)
      .eq('read', false)

    if (error) {
      console.error('Failed to get unread notification count:', error)
      return 0
    }

    return count || 0
  } catch (error) {
    console.error('Failed to get unread notification count:', error)
    return 0
  }
}
