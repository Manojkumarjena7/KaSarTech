"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="text-center max-w-md px-4">
            <div className="h-16 w-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="h-8 w-8 text-red-500" aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-3">Something Went Wrong</h1>
            <p className="text-slate-600 mb-6">
              We encountered an unexpected error. Please try again, or contact us if the problem persists.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={reset}
                className="inline-flex items-center justify-center h-10 px-4 rounded-md text-sm font-medium bg-teal-600 hover:bg-teal-500 text-white transition-colors"
              >
                Try Again
              </button>
              <Link
                href="/"
                className="inline-flex items-center justify-center h-10 px-4 rounded-md text-sm font-medium bg-white border border-slate-200 hover:border-teal-600 text-slate-900 transition-colors"
              >
                Go Home
              </Link>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
