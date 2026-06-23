import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { getSession } from '../utils/storage.js';
import { logout, isAdmin } from '../utils/auth.js';
import { getAvatar } from './Avatar.jsx';

/**
 * Navbar — authenticated sticky navigation bar for WriteSpace.
 *
 * Reads the current session internally via getSession().
 * Renders logo, nav links (with admin-only items), avatar chip with
 * logout dropdown, and a mobile hamburger menu.
 *
 * @returns {JSX.Element}
 */
function Navbar() {
  const navigate = useNavigate();
  const session = getSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close the avatar dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleLogout() {
    logout();
    setDropdownOpen(false);
    setMobileOpen(false);
    navigate('/');
  }

  const activeLinkClass = 'text-indigo-600 font-semibold';
  const inactiveLinkClass = 'text-gray-600 hover:text-indigo-600 transition-colors';

  /**
   * Resolves the className for a NavLink based on its active state.
   * @param {{ isActive: boolean }} param0
   * @returns {string}
   */
  function navLinkClass({ isActive }) {
    return isActive ? activeLinkClass : inactiveLinkClass;
  }

  const adminUser = isAdmin();

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left — Logo */}
          <Link to="/blogs" className="text-xl font-bold text-indigo-600 shrink-0">
            WriteSpace
          </Link>

          {/* Center — Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/blogs" className={navLinkClass}>
              All Blogs
            </NavLink>
            <NavLink to="/write" className={navLinkClass}>
              Write
            </NavLink>
            {adminUser && (
              <NavLink to="/users" className={navLinkClass}>
                Users
              </NavLink>
            )}
            {adminUser && (
              <NavLink to="/admin" className={navLinkClass}>
                Dashboard
              </NavLink>
            )}
          </div>

          {/* Right — Avatar chip + dropdown (desktop) & hamburger (mobile) */}
          <div className="flex items-center gap-3">
            {/* Avatar chip — visible on all sizes */}
            {session && (
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-2 rounded-full px-2 py-1 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1"
                  aria-haspopup="true"
                  aria-expanded={dropdownOpen}
                >
                  {getAvatar(session.role)}
                  <span className="hidden sm:inline text-sm font-medium text-gray-700">
                    {session.displayName}
                  </span>
                </button>

                {/* Dropdown */}
                {dropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-40 rounded-lg bg-white shadow-lg ring-1 ring-black/5 py-1 z-50"
                    role="menu"
                    aria-label="User menu"
                  >
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                      role="menuitem"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Hamburger button — mobile only */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:text-indigo-600 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                /* X icon */
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                /* Hamburger icon */
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile nav dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-2">
            <NavLink
              to="/blogs"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              All Blogs
            </NavLink>
            <NavLink
              to="/write"
              className={navLinkClass}
              onClick={() => setMobileOpen(false)}
            >
              Write
            </NavLink>
            {adminUser && (
              <NavLink
                to="/users"
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                Users
              </NavLink>
            )}
            {adminUser && (
              <NavLink
                to="/admin"
                className={navLinkClass}
                onClick={() => setMobileOpen(false)}
              >
                Dashboard
              </NavLink>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
