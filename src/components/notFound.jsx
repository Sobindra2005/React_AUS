
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">

      <h1 className="text-9xl font-extrabold text-indigo-600">
        404
      </h1>

      <h2 className="mt-4 text-3xl font-bold text-gray-900">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-gray-500">
        Oops! The page you are looking for doesn't exist
        or may have been moved.
      </p>

      <a
        href="/"
        className="mt-8 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Back to Home
      </a>

    </div>
  );
}
