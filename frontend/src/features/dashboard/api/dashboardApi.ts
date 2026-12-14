import { api } from '../../../shared/api/api'
import type { Priority, Status } from '../../../shared/types/work'

export type Statistics = {
  total: number; completed: number; inProgress: number; overdue: number; completionPercentage: number
  byStatus: Record<Status, number>; byPriority: Record<Priority, number>
}
export const { useStatisticsQuery } = api.injectEndpoints({
  endpoints: (build) => ({
    statistics: build.query<Statistics, void>({
      query: () => '/dashboard/statistics', providesTags: ['Statistics'],
    }),
  }),
})
