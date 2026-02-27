import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../auth/AuthContext";

export default function Navbar() {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    auth?.logout();
    setIsOpen(false);
    navigate("/login");
  };

  const handleNavigate = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-4 shadow-md">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        {/* Logo */}
        <h1 className="text-xl font-bold">📚 Library System</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center">
          <Link to="/" className="hover:text-gray-200">
            Home
          </Link>
          <Link to="/books" className="hover:text-gray-200">
            Books
          </Link>
          <Link to="/about" className="hover:text-gray-200">
            About
          </Link>
          <Link to="/contact" className="hover:text-gray-200">
            Contact
          </Link>

          {!auth?.token ? (
            <>
              <Link to="/login" className="hover:text-gray-200">
                Login
              </Link>
              <Link to="/register" className="hover:text-gray-200">
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600"
            >
              Logout
            </button>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-4 space-y-4 flex flex-col max-w-6xl mx-auto">
          <Link
            to="/"
            onClick={handleNavigate}
            className="hover:text-gray-200"
          >
            Home
          </Link>

          <Link
            to="/books"
            onClick={handleNavigate}
            className="hover:text-gray-200"
          >
            Books
          </Link>

          <Link
            to="/about"
            onClick={handleNavigate}
            className="hover:text-gray-200"
          >
            About
          </Link>

          <Link
            to="/contact"
            onClick={handleNavigate}
            className="hover:text-gray-200"
          >
            Contact
          </Link>

          {!auth?.token ? (
            <>
              <Link
                to="/login"
                onClick={handleNavigate}
                className="hover:text-gray-200"
              >
                Login
              </Link>

              <Link
                to="/register"
                onClick={handleNavigate}
                className="hover:text-gray-200"
              >
                Register
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-2 rounded hover:bg-red-600 text-left"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
}