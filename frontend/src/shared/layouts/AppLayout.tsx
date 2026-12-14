import { AppBar, Box, Button, Drawer, List, ListItemButton, ListItemText, Toolbar, Typography } from '@mui/material'
import { useState, type ReactNode } from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const navigation = [
  { label: 'Dashboard', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Tasks', path: '/tasks' },
]
const width = 226

export function AppLayout({ profile }: { profile: ReactNode }) {
  const [open, setOpen] = useState(false)
  const sidebar = <Box component="nav" aria-label="Main navigation" sx={{ p: 2, width }}>
    <Toolbar disableGutters sx={{ px: 1 }}><Typography variant="h6" fontWeight={800} color="primary">TaskFlow</Typography></Toolbar>
    <List sx={{ mt: 2 }}>{navigation.map(({ label, path }) =>
      <ListItemButton key={path} component={NavLink} to={path} end={path === '/'} onClick={() => setOpen(false)}
        sx={{ borderRadius: 2, mb: 0.5, '&.active': { bgcolor: '#edf0ff', color: 'primary.main' } }}>
        <ListItemText primary={label} />
      </ListItemButton>)}</List>
  </Box>

  return <Box sx={{ display: 'flex', minHeight: '100dvh' }}>
    <Drawer variant="permanent" sx={{ width, flexShrink: 0, display: { xs: 'none', md: 'block' } }}>{sidebar}</Drawer>
    <Drawer open={open} onClose={() => setOpen(false)} sx={{ display: { md: 'none' } }}>{sidebar}</Drawer>
    <Box sx={{ minWidth: 0, flex: 1 }}>
      <AppBar position="sticky" color="inherit" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar sx={{ justifyContent: 'space-between', gap: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button onClick={() => setOpen(true)} sx={{ display: { md: 'none' } }}>Menu</Button>
            <Typography fontWeight={700}>Workspace</Typography>
          </Box>
          {profile}
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ px: { xs: 2, sm: 3, lg: 4 }, py: 4, maxWidth: 1600, mx: 'auto' }}><Outlet /></Box>
    </Box>
  </Box>
}
