/**
 * Error Boundary component for handling errors gracefully
 */
"use client";

import React, { ReactNode, useState, useEffect } from "react";

type Props = {
  children: ReactNode;
  fallback?: ReactNode;
};

type State = {
  hasError: boolean;
  error?: Error;
};

export default function ErrorBoundary({ children, fallback }: Props) {
  const [state, setState] = useState<State>({ hasError: false });

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      setState({ hasError: true, error: event.error });
    };

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

  if (state.hasError) {
    return (
      fallback || (
        <div className="border-2 border-red-300 bg-red-50 rounded-lg p-6 text-center">
          <h2 className="text-lg font-bold text-red-800 mb-2">
            Something went wrong
          </h2>
          <p className="text-red-700 text-sm">
            {state.error?.message || "An unexpected error occurred"}
          </p>
          <button
            onClick={() => setState({ hasError: false })}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
          >
            Try again
          </button>
        </div>
      )
    );
  }

  return <>{children}</>;
}
