import { api } from '../../../shared/api/api'
import type { Priority, Status } from '../../../shared/types/work'

export type TaskInput = {
  title: string; description: string; status: Status; priority: Priority
  projectId: number | null; dueDate: string | null
}
export type Task = Omit<TaskInput, 'description'> & {
  id: number; description: string | null; createdAt: string; updatedAt: string
}
export type TaskFilters = { status?: Status; priority?: Priority; projectId?: number; search?: string }

export const { useTasksQuery, useTaskQuery, useCreateTaskMutation,
  useUpdateTaskMutation, useDeleteTaskMutation } = api.injectEndpoints({
  endpoints: (build) => ({
    tasks: build.query<Task[], TaskFilters>({
      query: (filters) => ({ url: '/tasks', params: filters }), providesTags: ['Tasks'],
    }),
    task: build.query<Task, number>({
      query: (id) => '/tasks/' + id, providesTags: ['Tasks'],
    }),
    createTask: build.mutation<Task, TaskInput>({
      query: (body) => ({ url: '/tasks', method: 'POST', body }),
      invalidatesTags: (_, error) => error ? [] : ['Tasks', 'Statistics'],
    }),
    updateTask: build.mutation<Task, { id: number; body: TaskInput }>({
      query: ({ id, body }) => ({ url: '/tasks/' + id, method: 'PUT', body }),
      invalidatesTags: (_, error) => error ? [] : ['Tasks', 'Statistics'],
    }),
    deleteTask: build.mutation<void, number>({
      query: (id) => ({ url: '/tasks/' + id, method: 'DELETE' }),
      invalidatesTags: (_, error) => error ? [] : ['Tasks', 'Statistics'],
    }),
  }),
})
