import { Alert, Button, Paper, Skeleton, Stack, Typography } from '@mui/material'

export function LoadingBlock() {
  return <Stack role="status" aria-label="Loading" spacing={2}>
    <Skeleton variant="rounded" height={64} />
    <Skeleton variant="rounded" height={128} />
    <Skeleton variant="rounded" height={64} />
  </Stack>
}

export function RequestError({ message, retry }: { message: string; retry: () => void }) {
  return <Alert severity="error" action={<Button color="inherit" onClick={retry}>Retry</Button>}>{message}</Alert>
}

export function EmptyState({ title, detail }: { title: string; detail: string }) {
  return <Paper variant="outlined" sx={{ p: 4, textAlign: 'center' }}>
    <Typography variant="h6">{title}</Typography>
    <Typography color="text.secondary">{detail}</Typography>
  </Paper>
}
