'use client'

import { Component } from 'react'
import type { ReactNode } from 'react'

interface ErrorBoundaryProps {
  children: ReactNode
}

interface ErrorBoundaryState {
  hasError: boolean
  message: string
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false, message: '' }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : 'Something went wrong.',
    }
  }

  private handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="max-w-md mx-auto px-5 py-20 text-center" role="alert">
          <h1 className="text-2xl font-bold mb-3">Something went wrong</h1>
          <p className="text-neutral-600 mb-6">
            {this.state.message || 'An unexpected error occurred while rendering this page.'}
          </p>
          <button
            onClick={this.handleReload}
            className="px-5 py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700"
          >
            Reload page
          </button>
        </div>
      )
    }

    return this.props.children
  }
}

