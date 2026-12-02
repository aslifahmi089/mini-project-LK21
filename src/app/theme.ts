import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#f97316', contrastText: '#111111' },
    background: { default: '#0b0b0b', paper: '#141414' },
    text: { primary: '#f5f5f5', secondary: '#a3a3a3' },
  },
  shape: { borderRadius: 0 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          position: 'relative',
          isolation: 'isolate',
          minWidth: 320,
          minHeight: '100vh',
          backgroundColor: '#0b0b0b',
          color: '#f9fafb',
          '&::before': {
            content: '""',
            position: 'fixed',
            inset: 0,
            zIndex: -1,
            background: "url('/cinema-background.jpg') center / cover no-repeat",
            opacity: 0.6,
            pointerEvents: 'none',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 0, fontWeight: 700 },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundColor: 'rgba(255, 255, 255, 0.035)',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(255, 255, 255, 0.22)',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: 'rgba(249, 115, 22, 0.7)',
          },
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: 0 },
      },
    },
  },
})
