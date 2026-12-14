import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type Profile = { id: number; username: string; fullName: string; email: string }

const initialState: { profile: Profile | null } = { profile: null }
const slice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signedIn: (state, action: PayloadAction<Profile>) => { state.profile = action.payload },
    signedOut: (state) => { state.profile = null },
  },
})
export const { signedIn, signedOut } = slice.actions
export const authReducer = slice.reducer
