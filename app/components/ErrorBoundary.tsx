import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; retry: () => void }>;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

const DefaultErrorFallback = ({ error, retry }: { error: Error; retry: () => void }) => {
  return (
    <div className="min-h-screen bg-gradient-dystopian flex items-center justify-center p-4">
      <div className="max-w-lg w-full bg-dark-200 border border-danger-500 rounded-lg p-8 text-center">
        <div className="text-6xl mb-6 animate-pulse">⚠️</div>
        
        <h1 className="text-2xl font-bold text-danger-400 mb-4">
          SYSTEM MALFUNCTION DETECTED
        </h1>
        
        <div className="bg-dark-300 border border-gray-800 rounded p-4 mb-6 font-mono text-sm">
          <div className="text-primary-400 mb-2">ERROR LOG:</div>
          <div className="text-gray-400 text-left overflow-auto max-h-32">
            {error.message}
          </div>
        </div>
        
        <p className="text-gray-400 mb-6 text-sm">
          A critical error has occurred in the mutation catalog system. 
          Our biotech engineers have been notified and are working to restore functionality.
        </p>
        
        <div className="flex gap-4 justify-center">
          <button 
            onClick={retry}
            className="btn-primary"
          >
            RETRY OPERATION
          </button>
          
          <button 
            onClick={() => window.location.href = '/'}
            className="btn-ghost"
          >
            RETURN TO HOMEPAGE
          </button>
        </div>
        
        <p className="text-xs text-gray-600 mt-6">
          If this error persists, please contact our support hotline at 1-800-POST-HUMAN
        </p>
      </div>
    </div>
  );
};

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log to monitoring service in production
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  retry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError && this.state.error) {
      const FallbackComponent = this.props.fallback || DefaultErrorFallback;
      return <FallbackComponent error={this.state.error} retry={this.retry} />;
    }

    return this.props.children;
  }
}