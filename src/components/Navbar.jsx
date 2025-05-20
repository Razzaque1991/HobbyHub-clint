import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-hot-toast";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logOut();
      toast.success("Logged out successfully");
      navigate("/");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const commonNavLinks = (
    <>
      <li>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-500 font-bold" : "hover:text-blue-500"
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to="/groups"
          className={({ isActive }) =>
            isActive ? "text-blue-500 font-bold" : "hover:text-blue-500"
          }
        >
          All Groups
        </NavLink>
      </li>
      {user && (
        <>
          <li>
            <NavLink
              to="/create-group"
              className={({ isActive }) =>
                isActive ? "text-blue-500 font-bold" : "hover:text-blue-500"
              }
            >
              Create Group
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/my-groups"
              className={({ isActive }) =>
                isActive ? "text-blue-500 font-bold" : "hover:text-blue-500"
              }
            >
              My Groups
            </NavLink>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Brand */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          HobbyHub
        </Link>

        {/* Desktop & Tablet Nav */}
        <ul className="hidden md:flex gap-6 items-center font-medium">
          {commonNavLinks}
        </ul>

        {/* Right Actions (Desktop & Tablet) */}
        <div className="hidden md:flex items-center gap-4">
          {!user ? (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">
                Login
              </Link>
              <Link to="/register" className="btn btn-outline btn-sm">
                Register
              </Link>
            </>
          ) : (
            <div className="flex items-center gap-3 relative group">
              {/* Profile Image */}
              <div className="w-10 h-10 rounded-full border overflow-hidden">
                <img
                  src={user.photoURL || "/default-avatar.png"}
                  alt="User"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Name on Hover */}
              <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 px-3 py-1 bg-white text-sm text-gray-700 shadow rounded opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-50">
                {user.displayName || "User"}
              </span>

              {/* Logout Button */}
              <button
                onClick={handleLogout}
                className="text-red-500 hover:text-red-700"
                title="Logout"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H7a2 2 0 01-2-2V7a2 2 0 012-2h4a2 2 0 012 2v1"
                  />
                </svg>
              </button>
            </div>
          )}
        </div>

        {/* Hamburger (Mobile) */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            <svg
              className="w-6 h-6 text-gray-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isMenuOpen && (
        <div className="md:hidden px-4 pb-4">
          <ul className="flex flex-col gap-4 font-medium">{commonNavLinks}</ul>
          <div className="mt-4 flex flex-col gap-2">
            {!user ? (
              <>
                <Link to="/login" className="btn btn-outline btn-sm w-full">
                  Login
                </Link>
                <Link to="/register" className="btn btn-outline btn-sm w-full">
                  Register
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="btn btn-outline btn-sm w-full text-red-500"
              >
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
