import React, { useState, useEffect } from 'react';
import { getUsers, addUser, removeUser, getSession } from '../utils/storage';
import UserRow from '../components/UserRow';

/**
 * UserManagement — admin user management page for WriteSpace at '/users'.
 * Lists all users, allows creating new users and deleting existing ones.
 * @returns {JSX.Element}
 */
function UserManagement() {
  const [users, setUsers] = useState([]);
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const session = getSession();

  useEffect(() => {
    try {
      setUsers(getUsers());
    } catch {
      setUsers([]);
    }
  }, []);

  /**
   * Refresh users state from storage.
   */
  function refreshUsers() {
    try {
      setUsers(getUsers());
    } catch {
      setUsers([]);
    }
  }

  /**
   * Clear the create-user form fields.
   */
  function clearForm() {
    setDisplayName('');
    setUsername('');
    setPassword('');
    setRole('user');
    setError('');
  }

  /**
   * Handle create-user form submission.
   * @param {React.FormEvent} e
   */
  function handleCreate(e) {
    e.preventDefault();

    if (!displayName.trim() || !username.trim() || !password.trim()) {
      setError('All fields are required.');
      return;
    }

    const trimmedUsername = username.trim();

    if (trimmedUsername === 'admin') {
      setError('Username "admin" is reserved.');
      return;
    }

    const existing = getUsers();
    if (existing.some((u) => u.username === trimmedUsername)) {
      setError('Username already exists.');
      return;
    }

    const user = {
      id: crypto.randomUUID(),
      displayName: displayName.trim(),
      username: trimmedUsername,
      password: password.trim(),
      role,
      createdAt: new Date().toISOString(),
    };

    try {
      addUser(user);
      refreshUsers();
      clearForm();
      setShowForm(false);
    } catch {
      setError('Failed to create user. Please try again.');
    }
  }

  /**
   * Handle user deletion after confirmation.
   * @param {string} id
   */
  function handleDelete(id) {
    if (!window.confirm('Are you sure?')) {
      return;
    }

    try {
      removeUser(id);
      refreshUsers();
    } catch {
      setError('Failed to delete user. Please try again.');
    }
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      {/* Header row */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
        <button
          type="button"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          onClick={() => {
            setShowForm((prev) => !prev);
            setError('');
          }}
        >
          {showForm ? 'Close Form' : 'Add User'}
        </button>
      </div>

      {/* Create user form (collapsible) */}
      {showForm && (
        <form
          onSubmit={handleCreate}
          className="bg-white rounded-xl shadow p-6 mb-6 space-y-4"
        >
          <div>
            <label
              htmlFor="displayName"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Display Name
            </label>
            <input
              id="displayName"
              type="text"
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label
              htmlFor="role"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Role
            </label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="user">user</option>
              <option value="admin">admin</option>
            </select>
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
            >
              Create
            </button>
            <button
              type="button"
              className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300 transition-colors"
              onClick={() => {
                setShowForm(false);
                clearForm();
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Users list */}
      {users.length === 0 ? (
        <p className="text-center text-gray-500 py-12">No users found.</p>
      ) : (
        <div className="space-y-4">
          {users.map((user) => (
            <UserRow
              key={user.id}
              user={user}
              currentSession={session}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default UserManagement;
