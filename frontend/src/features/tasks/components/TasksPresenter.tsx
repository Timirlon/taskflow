import { Button, Chip, LinearProgress, MenuItem, Paper, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material'
import { EmptyState, LoadingBlock, RequestError } from '../../../shared/components/Feedback'
import { PageHeader } from '../../../shared/components/PageHeader'
import { priorities, priorityLabels, statuses, statusLabels, type ProjectOption } from '../../../shared/types/work'
import { formatDate } from '../../../shared/utils/date'
import type { Task, TaskFilters } from '../api/tasksApi'

type Props = {
  tasks: Task[]; projects: ProjectOption[]; filters: TaskFilters; fixedProject?: boolean
  loading: boolean; refreshing: boolean; error?: string; onRetry: () => void
  onFilters: (filters: TaskFilters) => void; onCreate: () => void
  onEdit: (task: Task) => void; onDelete: (task: Task) => void
}
const statusColors = { TODO: 'default', IN_PROGRESS: 'info', DONE: 'success' } as const
const priorityColors = { LOW: 'default', MEDIUM: 'warning', HIGH: 'error' } as const

export function TasksPresenter(props: Props) {
  const { tasks, projects, filters, onFilters, fixedProject } = props
  const projectNames = new Map(projects.map(({ id, name }) => [id, name]))
  return <Stack spacing={3}>
    <PageHeader title={fixedProject ? 'Project tasks' : 'Tasks'}
      action={<Button variant="contained" onClick={props.onCreate} disabled={props.loading || !!props.error}>New task</Button>} />
    <Paper variant="outlined" sx={{ p: 2 }}><Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
      <TextField size="small" label="Search tasks" value={filters.search ?? ''} fullWidth
        onChange={(event) => onFilters({ ...filters, search: event.target.value })} />
      <TextField select size="small" label="Status" value={filters.status ?? 'all'} sx={{ minWidth: 145 }}
        onChange={(event) => onFilters({ ...filters, status: event.target.value === 'all' ? undefined : event.target.value as TaskFilters['status'] })}>
        <MenuItem value="all">All statuses</MenuItem>
        {statuses.map((status) => <MenuItem key={status} value={status}>{statusLabels[status]}</MenuItem>)}
      </TextField>
      <TextField select size="small" label="Priority" value={filters.priority ?? 'all'} sx={{ minWidth: 145 }}
        onChange={(event) => onFilters({ ...filters, priority: event.target.value === 'all' ? undefined : event.target.value as TaskFilters['priority'] })}>
        <MenuItem value="all">All priorities</MenuItem>
        {priorities.map((priority) => <MenuItem key={priority} value={priority}>{priorityLabels[priority]}</MenuItem>)}
      </TextField>
      {!fixedProject && <TextField select size="small" label="Project"
        value={filters.projectId && projectNames.has(filters.projectId) ? filters.projectId : 'all'} sx={{ minWidth: 170 }}
        onChange={(event) => onFilters({ ...filters, projectId: event.target.value === 'all' ? undefined : Number(event.target.value) })}>
        <MenuItem value="all">All projects</MenuItem>
        {projects.map((project) => <MenuItem key={project.id} value={project.id}>{project.name}</MenuItem>)}
      </TextField>}
    </Stack></Paper>
    {props.error ? <RequestError message={props.error} retry={props.onRetry} /> : props.loading ? <LoadingBlock /> :
      <Stack spacing={1}>
        {props.refreshing && <LinearProgress aria-label="Refreshing tasks" />}
        {tasks.length === 0 ? <EmptyState title="No tasks found" detail="Create a task or adjust the filters." /> :
          <TableContainer component={Paper} variant="outlined"><Table aria-label="Tasks" sx={{ minWidth: 680 }}>
            <TableHead><TableRow>
              <TableCell>Task</TableCell><TableCell>Status</TableCell><TableCell>Priority</TableCell>
              {!fixedProject && <TableCell>Project</TableCell>}<TableCell>Deadline</TableCell><TableCell align="right">Actions</TableCell>
            </TableRow></TableHead>
            <TableBody>{tasks.map((task) => <TableRow key={task.id} hover>
              <TableCell><Typography fontWeight={650}>{task.title}</Typography>
                {task.description && <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>{task.description}</Typography>}
              </TableCell>
              <TableCell><Chip size="small" label={statusLabels[task.status]} color={statusColors[task.status]} variant="outlined" /></TableCell>
              <TableCell><Chip size="small" label={priorityLabels[task.priority]} color={priorityColors[task.priority]} variant="outlined" /></TableCell>
              {!fixedProject && <TableCell>{task.projectId === null ? 'Unassigned' : projectNames.get(task.projectId) ?? '—'}</TableCell>}
              <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(task.dueDate)}</TableCell>
              <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                <Button size="small" aria-label={'Edit ' + task.title} onClick={() => props.onEdit(task)}>Edit</Button>
                <Button size="small" color="error" aria-label={'Delete ' + task.title} onClick={() => props.onDelete(task)}>Delete</Button>
              </TableCell>
            </TableRow>)}</TableBody>
          </Table></TableContainer>}
      </Stack>}
  </Stack>
}
