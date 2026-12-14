import { Alert, Snackbar } from '@mui/material'
import { useAppDispatch, useAppSelector } from '../../../app/store/hooks'
import { dismiss } from '../store/notificationSlice'

export function NotificationHost() {
  const notice = useAppSelector((state) => state.notifications[0])
  const dispatch = useAppDispatch()
  if (!notice) return null

  const close = () => dispatch(dismiss(notice.id))
  return <Snackbar key={notice.id} open autoHideDuration={6000} onClose={(_, reason) => {
    if (reason !== 'clickaway') close()
  }} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
    <Alert severity={notice.severity} variant="filled" onClose={close}>{notice.message}</Alert>
  </Snackbar>
}
