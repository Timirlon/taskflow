import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { TasksPresenter } from './TasksPresenter'
import type { Task } from '../api/tasksApi'

afterEach(cleanup)

const task: Task = {
  id: 1, title: 'Review chapter', description: null, status: 'IN_PROGRESS', priority: 'HIGH',
  projectId: 2, dueDate: '2026-12-14', createdAt: '', updatedAt: '',
}
const props = {
  projects: [{ id: 2, name: 'Research' }], filters: {}, loading: false, refreshing: false,
  onRetry: vi.fn(), onFilters: vi.fn(), onCreate: vi.fn(), onEdit: vi.fn(), onDelete: vi.fn(),
}

describe('TasksPresenter', () => {
  it('renders task and project labels and passes the selected task to the edit handler', () => {
    render(<TasksPresenter {...props} tasks={[task]} />)
    expect(screen.getByRole('table', { name: 'Tasks' })).toBeTruthy()
    expect(screen.getByText('In progress')).toBeTruthy()
    expect(screen.getByText('Research')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Edit Review chapter' }))
    expect(props.onEdit).toHaveBeenCalledWith(task)
  })

  it('renders a distinct empty state', () => {
    render(<TasksPresenter {...props} tasks={[]} />)
    expect(screen.getByText('No tasks found')).toBeTruthy()
  })
})
