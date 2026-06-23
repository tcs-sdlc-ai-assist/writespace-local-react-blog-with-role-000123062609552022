/**
 * localStorage CRUD helpers for WriteSpace.
 *
 * Storage keys:
 *   - 'writespace_posts'   → Post[]
 *   - 'writespace_users'   → User[]
 *   - 'writespace_session' → Session | null
 */

/**
 * @typedef {Object} Post
 * @property {string} id
 * @property {string} title
 * @property {string} content
 * @property {string} createdAt
 * @property {string} authorId
 * @property {string} authorName
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} displayName
 * @property {string} username
 * @property {string} password
 * @property {string} role
 * @property {string} createdAt
 */

/**
 * @typedef {Object} Session
 * @property {string} userId
 * @property {string} username
 * @property {string} displayName
 * @property {string} role
 */

const POSTS_KEY = 'writespace_posts';
const USERS_KEY = 'writespace_users';
const SESSION_KEY = 'writespace_session';

// ---------------------------------------------------------------------------
// Posts
// ---------------------------------------------------------------------------

/**
 * Retrieve all posts from localStorage.
 * @returns {Post[]}
 */
export function getPosts() {
  try {
    const raw = localStorage.getItem(POSTS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persist the full posts array to localStorage.
 * @param {Post[]} posts
 * @returns {void}
 */
export function savePosts(posts) {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
}

/**
 * Append a single post and persist.
 * @param {Post} post
 * @returns {void}
 */
export function addPost(post) {
  const posts = getPosts();
  posts.push(post);
  savePosts(posts);
}

/**
 * Replace an existing post (matched by id) and persist.
 * @param {Post} updatedPost
 * @returns {void}
 */
export function updatePost(updatedPost) {
  const posts = getPosts();
  const index = posts.findIndex((p) => p.id === updatedPost.id);
  if (index !== -1) {
    posts[index] = updatedPost;
  }
  savePosts(posts);
}

/**
 * Remove a post by id and persist.
 * @param {string} id
 * @returns {void}
 */
export function removePost(id) {
  const posts = getPosts().filter((p) => p.id !== id);
  savePosts(posts);
}

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------

/**
 * Retrieve all users from localStorage.
 * @returns {User[]}
 */
export function getUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw === null) {
      return [];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/**
 * Persist the full users array to localStorage.
 * @param {User[]} users
 * @returns {void}
 */
export function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

/**
 * Append a single user and persist.
 * @param {User} user
 * @returns {void}
 */
export function addUser(user) {
  const users = getUsers();
  users.push(user);
  saveUsers(users);
}

/**
 * Remove a user by id and persist.
 * @param {string} id
 * @returns {void}
 */
export function removeUser(id) {
  const users = getUsers().filter((u) => u.id !== id);
  saveUsers(users);
}

// ---------------------------------------------------------------------------
// Session
// ---------------------------------------------------------------------------

/**
 * Retrieve the current session from localStorage.
 * @returns {Session|null}
 */
export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw === null) {
      return null;
    }
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/**
 * Persist a session object to localStorage.
 * @param {Session} session
 * @returns {void}
 */
export function saveSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

/**
 * Clear the current session from localStorage.
 * @returns {void}
 */
export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
