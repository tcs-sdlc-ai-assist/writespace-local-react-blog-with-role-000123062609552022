import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getPosts, getUsers, removePost, getSession } from '../utils/storage';
import StatCard from '../components/StatCard';
import { getAvatar } from '../components/Avatar';

/**
 * AdminDashboard — admin overview page for WriteSpace at '/admin'.
 * Displays stats, quick actions, and recent posts for admin users.
 * @returns {JSX.Element}
 */
function AdminDashboard() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [session, setSession] = useState(null);

  useEffect(() => {
    try {
      const currentSession = getSession();
      setSession(currentSession);
      setPosts(getPosts());
      setUsers(getUsers());
    } catch {
      setPosts([]);
      setUsers([]);
    }
  }, []);

  const totalPosts = posts.length;
  const totalUsers = users.length + 1;
  const adminCount = users.filter((u) => u.role === 'admin').length + 1;
  const regularUsers = users.filter((u) => u.role === 'user').length;

  const recentPosts = [...posts]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  /**
   * Handle post deletion with confirmation.
   * @param {string} id - The post id to delete.
   */
  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      removePost(id);
      setPosts(getPosts());
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Gradient banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-8 rounded-xl mb-8">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <p className="mt-2 text-indigo-100">
          Welcome back, {session ? session.displayName : 'Admin'}
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard label="Total Posts" value={totalPosts} icon="📝" />
        <StatCard label="Total Users" value={totalUsers} icon="👥" />
        <StatCard label="Admins" value={adminCount} icon="👑" />
        <StatCard label="Regular Users" value={regularUsers} icon="📖" />
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button
            type="button"
            onClick={() => navigate('/write')}
            className="inline-flex items-center px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Write Post
          </button>
          <button
            type="button"
            onClick={() => navigate('/users')}
            className="inline-flex items-center px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Manage Users
          </button>
        </div>
      </div>

      {/* Recent posts */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Posts</h2>

        {recentPosts.length === 0 ? (
          <div className="rounded-xl bg-white shadow-md p-6 text-center text-gray-500">
            No posts yet
          </div>
        ) : (
          <div className="space-y-4">
            {recentPosts.map((post) => {
              const authorRole =
                post.authorId === 'admin' ? 'admin' : 'user';
              const formattedDate = new Date(
                post.createdAt,
              ).toLocaleDateString();

              return (
                <div
                  key={post.id}
                  className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-xl bg-white shadow-md p-4"
                >
                  {/* Post title */}
                  <div className="flex flex-col min-w-0 flex-1">
                    <Link
                      to={`/blog/${post.id}`}
                      className="font-semibold text-gray-900 truncate hover:text-indigo-600 transition-colors"
                    >
                      {post.title}
                    </Link>
                    <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                      {getAvatar(authorRole)}
                      <span className="font-medium text-gray-700">
                        {post.authorName}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={post.createdAt}>{formattedDate}</time>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <Link
                      to={`/edit/${post.id}`}
                      className="inline-flex items-center px-3 py-1.5 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
                    >
                      Edit
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      className="inline-flex items-center px-3 py-1.5 rounded-md bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
