import { Component, type ErrorInfo, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Keep error handling graceful with no noisy console dump
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#07090D] p-6 text-center text-[#F4F1EA]">
          <div className="max-w-md rounded-2xl border border-[#D4AF37]/40 bg-[#0E1117] p-7 shadow-2xl">
            <h1 className="font-editorial text-xl font-bold text-[#F3D88B]">
              Ibrahim ProfileHub
            </h1>
            <p className="mt-2 text-sm text-[#C8C3B8]">
              Something interrupted the view. Tap below to reload cleanly.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#B8862D] px-5 py-2.5 text-sm font-semibold text-[#07090D] transition-opacity hover:opacity-90"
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

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
