import React from 'react';
import { Link } from 'react-router-dom';
import { isAuthenticated, isAdmin } from '../utils/auth';
import { getSession } from '../utils/storage.js';
import { getAvatar } from './Avatar';

/**
 * PublicNavbar — sticky guest/user navigation bar for WriteSpace.
 * Reads session state internally; no props required.
 * @returns {JSX.Element}
 */
function PublicNavbar() {
  const authenticated = isAuthenticated();
  const session = authenticated ? getSession() : null;

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left — Logo */}
          <Link to="/" className="text-xl font-bold text-indigo-600">
            WriteSpace
          </Link>

          {/* Right — Guest / Authenticated links */}
          <div className="flex items-center gap-4">
            {authenticated && session ? (
              <>
                {/* Avatar chip */}
                <div className="flex items-center gap-2">
                  {getAvatar(session.role)}
                  <span className="text-sm font-medium text-gray-700">
                    {session.displayName}
                  </span>
                </div>

                {/* Dashboard CTA */}
                {isAdmin() ? (
                  <Link
                    to="/admin"
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    Dashboard
                  </Link>
                ) : (
                  <Link
                    to="/blogs"
                    className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    My Blogs
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-600 hover:text-indigo-600"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default PublicNavbar;
