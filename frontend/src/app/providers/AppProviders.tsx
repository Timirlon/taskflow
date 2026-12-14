import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'
import type { ReactNode } from 'react'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import { store } from '../store/store'

const theme = createTheme({
  palette: {
    primary: { main: '#3e50bc' },
    background: { default: '#f5f7fb', paper: '#ffffff' },
    text: { primary: '#18223a', secondary: '#526078' },
    divider: '#e2e7f0',
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'Inter, Segoe UI, system-ui, sans-serif',
    h4: { fontWeight: 750, letterSpacing: '-0.025em' },
    h6: { fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 650 },
  },
  components: {
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiTableCell: { styleOverrides: { head: { backgroundColor: '#f8f9fc', fontWeight: 700 } } },
  },
})

export function AppProviders({ children }: { children: ReactNode }) {
  return <Provider store={store}>
    <ThemeProvider theme={theme}><CssBaseline /><BrowserRouter>{children}</BrowserRouter></ThemeProvider>
  </Provider>
}
