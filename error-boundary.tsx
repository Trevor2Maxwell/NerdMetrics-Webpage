import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="page-wrap">
          <h1 className="page-title">Something went wrong.</h1>
          <button className="button-primary" onClick={() => window.location.reload()} type="button">
            Reload the page
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
