import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 text-center">
      <p className="text-5xl font-bold text-blue-600">404</p>
      <h1 className="mt-3 text-2xl font-bold text-gray-900">Page not found</h1>
      <p className="mt-2 text-gray-600">
        The page you're looking for doesn't exist or has moved.
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Link
          to="/"
          className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
        >
          Go home
        </Link>
        <Link
          to="/search"
          className="rounded-lg border border-gray-300 bg-white px-5 py-2 font-medium text-gray-700 hover:bg-gray-100"
        >
          Search a medicine
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;