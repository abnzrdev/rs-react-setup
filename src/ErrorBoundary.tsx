import { Component } from 'react';
import type { ReactNode, ErrorInfo } from 'react';

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
  };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Error Boundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section role="alert">
          <h1>Something went wrong.</h1>
          <p>Please try again.</p>

          <button onClick={() => this.setState({ hasError: false })}>Try Again</button>
        </section>
      );
    }

    return this.props.children;
  }
}
