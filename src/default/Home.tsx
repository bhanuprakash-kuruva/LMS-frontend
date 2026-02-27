import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-10">
      <h1 className="text-5xl font-bold mb-6">
        📚 Library Management System
      </h1>

      <p className="text-lg mb-8 max-w-2xl">
        Manage books efficiently with secure authentication and role-based access.
        Designed for scalability and modern web standards.
      </p>

      <Link
        to="/books"
        className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
      >
        Explore Books
      </Link>
    </div>
  );
}