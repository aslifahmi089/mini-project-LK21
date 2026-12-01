import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'
import { Alert, Button, Container, Stack, Typography } from '@mui/material'

interface Props {
  children: ReactNode
}
interface State {
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary:', error, info.componentStack)
  }

  render() {
    if (!this.state.error) return this.props.children
    return (
      <Container maxWidth="sm" sx={{ pt: 12 }}>
        <Stack spacing={2} sx={{ alignItems: 'center', textAlign: 'center' }}>
          <Typography component="h1" variant="h4" color="white">
            Oops, layar mendadak gelap
          </Typography>
          <Alert severity="error" role="alert" sx={{ width: '100%', textAlign: 'left' }}>
            {this.state.error.message}
          </Alert>
          <Button variant="contained" onClick={() => this.setState({ error: null })}>
            Coba lagi
          </Button>
        </Stack>
      </Container>
    )
  }
}
