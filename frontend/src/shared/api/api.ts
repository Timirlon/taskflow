import { createApi, fetchBaseQuery, type FetchArgs } from '@reduxjs/toolkit/query/react'

type RequestArgs = Omit<FetchArgs, 'headers'> & { headers?: HeadersInit }

const request = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL ?? '/api',
  credentials: 'include',
})

export const api = createApi({
  reducerPath: 'api',
  tagTypes: ['Projects', 'Tasks', 'Statistics'],
  baseQuery: async (args: string | RequestArgs, context, options) => {
    const original = typeof args === 'string' ? { url: args } : args
    if (!original.method || original.method === 'GET') return request(original, context, options)

    const csrf = await request('/auth/csrf', context, options)
    if (csrf.error) return { error: csrf.error }
    const { headerName, token } = csrf.data as { headerName: string; token: string }
    const headers = new Headers(original.headers)
    headers.set(headerName, token)
    return request({ ...original, headers }, context, options)
  },
  endpoints: () => ({}),
})
