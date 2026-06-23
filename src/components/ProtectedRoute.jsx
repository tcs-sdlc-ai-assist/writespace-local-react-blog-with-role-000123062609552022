import { Navigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { isAuthenticated, isAdmin } from '../utils/auth';

/**
 * Route guard component for WriteSpace.
 *
 * Redirects unauthenticated users to /login and non-admin users
 * to /blogs when an admin-only route is accessed.
 *
 * @param {{ children: React.ReactNode, role?: string }} props
 * @returns {React.ReactNode}
 */
function ProtectedRoute({ children, role }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  if (role === 'admin' && !isAdmin()) {
    return <Navigate to="/blogs" replace />;
  }

  return children;
}

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  role: PropTypes.string,
};

export default ProtectedRoute;
