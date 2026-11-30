import { Component } from 'react'
import type { ErrorInfo, ReactNode } from 'react'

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
      <div role="alert" className="mx-auto mt-24 max-w-md rounded-3xl bg-black/70 p-8 text-center">
        <p className="font-display text-4xl text-gold">Oops, layar mendadak gelap</p>
        <p className="mt-2 text-stone-300">{this.state.error.message}</p>
        <button
          type="button"
          onClick={() => this.setState({ error: null })}
          className="mt-5 rounded-full bg-gold px-5 py-2 font-semibold text-black"
        >
          Coba lagi
        </button>
      </div>
    )
  }
}
