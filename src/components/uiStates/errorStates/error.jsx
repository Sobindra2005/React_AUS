import React from 'react';

export function ErrorState({
    title = 'Something went wrong',
    message = 'We encountered an unexpected error. Please try again.',
    onRetry = () => console.log(retrying),
}) {
    return (
        <div className='min-h-screen flex justify-between items-center'>
            <div
                role="alert"
                className="flex flex-col items-center justify-center p-6 text-center rounded-lg border border-red-200 bg-red-50/50 max-w-md mx-auto"
            >
                <div className="flex items-center justify-center w-12 h-12 mb-4 rounded-full bg-red-100 text-red-600">
                    <svg
                        className="w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        aria-hidden="true"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
                        />
                    </svg>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-1">{title}</h3>
                <p className="text-sm text-gray-600 mb-5">{message}</p>

                {onRetry && (
                    <button
                        type="button"
                        onClick={onRetry}
                        className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
                    >
                        Try again
                    </button>
                )}
            </div>
        </div>
    );
}