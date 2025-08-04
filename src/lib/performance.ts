// Performance configuration
export const PERFORMANCE_CONFIG = {
  // Disable real-time for development
  ENABLE_REALTIME: false,
  
  // Debounce delays
  DEBOUNCE_DELAY: 300,
  
  // Pagination limits
  TASKS_PER_PAGE: 50,
  PROJECTS_PER_PAGE: 20,
  COMMENTS_PER_PAGE: 30,
  
  // Cache durations (in milliseconds)
  CACHE_DURATION: 5 * 60 * 1000, // 5 minutes
}

// Debounce utility function
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}
