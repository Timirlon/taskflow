import { Stack } from '@mui/material'
import { errorMessage } from '../../../shared/api/error'
import { LoadingBlock, RequestError } from '../../../shared/components/Feedback'
import { PageHeader } from '../../../shared/components/PageHeader'
import { useStatisticsQuery } from '../api/dashboardApi'
import { DashboardPresenter } from '../components/DashboardPresenter'

export function DashboardContainer() {
  const { data, isFetching, error, refetch } = useStatisticsQuery()
  if (!data || error) return <Stack spacing={3}>
    <PageHeader title="Dashboard" />
    {error ? <RequestError message={errorMessage(error)} retry={refetch} /> : <LoadingBlock />}
  </Stack>
  return <DashboardPresenter statistics={data} refreshing={isFetching} />
}
