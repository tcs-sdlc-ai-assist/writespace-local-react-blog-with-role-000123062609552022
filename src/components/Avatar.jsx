import React from 'react';
import PropTypes from 'prop-types';

/**
 * Returns a styled avatar element based on the user role.
 * @param {string} role - The user role ('admin' | 'user').
 * @returns {JSX.Element} A span element with role-appropriate emoji and styling.
 */
export function getAvatar(role) {
  if (role === 'admin') {
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-violet-100 text-violet-700 text-sm font-semibold">
        👑
      </span>
    );
  }

  return (
    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 text-sm font-semibold">
      📖
    </span>
  );
}

/**
 * Avatar component that renders a role-based avatar.
 * @param {{ role: string }} props
 * @returns {JSX.Element}
 */
function Avatar({ role }) {
  return getAvatar(role);
}

Avatar.propTypes = {
  role: PropTypes.string.isRequired,
};

export default Avatar;
