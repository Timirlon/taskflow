import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Card, CardContent, Stack, TextField, Typography } from '@mui/material'
import { Navigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../../../app/store/hooks'
import { errorMessage } from '../../../shared/api/error'
import { notify } from '../../notifications'
import { useLoginMutation } from '../api/authApi'
import { signedIn } from '../store/authSlice'

export function LoginPage() {
  const profile = useAppSelector((state) => state.auth.profile)
  const dispatch = useAppDispatch()
  const [login, result] = useLoginMutation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  if (profile) return <Navigate to="/" replace />

  async function submit(event: FormEvent) {
    event.preventDefault()
    try {
      dispatch(signedIn(await login({ username, password }).unwrap()))
      dispatch(notify('Signed in successfully.', 'success'))
    } catch (error) {
      dispatch(notify(errorMessage(error, 'Sign-in failed.'), 'error'))
    }
  }

  return <Box sx={{ minHeight: '100dvh', display: 'grid', placeItems: 'center', p: 2 }}>
    <Card sx={{ width: '100%', maxWidth: 420 }}>
      <CardContent sx={{ p: 4 }}>
        <Stack component="form" onSubmit={submit} spacing={2.5}>
          <Typography color="primary" fontWeight={800}>TaskFlow</Typography>
          <Typography variant="h4" component="h1">Sign in</Typography>
          {result.error && <Alert severity="error">{errorMessage(result.error, 'Sign-in failed.')}</Alert>}
          <TextField label="Username" autoComplete="username" required value={username}
            onChange={(event) => setUsername(event.target.value)} />
          <TextField label="Password" type="password" autoComplete="current-password" required
            value={password} onChange={(event) => setPassword(event.target.value)} />
          <Button type="submit" variant="contained" disabled={result.isLoading}>
            {result.isLoading ? 'Signing in…' : 'Sign in'}
          </Button>
          <Alert severity="info">Demo credentials · demo / TaskFlowDemo2026</Alert>
        </Stack>
      </CardContent>
    </Card>
  </Box>
}
