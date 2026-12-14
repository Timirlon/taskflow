import { api } from '../../../shared/api/api'
import type { ProjectOption } from '../../../shared/types/work'

export type ProjectInput = { name: string; description: string }
export type Project = ProjectOption & { description: string | null; createdAt: string }

export const { useProjectsQuery, useProjectQuery, useCreateProjectMutation,
  useUpdateProjectMutation, useDeleteProjectMutation } = api.injectEndpoints({
  endpoints: (build) => ({
    projects: build.query<Project[], void>({
      query: () => '/projects', providesTags: ['Projects'],
    }),
    project: build.query<Project, number>({
      query: (id) => '/projects/' + id, providesTags: ['Projects'],
    }),
    createProject: build.mutation<Project, ProjectInput>({
      query: (body) => ({ url: '/projects', method: 'POST', body }),
      invalidatesTags: (_, error) => error ? [] : ['Projects'],
    }),
    updateProject: build.mutation<Project, { id: number; body: ProjectInput }>({
      query: ({ id, body }) => ({ url: '/projects/' + id, method: 'PUT', body }),
      invalidatesTags: (_, error) => error ? [] : ['Projects'],
    }),
    deleteProject: build.mutation<void, number>({
      query: (id) => ({ url: '/projects/' + id, method: 'DELETE' }),
      invalidatesTags: (_, error) => error ? [] : ['Projects', 'Tasks'],
    }),
  }),
})
