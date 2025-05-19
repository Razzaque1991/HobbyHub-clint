import { Link, NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-hot-toast";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logOut();
      toast.success("Logged out successfully");
      navigate("/");
    } catch (error) {
      toast.error("Logout failed");
    }
  };

  return (
    <div className="bg-white shadow-md">
      <div className="navbar container mx-auto px-4 py-2 flex justify-between items-center">
        {/* Logo/Brand */}
        <Link to="/" className="text-2xl font-bold text-blue-600">
          HobbyHub
        </Link>

        {/* Main Nav */}
        <ul className="flex gap-6 items-center font-medium">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive ? "text-blue-500 font-bold" : undefined
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/groups"
              className={({ isActive }) =>
                isActive ? "text-blue-500 font-bold" : undefined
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
                    isActive ? "text-blue-500 font-bold" : undefined
                  }
                >
                  Create Group
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/my-groups"
                  className={({ isActive }) =>
                    isActive ? "text-blue-500 font-bold" : undefined
                  }
                >
                  My Groups
                </NavLink>
              </li>
            </>
          )}
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">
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
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Display Name on Hover */}
              <span
                className="
                  absolute
                  top-full
                  left-1/2
                  -translate-x-1/2
                  mt-1
                  px-3
                  py-1
                  rounded
                  bg-white
                  text-sm
                  text-gray-700
                  shadow
                  opacity-0
                  group-hover:opacity-100
                  pointer-events-none
                  transition-opacity
                  duration-300
                  whitespace-nowrap
                  z-50
                "
              >
                {user.displayName || "User"}
              </span>

              {/* Logout Icon Button */}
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
      </div>
    </div>
  );
};

export default Navbar;
