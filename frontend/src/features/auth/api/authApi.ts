import { api } from '../../../shared/api/api'
import type { Profile } from '../store/authSlice'

export const { useMeQuery, useLoginMutation, useLogoutMutation } = api.injectEndpoints({
  endpoints: (build) => ({
    me: build.query<Profile, void>({ query: () => '/auth/me' }),
    login: build.mutation<Profile, { username: string; password: string }>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
    }),
    logout: build.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
    }),
  }),
})
