import { useState } from 'react'
import { useAppDispatch } from '../../../app/store/hooks'
import { errorMessage } from '../../../shared/api/error'
import { ConfirmDialog } from '../../../shared/components/ConfirmDialog'
import { useDebouncedValue } from '../../../shared/hooks/useDebouncedValue'
import type { ProjectOption } from '../../../shared/types/work'
import { notify } from '../../notifications'
import { useCreateTaskMutation, useDeleteTaskMutation, useTasksQuery, useUpdateTaskMutation,
  type Task, type TaskFilters, type TaskInput } from '../api/tasksApi'
import { TaskDialog } from '../components/TaskDialog'
import { TasksPresenter } from '../components/TasksPresenter'

type Mode = { kind: 'create' } | { kind: 'edit' | 'delete'; task: Task }
type Props = {
  projects: ProjectOption[]; projectId?: number; projectsLoading?: boolean
  projectsError?: unknown; retryProjects?: () => void
}

export function TasksContainer({ projects, projectId, projectsLoading, projectsError, retryProjects }: Props) {
  const dispatch = useAppDispatch()
  const [filters, setFilters] = useState<TaskFilters>({})
  const [dialog, setDialog] = useState<Mode>()
  const [formError, setFormError] = useState<string>()
  const search = useDebouncedValue(filters.search?.trim(), 300)
  const selectedProject = projects.some((project) => project.id === filters.projectId) ? filters.projectId : undefined
  const query = useTasksQuery({ ...filters, search, projectId: projectId ?? selectedProject })
  const [create, creating] = useCreateTaskMutation()
  const [update, updating] = useUpdateTaskMutation()
  const [remove, removing] = useDeleteTaskMutation()

  function open(mode: Mode) {
    setFormError(undefined)
    setDialog(mode)
  }
  async function save(body: TaskInput) {
    const editing = dialog?.kind === 'edit'
    try {
      if (editing) await update({ id: dialog.task.id, body }).unwrap()
      else await create(body).unwrap()
      setDialog(undefined)
      dispatch(notify(editing ? 'Task updated.' : 'Task created.', 'success'))
    } catch (error) {
      const message = errorMessage(error, 'Could not save the task.')
      setFormError(message)
      dispatch(notify(message, 'error'))
    }
  }
  async function deleteTask() {
    if (dialog?.kind !== 'delete') return
    try {
      await remove(dialog.task.id).unwrap()
      setDialog(undefined)
      dispatch(notify('Task deleted.', 'success'))
    } catch (error) {
      dispatch(notify(errorMessage(error, 'Could not delete the task.'), 'error'))
    }
  }

  const error = projectsError || query.error
  return <>
    <TasksPresenter tasks={query.currentData ?? []} projects={projects} filters={filters} fixedProject={projectId !== undefined}
      loading={Boolean(projectsLoading || (!query.currentData && query.isFetching))}
      refreshing={query.isFetching} error={error ? errorMessage(error) : undefined}
      onRetry={() => { if (projectsError) retryProjects?.(); if (query.error) void query.refetch() }}
      onFilters={setFilters} onCreate={() => open({ kind: 'create' })}
      onEdit={(task) => open({ kind: 'edit', task })} onDelete={(task) => open({ kind: 'delete', task })} />
    {dialog && dialog.kind !== 'delete' && <TaskDialog task={dialog.kind === 'edit' ? dialog.task : undefined}
      projects={projects} projectId={projectId} pending={creating.isLoading || updating.isLoading}
      error={formError} onSave={save} onClose={() => setDialog(undefined)} />}
    {dialog?.kind === 'delete' && <ConfirmDialog title="Delete task?" detail={'Delete “' + dialog.task.title + '” permanently?'}
      pending={removing.isLoading} onClose={() => setDialog(undefined)} onConfirm={deleteTask} />}
  </>
}
