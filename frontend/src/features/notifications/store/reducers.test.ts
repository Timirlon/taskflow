import { describe, expect, it } from 'vitest'
import { authReducer, signedIn, signedOut } from '../../auth/store/authSlice'
import { dismiss, notificationReducer, notify } from './notificationSlice'

describe('application reducers', () => {
  it('stores and clears the signed-in profile', () => {
    const profile = { id: 1, username: 'demo', fullName: 'Morgan Lee', email: 'morgan@example.test' }
    const state = authReducer(undefined, signedIn(profile))
    expect(state.profile).toEqual(profile)
    expect(authReducer(state, signedOut()).profile).toBeNull()
  })

  it('preserves notification ordering and dismisses the selected item', () => {
    const first = notify('Task created.', 'success')
    const second = notify('Could not save.', 'error')
    const state = notificationReducer(notificationReducer(undefined, first), second)
    expect(state).toEqual([first.payload, second.payload])
    expect(notificationReducer(state, dismiss(first.payload.id))).toEqual([second.payload])
  })
})
