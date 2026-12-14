import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it } from 'vitest'
import { DashboardPresenter } from './DashboardPresenter'

afterEach(cleanup)

it('displays zero completion and an empty chart state for a new workspace', () => {
  render(<DashboardPresenter refreshing={false} statistics={{
    total: 0, completed: 0, inProgress: 0, overdue: 0, completionPercentage: 0,
    byStatus: { TODO: 0, IN_PROGRESS: 0, DONE: 0 }, byPriority: { LOW: 0, MEDIUM: 0, HIGH: 0 },
  }} />)
  expect(screen.getByText('0%')).toBeTruthy()
  expect(screen.getByText('No task activity yet')).toBeTruthy()
})
