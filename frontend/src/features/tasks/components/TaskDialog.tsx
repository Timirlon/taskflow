import { useState, type FormEvent } from 'react'
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField } from '@mui/material'
import { priorities, priorityLabels, statuses, statusLabels, type ProjectOption } from '../../../shared/types/work'
import type { Task, TaskInput } from '../api/tasksApi'

type Props = {
  task?: Task; projectId?: number; projects: ProjectOption[]; pending: boolean; error?: string
  onSave: (input: TaskInput) => void; onClose: () => void
}

export function TaskDialog({ task, projectId, projects, pending, error, onSave, onClose }: Props) {
  const [draft, setDraft] = useState<TaskInput>({
    title: task?.title ?? '', description: task?.description ?? '', status: task?.status ?? 'TODO',
    priority: task?.priority ?? 'MEDIUM', projectId: task?.projectId ?? projectId ?? null,
    dueDate: task?.dueDate ?? null,
  })
  function submit(event: FormEvent) {
    event.preventDefault()
    if (!pending && draft.title.trim()) onSave({ ...draft, title: draft.title.trim() })
  }
  return <Dialog open onClose={pending ? undefined : onClose} aria-labelledby="task-dialog-title" fullWidth maxWidth="sm">
    <form onSubmit={submit}>
      <DialogTitle id="task-dialog-title">{task ? 'Edit task' : 'Create task'}</DialogTitle>
      <DialogContent><Stack spacing={2} sx={{ pt: 1 }}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField required label="Title" autoFocus value={draft.title} slotProps={{ htmlInput: { maxLength: 160 } }}
          onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
        <TextField multiline minRows={3} label="Description" value={draft.description} slotProps={{ htmlInput: { maxLength: 2000 } }}
          onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField select fullWidth label="Status" value={draft.status}
            onChange={(event) => setDraft({ ...draft, status: event.target.value as TaskInput['status'] })}>
            {statuses.map((status) => <MenuItem key={status} value={status}>{statusLabels[status]}</MenuItem>)}
          </TextField>
          <TextField select fullWidth label="Priority" value={draft.priority}
            onChange={(event) => setDraft({ ...draft, priority: event.target.value as TaskInput['priority'] })}>
            {priorities.map((priority) => <MenuItem key={priority} value={priority}>{priorityLabels[priority]}</MenuItem>)}
          </TextField>
        </Stack>
        <TextField select label="Project" value={draft.projectId ?? 'none'}
          onChange={(event) => setDraft({ ...draft, projectId: event.target.value === 'none' ? null : Number(event.target.value) })}>
          <MenuItem value="none">Unassigned</MenuItem>
          {projects.map((project) => <MenuItem key={project.id} value={project.id}>{project.name}</MenuItem>)}
        </TextField>
        <TextField type="date" label="Deadline" value={draft.dueDate ?? ''} slotProps={{ inputLabel: { shrink: true } }}
          onChange={(event) => setDraft({ ...draft, dueDate: event.target.value || null })} />
      </Stack></DialogContent>
      <DialogActions>
        <Button disabled={pending} onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="contained" disabled={pending || !draft.title.trim()}>
          {pending ? 'Saving…' : task ? 'Save changes' : 'Create task'}
        </Button>
      </DialogActions>
    </form>
  </Dialog>
}
