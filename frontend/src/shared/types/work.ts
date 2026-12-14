export const statuses = ['TODO', 'IN_PROGRESS', 'DONE'] as const
export const priorities = ['LOW', 'MEDIUM', 'HIGH'] as const
export type Status = typeof statuses[number]
export type Priority = typeof priorities[number]

export const statusLabels: Record<Status, string> = { TODO: 'To do', IN_PROGRESS: 'In progress', DONE: 'Done' }
export const priorityLabels: Record<Priority, string> = { LOW: 'Low', MEDIUM: 'Medium', HIGH: 'High' }
export type ProjectOption = { id: number; name: string }
