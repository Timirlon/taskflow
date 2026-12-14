import { useState } from 'react'
import { Avatar, Button, Divider, ListItemText, Menu, MenuItem, Typography } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../../app/store/hooks'
import { api } from '../../../shared/api/api'
import { errorMessage } from '../../../shared/api/error'
import { notify } from '../../notifications'
import { useLogoutMutation } from '../api/authApi'
import { signedOut } from '../store/authSlice'

export function ProfileMenu() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  const profile = useAppSelector((state) => state.auth.profile)
  const dispatch = useAppDispatch()
  const [logout, { isLoading }] = useLogoutMutation()
  if (!profile) return null

  async function signOut() {
    try {
      await logout().unwrap()
      setAnchor(null)
      dispatch(signedOut())
      dispatch(api.util.resetApiState())
      dispatch(notify('Signed out successfully.', 'success'))
    } catch (error) {
      dispatch(notify(errorMessage(error, 'Sign-out failed.'), 'error'))
    }
  }

  return <>
    <Button aria-label="Open profile menu" aria-haspopup="menu" aria-expanded={Boolean(anchor)}
      onClick={(event) => setAnchor(event.currentTarget)} sx={{ color: 'text.primary', gap: 1 }}>
      <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: 14 }}>{profile.fullName[0]}</Avatar>
      <Typography sx={{ display: { xs: 'none', sm: 'block' } }}>{profile.fullName}</Typography>
    </Button>
    <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
      <MenuItem disableRipple><ListItemText primary={profile.fullName} secondary={profile.email} /></MenuItem>
      <Divider />
      <MenuItem disabled={isLoading} onClick={signOut}>{isLoading ? 'Signing out…' : 'Sign out'}</MenuItem>
    </Menu>
  </>
}
