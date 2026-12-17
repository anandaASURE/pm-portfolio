import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error',
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Application render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF9F6] text-[#0B0B0C] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border-[2px] border-[#0B0B0C] rounded-[4px] p-6 shadow-[4px_4px_0px_0px_#0B0B0C] space-y-3">
            <h1 className="font-display text-xl font-extrabold">Unable to render page</h1>
            <p className="text-sm text-[#27272A]">
              A browser runtime error occurred while loading the portfolio:
            </p>
            <pre className="text-xs font-mono bg-[#F4F6FA] border border-[#0B0B0C]/20 rounded-[3px] p-3 overflow-x-auto">
              {this.state.errorMessage}
            </pre>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="brutal-interactive bg-[#FFE600] text-[#0B0B0C] px-4 py-2 text-sm font-bold cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
