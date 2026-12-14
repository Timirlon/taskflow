import { AppProviders } from './app/providers/AppProviders'
import { AppRouter } from './app/router/AppRouter'
import { SessionGate } from './features/auth'
import { NotificationHost } from './features/notifications'

export function App() {
  return <AppProviders>
    <SessionGate><AppRouter /></SessionGate>
    <NotificationHost />
  </AppProviders>
}
