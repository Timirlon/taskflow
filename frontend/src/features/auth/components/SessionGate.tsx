import { useEffect, useState, type ReactNode } from 'react'
import { useAppDispatch } from '../../../app/store/hooks'
import { errorMessage } from '../../../shared/api/error'
import { LoadingBlock, RequestError } from '../../../shared/components/Feedback'
import { useMeQuery } from '../api/authApi'
import { signedIn } from '../store/authSlice'

export function SessionGate({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch()
  const [ready, setReady] = useState(false)
  const { data, error, refetch } = useMeQuery(undefined, { skip: ready })
  const anonymous = error && 'status' in error && error.status === 401

  useEffect(() => {
    if (data) dispatch(signedIn(data))
    if (data || anonymous) setReady(true)
  }, [data, anonymous, dispatch])

  if (ready) return children
  if (error && !anonymous) return <RequestError message={errorMessage(error)} retry={refetch} />
  return <LoadingBlock />
}
