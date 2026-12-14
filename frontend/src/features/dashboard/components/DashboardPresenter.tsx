import { Box, Card, CardContent, LinearProgress, Stack, Typography } from '@mui/material'
import { Bar, BarChart, CartesianGrid, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { EmptyState } from '../../../shared/components/Feedback'
import { PageHeader } from '../../../shared/components/PageHeader'
import { priorities, priorityLabels, statuses, statusLabels } from '../../../shared/types/work'
import type { Statistics } from '../api/dashboardApi'

export function DashboardPresenter({ statistics, refreshing }: { statistics: Statistics; refreshing: boolean }) {
  const metrics = {
    'Total tasks': statistics.total, Completed: statistics.completed, 'In progress': statistics.inProgress,
    Overdue: statistics.overdue, Completion: statistics.completionPercentage + '%',
  }
  const colors = ['#8996aa', '#485bca', '#25836e']
  const statusData = statuses.map((status, index) => ({
    name: statusLabels[status], value: statistics.byStatus[status], fill: colors[index],
  }))
  const fills = ['#8996aa', '#485bca', '#b84f58']
  const priorityData = priorities.map((priority, index) => ({
    name: priorityLabels[priority], value: statistics.byPriority[priority], fill: fills[index],
  }))
  return <Stack spacing={3}>
    <PageHeader title="Dashboard" description="Monitor task progress and deadlines across your workspace." />
    {refreshing && <LinearProgress aria-label="Refreshing dashboard" />}
    <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: {
      xs: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(5, minmax(0, 1fr))',
    } }}>
      {Object.entries(metrics).map(([label, value]) => <Card key={label}><CardContent>
        <Typography color="text.secondary">{label}</Typography>
        <Typography variant="h4" component="p" sx={{ mt: 1 }}>{value}</Typography>
      </CardContent></Card>)}
    </Box>
    {statistics.total === 0 ? <EmptyState title="No task activity yet" detail="Create a task to populate the charts." /> :
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', lg: 'repeat(2, minmax(0, 1fr))' } }}>
        <Card><CardContent>
          <Typography variant="h6" component="h2">Tasks by status</Typography>
          <Box sx={{ height: 275 }} role="img" aria-label={statusData.map(({ name, value }) => name + ': ' + value).join(', ')}>
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <PieChart><Pie data={statusData} innerRadius={54} outerRadius={84} dataKey="value" isAnimationActive={false} />
                <Tooltip /><Legend /></PieChart>
            </ResponsiveContainer>
          </Box>
        </CardContent></Card>
        <Card><CardContent>
          <Typography variant="h6" component="h2">Tasks by priority</Typography>
          <Box sx={{ height: 275 }} role="img" aria-label={priorityData.map(({ name, value }) => name + ': ' + value).join(', ')}>
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <BarChart data={priorityData} margin={{ top: 16, right: 12, left: 0 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="name" /><YAxis allowDecimals={false} width={32} /><Tooltip />
                <Bar name="Tasks" dataKey="value" maxBarSize={50} radius={[5, 5, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </CardContent></Card>
      </Box>}
  </Stack>
}
