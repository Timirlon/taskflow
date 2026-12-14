import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@mui/material'

type Props = { title: string; detail: string; pending: boolean; onClose: () => void; onConfirm: () => void }

export function ConfirmDialog({ title, detail, pending, onClose, onConfirm }: Props) {
  return <Dialog open onClose={pending ? undefined : onClose} aria-labelledby="confirm-title" fullWidth maxWidth="xs">
    <DialogTitle id="confirm-title">{title}</DialogTitle>
    <DialogContent><DialogContentText>{detail}</DialogContentText></DialogContent>
    <DialogActions>
      <Button disabled={pending} onClick={onClose} autoFocus>Cancel</Button>
      <Button disabled={pending} color="error" variant="contained" onClick={onConfirm}>
        {pending ? 'Deleting…' : 'Delete'}
      </Button>
    </DialogActions>
  </Dialog>
}
