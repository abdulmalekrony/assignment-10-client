import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { Link, NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  isActive ? "px-3 py-2 rounded-md text-primary font-semibold" : "px-3 py-2 rounded-md text-base-content";

const Navbar = () => {
  const { user, signOutUser } = useContext(AuthContext);

  const handleSignOut = async () => {
    try {
      await signOutUser?.();
      console.log("signed out");
    } catch (err) {
      console.error("sign out error", err);
    }
  };

  const displayName = user?.name || user?.displayName || user?.email || "User";
  const photoURL = user?.photoURL || "";

  const links = (
    <>
      <li><NavLink to="/" end className={navLinkClass}>Home</NavLink></li>
      {!user && <li><NavLink to="/login" className={navLinkClass}>Log in</NavLink></li>}
      {!user && <li><NavLink to="/register" className={navLinkClass}>Register</NavLink></li>}
      {user && <li><NavLink to="/my-groups" className={navLinkClass}>My Groups</NavLink></li>}
      {user && <li><NavLink to="/all-groups" className={navLinkClass}>All Groups</NavLink></li>}
      {user && <li><NavLink to="/create-groups" className={navLinkClass}>Create Groups</NavLink></li>}
      {user && <li><NavLink to="/users" className={navLinkClass}>Users</NavLink></li>}
    </>
  );

  return (
    <div className="navbar bg-base-100 shadow-sm sticky top-0 z-40">
      <div className="navbar-start">
        <div className="dropdown">
          <label tabIndex={0} className="btn btn-ghost lg:hidden">☰</label>
          <ul tabIndex={0} className="menu menu-compact dropdown-content mt-2 p-2 shadow bg-base-100 rounded-box w-52">
            {links}
          </ul>
        </div>

        <Link to="/" className="text-lg font-bold">HobbyHub</Link>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 gap-1">{links}</ul>
      </div>

      <div className="navbar-end flex items-center gap-3">
        {user ? (
          <>
            {/* Photo (if available) + name shown in place of the previous tooltip */}
            <div className="flex items-center gap-3 mr-1">
              {photoURL ? (
                <img
                  src={photoURL}
                  alt={displayName}
                  className="w-9 h-9 rounded-full object-cover border"
                  loading="lazy"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-base-200 flex items-center justify-center text-sm font-medium border">
                  {displayName.slice(0, 2).toUpperCase()}
                </div>
              )}

              {/* Display name shown inline (replaces the old top tooltip) */}
              <span className="text-sm font-medium">{displayName}</span>
            </div>

            <button onClick={handleSignOut} className="btn bg-blue-200 btn-outline btn-sm">Sign Out</button>
          </>
        ) : (
          <NavLink to="/login" className="btn btn-primary btn-sm">Login</NavLink>
        )}
      </div>
    </div>
  );
};

export default Navbar;






