export function errorMessage(error: unknown, fallback = 'Something went wrong. Please try again.'): string {
  if (typeof error !== 'object' || error === null) return fallback
  if ('data' in error && typeof error.data === 'object' && error.data && 'message' in error.data
    && typeof error.data.message === 'string') return error.data.message
  if ('status' in error && error.status === 'FETCH_ERROR') return 'Could not reach the TaskFlow API.'
  return fallback
}
