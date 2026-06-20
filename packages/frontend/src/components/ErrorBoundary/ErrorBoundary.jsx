import { Component } from 'react';

/**
 * Error Boundary — class component (required by React for error boundaries).
 * Demonstrates that we know when class components are still necessary.
 * Catches render/lifecycle errors in the subtree and shows a fallback.
 */
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // In production this would go to Sentry
    console.error('ErrorBoundary caught:', error, info.componentStack);
  }

  render() {
    const { hasError, error } = this.state;
    const { children, fallback } = this.props;

    if (hasError) {
      if (fallback) return fallback(error);
      return (
        <div role="alert" style={{ padding: '1rem', color: 'var(--color-danger)' }}>
          <h2>Something went wrong</h2>
          <p>{error?.message}</p>
          <button type="button" onClick={() => this.setState({ hasError: false, error: null })}>
            Try again
          </button>
        </div>
      );
    }

    return children;
  }
}

export default ErrorBoundary;
