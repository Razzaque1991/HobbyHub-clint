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
        <Link to="/" className="text-2xl font-bold text-blue-600">HobbyHub</Link>

        {/* Main Nav */}
        <ul className="flex gap-6 items-center font-medium">
          <li><NavLink to="/" className={({ isActive }) => isActive ? "text-blue-500 font-bold" : ""}>Home</NavLink></li>
          <li><NavLink to="/groups" className={({ isActive }) => isActive ? "text-blue-500 font-bold" : ""}>All Groups</NavLink></li>

          {user && (
            <>
              <li><NavLink to="/create-group" className={({ isActive }) => isActive ? "text-blue-500 font-bold" : ""}>Create Group</NavLink></li>
              <li><NavLink to="/my-groups" className={({ isActive }) => isActive ? "text-blue-500 font-bold" : ""}>My Groups</NavLink></li>
            </>
          )}
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {!user ? (
            <>
              <Link to="/login" className="btn btn-outline btn-sm">Login</Link>
              <Link to="/register" className="btn btn-outline btn-sm">Register</Link>
            </>
          ) : (
            <div className="dropdown dropdown-end">
              <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                <div className="w-10 rounded-full border">
                  <img src={user.photoURL || "/default-avatar.png"} alt="User" />
                </div>
              </label>
              <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-white rounded-box w-52">
                <li className="text-center">
                  <span className="font-semibold">{user.displayName || "User"}</span>
                </li>
                <li>
                  <button onClick={handleLogout} className="text-red-500">Logout</button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
