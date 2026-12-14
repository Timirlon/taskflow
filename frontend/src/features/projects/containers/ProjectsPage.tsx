import { useState } from 'react'
import { Box, Button, Card, CardActions, CardContent, LinearProgress, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'
import { useAppDispatch } from '../../../app/store/hooks'
import { errorMessage } from '../../../shared/api/error'
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog'
import { EmptyState, LoadingBlock, RequestError } from '../../../shared/components/Feedback'
import { PageHeader } from '../../../shared/components/PageHeader'
import { formatDate } from '../../../shared/utils/date'
import { notify } from '../../notifications'
import { useProjectsQuery, useCreateProjectMutation, useDeleteProjectMutation, useUpdateProjectMutation,
  type Project, type ProjectInput } from '../api/projectsApi'
import { ProjectDialog } from '../components/ProjectDialog'

type Dialog = { kind: 'create' } | { kind: 'edit' | 'delete'; project: Project }

export function ProjectsPage() {
  const projects = useProjectsQuery()
  const [create, creating] = useCreateProjectMutation()
  const [update, updating] = useUpdateProjectMutation()
  const [remove, removing] = useDeleteProjectMutation()
  const [dialog, setDialog] = useState<Dialog>()
  const [formError, setFormError] = useState<string>()
  const dispatch = useAppDispatch()

  function open(mode: Dialog) {
    setFormError(undefined)
    setDialog(mode)
  }
  async function save(body: ProjectInput) {
    const editing = dialog?.kind === 'edit'
    try {
      if (editing) await update({ id: dialog.project.id, body }).unwrap()
      else await create(body).unwrap()
      setDialog(undefined)
      dispatch(notify(editing ? 'Project updated.' : 'Project created.', 'success'))
    } catch (error) {
      const message = errorMessage(error, 'Could not save the project.')
      setFormError(message)
      dispatch(notify(message, 'error'))
    }
  }
  async function removeProject() {
    if (dialog?.kind !== 'delete') return
    try {
      await remove(dialog.project.id).unwrap()
      setDialog(undefined)
      dispatch(notify('Project deleted.', 'success'))
    } catch (error) {
      dispatch(notify(errorMessage(error, 'Could not delete the project.'), 'error'))
    }
  }

  return <Stack spacing={3}>
    <PageHeader title="Projects" description="Organize related tasks and open each project’s work list."
      action={<Button variant="contained" onClick={() => open({ kind: 'create' })}>New project</Button>} />
    {projects.isLoading && <LoadingBlock />}
    {projects.error && <RequestError message={errorMessage(projects.error)} retry={projects.refetch} />}
    {projects.data && !projects.error && <>
      {projects.isFetching && <LinearProgress aria-label="Refreshing projects" />}
      {projects.data.length === 0 ? <EmptyState title="No projects yet" detail="Create a project to group tasks." /> :
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))', xl: 'repeat(3, minmax(0, 1fr))' } }}>
          {projects.data.map((project) => <Card key={project.id} sx={{ display: 'flex', flexDirection: 'column' }}>
            <CardContent sx={{ flex: 1, overflowWrap: 'anywhere' }}>
              <Typography variant="h6" component="h2">{project.name}</Typography>
              <Typography color="text.secondary">{project.description || 'No description'}</Typography>
              <Typography variant="caption" color="text.secondary">Created {formatDate(project.createdAt)}</Typography>
            </CardContent>
            <CardActions sx={{ flexWrap: 'wrap' }}>
              <Button component={Link} to={'/projects/' + project.id}>View project</Button>
              <Button size="small" aria-label={'Edit ' + project.name} onClick={() => open({ kind: 'edit', project })}>Edit</Button>
              <Button size="small" color="error" aria-label={'Delete ' + project.name} onClick={() => open({ kind: 'delete', project })}>Delete</Button>
            </CardActions>
          </Card>)}
        </Box>}
    </>}
    {dialog && dialog.kind !== 'delete' && <ProjectDialog project={dialog.kind === 'edit' ? dialog.project : undefined}
      error={formError} pending={creating.isLoading || updating.isLoading} onSave={save} onClose={() => setDialog(undefined)} />}
    {dialog?.kind === 'delete' && <ConfirmDialog title="Delete project?"
      detail={'Delete “' + dialog.project.name + '”? Its tasks will become unassigned.'} pending={removing.isLoading}
      onClose={() => setDialog(undefined)} onConfirm={removeProject} />}
  </Stack>
}
