import React from 'react';
import PropTypes from 'prop-types';

/**
 * StatCard — a simple dashboard stat tile.
 * @param {{ label: string, value: string|number, icon?: string }} props
 * @returns {JSX.Element}
 */
function StatCard({ label, value, icon }) {
  return (
    <div className="rounded-xl bg-white shadow-md p-6">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
          <p className="text-sm text-gray-500 mt-1">{label}</p>
        </div>
        {icon && (
          <span className="text-2xl" aria-hidden="true">
            {icon}
          </span>
        )}
      </div>
    </div>
  );
}

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  icon: PropTypes.string,
};

StatCard.defaultProps = {
  icon: undefined,
};

export default StatCard;
