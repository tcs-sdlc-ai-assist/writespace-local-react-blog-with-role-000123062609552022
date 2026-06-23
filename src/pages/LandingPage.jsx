import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getPosts } from '../utils/storage';
import { isAuthenticated } from '../utils/auth';

/**
 * LandingPage — public landing page for WriteSpace at '/'.
 * Displays a hero section, feature cards, latest posts, and a footer.
 * @returns {JSX.Element}
 */
function LandingPage() {
  const navigate = useNavigate();
  const [latestPosts, setLatestPosts] = useState([]);

  useEffect(() => {
    try {
      const posts = getPosts();
      const sorted = [...posts].sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
      setLatestPosts(sorted.slice(0, 3));
    } catch {
      setLatestPosts([]);
    }
  }, []);

  /**
   * Handle post card click — navigate to post if authenticated, otherwise to login.
   * @param {string} postId
   */
  function handlePostClick(postId) {
    if (isAuthenticated()) {
      navigate(`/blog/${postId}`);
    } else {
      navigate('/login');
    }
  }

  /**
   * Format an ISO date string to a human-readable locale date.
   * @param {string} dateStr
   * @returns {string}
   */
  function formatDate(dateStr) {
    try {
      return new Date(dateStr).toLocaleDateString();
    } catch {
      return '';
    }
  }

  /**
   * Truncate text to a maximum length and append ellipsis.
   * @param {string} text
   * @param {number} max
   * @returns {string}
   */
  function getExcerpt(text, max) {
    if (!text) {
      return '';
    }
    return text.length > max ? text.slice(0, max) + '...' : text;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* ------------------------------------------------------------------ */}
      {/* Hero Section                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-24 sm:py-32 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Share Your Stories with the World
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg sm:text-xl text-indigo-100">
            WriteSpace is the simplest way to write, publish, and share your
            ideas. Start your blog in seconds — no setup required.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="inline-block bg-white text-indigo-600 font-semibold px-8 py-3 rounded-lg shadow hover:bg-indigo-50 transition-colors"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="inline-block border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-indigo-600 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Features Section                                                    */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Why WriteSpace?
          </h2>
          <p className="mt-4 text-center text-gray-600 max-w-xl mx-auto">
            Everything you need to start sharing your stories, built right in.
          </p>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white rounded-xl shadow-md p-6 hover:scale-105 transition-transform duration-300">
              <div className="text-4xl" aria-hidden="true">
                ✍️
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                Easy Writing
              </h3>
              <p className="mt-2 text-gray-600">
                A simple, distraction-free editor that lets you focus on what
                matters — your words.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-white rounded-xl shadow-md p-6 hover:scale-105 transition-transform duration-300">
              <div className="text-4xl" aria-hidden="true">
                🔒
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                Role-Based Access
              </h3>
              <p className="mt-2 text-gray-600">
                Built-in admin and user roles so you control who can publish,
                edit, and manage content.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-xl shadow-md p-6 hover:scale-105 transition-transform duration-300">
              <div className="text-4xl" aria-hidden="true">
                🚀
              </div>
              <h3 className="mt-4 text-xl font-semibold text-gray-900">
                Instant Deploy
              </h3>
              <p className="mt-2 text-gray-600">
                Vercel-ready out of the box. Push your code and your blog is
                live in seconds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Latest Posts Section                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900">
            Latest Posts
          </h2>

          {latestPosts.length === 0 ? (
            <p className="mt-8 text-center text-gray-500">
              No posts yet. Be the first to share your story!
            </p>
          ) : (
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {latestPosts.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => handlePostClick(post.id)}
                  className="text-left bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-lg transition-shadow focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                  aria-label={`Read post: ${post.title}`}
                >
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    {getExcerpt(post.content, 80)}
                  </p>
                  <time
                    dateTime={post.createdAt}
                    className="mt-4 block text-xs text-gray-400"
                  >
                    {formatDate(post.createdAt)}
                  </time>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Footer                                                              */}
      {/* ------------------------------------------------------------------ */}
      <footer className="mt-auto bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <span className="text-xl font-bold">WriteSpace</span>

            <nav aria-label="Footer navigation">
              <ul className="flex items-center gap-6 text-sm text-gray-400">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-8 border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
            © 2024 WriteSpace. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;
