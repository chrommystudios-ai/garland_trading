import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

export interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    this.props.onError?.(error, errorInfo);
  }

  private handleReload = (): void => {
    window.location.reload();
  };

  private handleReturnHome = (): void => {
    this.setState({ hasError: false }, () => {
      window.location.assign('/');
    });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      return (
        <div
          role="alert"
          aria-live="assertive"
          className="min-h-screen bg-bg-primary text-fg-primary flex flex-col items-center justify-center px-6 py-20 text-center"
        >
          <p className="text-[11px] uppercase tracking-[0.22em] text-fg-muted mb-4">
            GARLAND TRADING
          </p>
          <h1 className="font-[var(--font-serif)] text-4xl md:text-6xl uppercase tracking-[0.02em] text-fg-primary">
            Something Went Wrong
          </h1>
          <p className="text-sm text-fg-secondary mt-5 max-w-md leading-relaxed">
            An unexpected interruption occurred while rendering this view. Please reload the page
            or return to the home showroom.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={this.handleReload}
              className="px-7 py-3.5 bg-fg-primary text-fg-on-primary text-[11px] uppercase tracking-[0.22em] cursor-pointer hover:bg-accent-blue transition-colors"
            >
              Reload Page
            </button>
            <button
              type="button"
              onClick={this.handleReturnHome}
              className="px-7 py-3.5 border border-fg-primary/50 text-fg-primary text-[11px] uppercase tracking-[0.22em] cursor-pointer hover:bg-fg-primary hover:text-bg-primary transition-colors"
            >
              Return Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
