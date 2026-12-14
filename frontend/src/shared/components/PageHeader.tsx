import { Stack, Typography } from '@mui/material'
import type { ReactNode } from 'react'

export function PageHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'flex-start', sm: 'center' }}
    justifyContent="space-between" gap={2}>
    <div>
      <Typography component="h1" variant="h4">{title}</Typography>
      {description && <Typography color="text.secondary" sx={{ mt: 0.5 }}>{description}</Typography>}
    </div>
    {action}
  </Stack>
}
