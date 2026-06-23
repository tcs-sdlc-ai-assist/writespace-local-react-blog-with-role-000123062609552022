import React from 'react';
import PropTypes from 'prop-types';
import { getAvatar } from './Avatar';

/**
 * UserRow — renders a single user as a table row / card for admin user management.
 * @param {{ user: object, currentSession: object, onDelete: function }} props
 * @returns {JSX.Element}
 */
function UserRow({ user, currentSession, onDelete }) {
  const isHardcodedAdmin = user.username === 'admin';
  const isSelf = user.id === currentSession.userId;
  const canDelete = !isHardcodedAdmin && !isSelf;

  const roleBadgeClasses =
    user.role === 'admin'
      ? 'bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full text-xs'
      : 'bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full text-xs';

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl bg-white shadow-md p-4">
      {/* Avatar */}
      <div className="flex-shrink-0">{getAvatar(user.role)}</div>

      {/* Display name & username */}
      <div className="flex flex-col min-w-0 flex-1">
        <span className="font-semibold text-gray-900 truncate">
          {user.displayName}
        </span>
        <span className="text-sm text-gray-500 truncate">{user.username}</span>
      </div>

      {/* Role badge */}
      <div className="flex-shrink-0">
        <span className={roleBadgeClasses}>{user.role}</span>
      </div>

      {/* Created date */}
      <div className="flex-shrink-0 text-sm text-gray-500">
        {new Date(user.createdAt).toLocaleDateString()}
      </div>

      {/* Delete button */}
      <div className="flex-shrink-0">
        {canDelete && (
          <button
            type="button"
            className="text-sm text-red-600 hover:text-red-800 font-medium transition-colors"
            onClick={() => onDelete(user.id)}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
}

UserRow.propTypes = {
  user: PropTypes.shape({
    id: PropTypes.string,
    displayName: PropTypes.string,
    username: PropTypes.string,
    role: PropTypes.string,
    createdAt: PropTypes.string,
  }).isRequired,
  currentSession: PropTypes.shape({
    userId: PropTypes.string,
    username: PropTypes.string,
    role: PropTypes.string,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default UserRow;
