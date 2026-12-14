import { configureStore, isRejectedWithValue, type Middleware } from '@reduxjs/toolkit'
import { api } from '../../shared/api/api'
import { authReducer, signedOut } from '../../features/auth/store/authSlice'
import { notificationReducer } from '../../features/notifications/store/notificationSlice'

const sessionExpiry: Middleware = ({ dispatch }) => (next) => (action) => {
  const result = next(action)
  if (isRejectedWithValue(action) && 'arg' in action.meta && action.meta.arg
    && typeof action.meta.arg === 'object' && 'endpointName' in action.meta.arg
    && action.meta.arg.endpointName !== 'login' && action.meta.arg.endpointName !== 'me'
    && typeof action.payload === 'object' && action.payload && 'status' in action.payload
    && action.payload.status === 401) {
    dispatch(signedOut())
    dispatch(api.util.resetApiState())
  }
  return result
}

export const store = configureStore({
  reducer: { [api.reducerPath]: api.reducer, auth: authReducer, notifications: notificationReducer },
  middleware: (defaults) => defaults().concat(api.middleware, sessionExpiry),
})
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
