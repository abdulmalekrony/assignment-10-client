import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const Footer = () => {
  const { user } = useContext(AuthContext);

  return (
    <footer className="relative bg-base-100 border-t my-10">
      {/* Top gradient accent */}
      <div className="absolute inset-x-0 -top-px h-1 bg-gradient-to-r from-primary via-secondary to-accent" />

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid gap-10 md:grid-cols-4">
        {/* Brand */}
        <div className="space-y-3">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-primary to-accent shadow-md" />
            <span className="text-2xl font-bold tracking-tight">HobbyHub</span>
          </Link>
          <p className="text-sm text-base-content/70 leading-relaxed">
            Discover new passions, connect with creators, and grow together.
            Join groups, share your journey, and make every day more creative.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-3 pt-2">
            <a
              className="btn btn-ghost btn-sm rounded-full"
              href="https://www.facebook.com/"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.3V12h2.3V9.7c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .1 2 .1v2.2h-1.1c-1.1 0-1.4.7-1.4 1.3V12h2.4l-.4 2.9h-2v7A10 10 0 0 0 22 12z" />
              </svg>
            </a>

            <a
              className="btn btn-ghost btn-sm rounded-full"
              href="https://x.com/"
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22 5.8c-.7.3-1.5.6-2.3.6.8-.5 1.4-1.2 1.7-2.2-.8.5-1.7.8-2.6 1A3.8 3.8 0 0 0 12.5 8c0 .3 0 .6.1.9-3.2-.2-6-1.7-7.9-4a3.8 3.8 0 0 0 .6 5 3.7 3.7 0 0 1-1.7-.5v.1c0 1.8 1.3 3.4 3 3.7-.3.1-.8.2-1.1.2-.3 0-.6 0-.8-.1.6 1.6 2 2.7 3.8 2.7A7.6 7.6 0 0 1 2 18.4a10.7 10.7 0 0 0 5.9 1.7c7 0 10.9-5.8 10.9-10.9v-.5c.8-.5 1.4-1.1 1.9-1.9z" />
              </svg>
            </a>

            <a
              className="btn btn-ghost btn-sm rounded-full"
              href="https://www.instagram.com/"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7m11 2a1 1 0 1 1 0 2 1 1 0 0 1 0-2M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10" />
              </svg>
            </a>

            <a
              className="btn btn-ghost btn-sm rounded-full"
              href="https://www.linkedin.com/"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6.94 6.5A1.94 1.94 0 1 1 5 4.56 1.94 1.94 0 0 1 6.94 6.5M7 8.88H4v11.12h3Zm5.5 0H9.5v11.12H13v-6.1c0-1.6.7-2.6 2-2.6s1.9.9 1.9 2.6v6.1H20V13.7c0-3.3-1.7-4.8-4-4.8a3.7 3.7 0 0 0-3.4 1.9h-.1Z" />
              </svg>
            </a>
          </div>

        </div>

        {/* Explore */}
        <div>
          <h4 className="text-sm font-semibold tracking-wide uppercase text-base-content/70 mb-3">
            Explore
          </h4>
          <ul className="space-y-2">
            <li><NavLink to="/" className="link link-hover">Home</NavLink></li>
            <li><NavLink to="/all-groups" className="link link-hover">All Groups</NavLink></li>
            <li><NavLink to="/create-groups" className="link link-hover">Create Groups</NavLink></li>
            <li><NavLink to="/users" className="link link-hover">Users List</NavLink></li>
          </ul>
        </div>

        {/* Account (auth-aware like Navbar) */}
        <div>
          <h4 className="text-sm font-semibold tracking-wide uppercase text-base-content/70 mb-3">
            {user ? "My Account" : "Get Started"}
          </h4>
          <ul className="space-y-2">
            {!user && <li><NavLink to="/login" className="link link-hover">Log in</NavLink></li>}
            {!user && <li><NavLink to="/register" className="link link-hover">Register</NavLink></li>}
            {user && (
              <>
                <li><NavLink to="/my-groups" className="link link-hover">My Groups</NavLink></li>
                <li><NavLink to="/create-groups" className="link link-hover">Start a New Group</NavLink></li>
              </>
            )}
          </ul>
        </div>

        {/* Newsletter / CTA */}
        <div>
          <h4 className="text-sm font-semibold tracking-wide uppercase text-base-content/70 mb-3">
            Stay in the loop
          </h4>
          <p className="text-sm text-base-content/70 mb-3">
            Tips, events, and new groups—delivered occasionally.
          </p>


          <div className="mt-4">
            <Link to="/create-groups" className="btn btn-ghost no-animation">
              Ready to create a group?
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-base-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-base-content/70">
          <p>© {new Date().getFullYear()} HobbyHub. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="#" className="link link-hover">Privacy</Link>
            <Link to="#" className="link link-hover">Terms</Link>
            <Link to="#" className="link link-hover">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
