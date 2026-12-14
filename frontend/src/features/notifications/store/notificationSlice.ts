import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'

export type Notice = { id: string; message: string; severity: 'success' | 'error' }
const slice = createSlice({
  name: 'notifications',
  initialState: [] as Notice[],
  reducers: {
    notify: {
      reducer: (state, action: PayloadAction<Notice>) => { state.push(action.payload) },
      prepare: (message: string, severity: Notice['severity']) => ({ payload: { id: nanoid(), message, severity } }),
    },
    dismiss: (state, action: PayloadAction<string>) => state.filter((notice) => notice.id !== action.payload),
  },
})
export const { notify, dismiss } = slice.actions
export const notificationReducer = slice.reducer
