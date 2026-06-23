/**
 * Authentication helpers for WriteSpace.
 *
 * All persistence is delegated to the storage module — this file contains
 * only pure logic for login, logout, registration, and session queries.
 */

import { getUsers, getSession, saveSession, clearSession, addUser } from './storage.js';

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** @type {string} Hard-coded admin username. */
const ADMIN_USERNAME = 'admin';

/** @type {string} Hard-coded admin password. */
const ADMIN_PASSWORD = 'adminpass';

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Attempt to log in with the given credentials.
 *
 * Checks the hard-coded admin account first, then falls back to
 * localStorage-persisted users.
 *
 * @param {string} username
 * @param {string} password
 * @returns {import('./storage.js').Session|null} The new session, or null on failure.
 */
export function login(username, password) {
  // Hard-coded admin account
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const session = {
      userId: 'admin',
      username: 'admin',
      displayName: 'Admin',
      role: 'admin',
    };
    saveSession(session);
    return session;
  }

  // Check localStorage users
  const users = getUsers();
  const match = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (match) {
    const session = {
      userId: match.id,
      username: match.username,
      displayName: match.displayName,
      role: match.role,
    };
    saveSession(session);
    return session;
  }

  return null;
}

/**
 * Log the current user out by clearing the persisted session.
 *
 * @returns {void}
 */
export function logout() {
  clearSession();
}

/**
 * Register a new user account.
 *
 * @param {string} displayName - Human-readable display name.
 * @param {string} username    - Unique login handle.
 * @param {string} password    - Plain-text password (stored in localStorage).
 * @returns {{ success: boolean, error?: string, session?: import('./storage.js').Session }}
 */
export function register(displayName, username, password) {
  // Reserved admin username
  if (username === ADMIN_USERNAME) {
    return { success: false, error: 'Username taken' };
  }

  // Check for duplicate username among existing users
  const users = getUsers();
  const exists = users.some((u) => u.username === username);
  if (exists) {
    return { success: false, error: 'Username taken' };
  }

  // Create and persist the new user
  const user = {
    id: crypto.randomUUID(),
    displayName,
    username,
    password,
    role: 'user',
    createdAt: new Date().toISOString(),
  };
  addUser(user);

  // Auto-login after registration
  const session = {
    userId: user.id,
    username: user.username,
    displayName: user.displayName,
    role: user.role,
  };
  saveSession(session);

  return { success: true, session };
}

/**
 * Check whether a session currently exists.
 *
 * @returns {boolean} `true` if the user is logged in.
 */
export function isAuthenticated() {
  return getSession() !== null;
}

/**
 * Check whether the current session belongs to an admin.
 *
 * @returns {boolean} `true` if the logged-in user has the admin role.
 */
export function isAdmin() {
  return getSession()?.role === 'admin';
}

/**
 * Retrieve the full User object for the current session.
 *
 * For the hard-coded admin account a synthetic User is returned because
 * admin is not stored in localStorage.
 *
 * @returns {import('./storage.js').User|null} The current user, or null if not logged in.
 */
export function getCurrentUser() {
  const session = getSession();
  if (session === null) {
    return null;
  }

  // Synthetic admin user (not persisted in localStorage)
  if (session.userId === 'admin') {
    return {
      id: 'admin',
      displayName: 'Admin',
      username: 'admin',
      password: '',
      role: 'admin',
      createdAt: '',
    };
  }

  // Look up the regular user by id
  const users = getUsers();
  const user = users.find((u) => u.id === session.userId);
  return user || null;
}
