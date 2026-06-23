import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPosts, getSession } from '../utils/storage';
import BlogCard from '../components/BlogCard';

/**
 * Home — blog list page for WriteSpace.
 * Displays all posts sorted by newest first, or an empty-state CTA.
 * Rendered at '/blogs' behind ProtectedRoute.
 * @returns {JSX.Element}
 */
function Home() {
  const [posts, setPosts] = useState([]);
  const navigate = useNavigate();
  const session = getSession();

  useEffect(() => {
    const allPosts = getPosts();
    const sorted = [...allPosts].sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    setPosts(sorted);
  }, []);

  if (posts.length === 0) {
    return (
      <div className="max-w-7xl mx-auto p-6">
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <span className="text-6xl" role="img" aria-label="Notepad">
            📝
          </span>
          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            No posts yet
          </h2>
          <p className="mt-2 text-gray-600">
            Be the first to share your story!
          </p>
          <button
            type="button"
            onClick={() => navigate('/write')}
            className="mt-6 inline-flex items-center px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Write Your First Post
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">All Blog Posts</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <BlogCard post={post} session={session} key={post.id} />
        ))}
      </div>
    </div>
  );
}

export default Home;
