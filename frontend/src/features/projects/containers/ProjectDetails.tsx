import { Button, Stack, Typography } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import { errorMessage } from '../../../shared/api/error'
import { EmptyState, LoadingBlock, RequestError } from '../../../shared/components/Feedback'
import { PageHeader } from '../../../shared/components/PageHeader'
import { formatDate } from '../../../shared/utils/date'
import { useProjectQuery, useProjectsQuery } from '../api/projectsApi'
import { TasksContainer } from '../../tasks'

export function ProjectDetails() {
  const { id } = useParams()
  const projectId = Number(id)
  const valid = Number.isSafeInteger(projectId) && projectId > 0
  const project = useProjectQuery(projectId, { skip: !valid })
  const projects = useProjectsQuery(undefined, { skip: !valid })

  return <Stack spacing={3}>
    <div><Button component={Link} to="/projects">Back to projects</Button></div>
    {!valid ? <EmptyState title="Project not found" detail="Choose a project from the project list." /> :
      project.error ? <RequestError message={errorMessage(project.error)} retry={project.refetch} /> :
      !project.currentData ? <LoadingBlock /> : <>
        <div>
          <PageHeader title={project.currentData.name} description={project.currentData.description ?? undefined} />
          <Typography variant="caption" color="text.secondary">Created {formatDate(project.currentData.createdAt)}</Typography>
        </div>
        <TasksContainer key={projectId} projectId={projectId} projects={projects.data ?? []}
          projectsLoading={projects.isLoading} projectsError={projects.error} retryProjects={projects.refetch} />
      </>}
  </Stack>
}
