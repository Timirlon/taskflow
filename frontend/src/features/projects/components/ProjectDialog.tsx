import { useState, type FormEvent } from 'react'
import { Alert, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField } from '@mui/material'
import type { Project, ProjectInput } from '../api/projectsApi'

type Props = { project?: Project; pending: boolean; error?: string; onClose: () => void; onSave: (input: ProjectInput) => void }

export function ProjectDialog({ project, pending, error, onClose, onSave }: Props) {
  const [name, setName] = useState(project?.name ?? '')
  const [description, setDescription] = useState(project?.description ?? '')
  function submit(event: FormEvent) {
    event.preventDefault()
    if (!pending && name.trim()) onSave({ name: name.trim(), description })
  }
  return <Dialog fullWidth maxWidth="sm" open onClose={pending ? undefined : onClose} aria-labelledby="project-dialog-title">
    <form onSubmit={submit}>
      <DialogTitle id="project-dialog-title">{project ? 'Edit project' : 'Create project'}</DialogTitle>
      <DialogContent><Stack spacing={2} sx={{ pt: 1 }}>
        {error && <Alert severity="error">{error}</Alert>}
        <TextField label="Name" autoFocus required value={name} slotProps={{ htmlInput: { maxLength: 120 } }}
          onChange={(event) => setName(event.target.value)} />
        <TextField label="Description" multiline minRows={3} value={description}
          slotProps={{ htmlInput: { maxLength: 2000 } }} onChange={(event) => setDescription(event.target.value)} />
      </Stack></DialogContent>
      <DialogActions>
        <Button disabled={pending} onClick={onClose}>Cancel</Button>
        <Button type="submit" variant="contained" disabled={pending || !name.trim()}>
          {pending ? 'Saving…' : project ? 'Save changes' : 'Create project'}
        </Button>
      </DialogActions>
    </form>
  </Dialog>
}
