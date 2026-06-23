import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPosts, removePost, getSession } from '../utils/storage';
import { getAvatar } from '../components/Avatar';

/**
 * ReadBlog — full post reader page for WriteSpace at '/blog/:id'.
 * Displays the complete blog post with author info and action buttons.
 * @returns {JSX.Element}
 */
function ReadBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [session, setSession] = useState(null);

  useEffect(() => {
    const currentSession = getSession();
    setSession(currentSession);

    const posts = getPosts();
    const found = posts.find((p) => p.id === id);
    if (found) {
      setPost(found);
    } else {
      setNotFound(true);
    }
  }, [id]);

  const canEdit =
    session &&
    post &&
    (session.role === 'admin' || post.authorId === session.userId);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      removePost(post.id);
      navigate('/blogs');
    }
  };

  if (notFound) {
    return (
      <div className="max-w-3xl mx-auto p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Post not found
        </h2>
        <p className="text-gray-600 mb-6">
          The post you are looking for does not exist or has been removed.
        </p>
        <Link
          to="/blogs"
          className="text-indigo-600 hover:text-indigo-800 font-medium"
        >
          ← Back to Blogs
        </Link>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto p-6 text-center text-gray-500">
        Loading…
      </div>
    );
  }

  const authorRole = post.authorId === 'admin' ? 'admin' : 'user';
  const formattedDate = new Date(post.createdAt).toLocaleDateString();

  return (
    <div className="max-w-3xl mx-auto p-6">
      <Link
        to="/blogs"
        className="text-indigo-600 hover:text-indigo-800 font-medium text-sm"
      >
        ← Back to Blogs
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 mt-6">{post.title}</h1>

      <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
        {getAvatar(authorRole)}
        <span className="font-medium text-gray-700">{post.authorName}</span>
        <span aria-hidden="true">·</span>
        <time dateTime={post.createdAt}>{formattedDate}</time>
      </div>

      <div className="mt-6 text-gray-700 whitespace-pre-wrap leading-relaxed">
        {post.content}
      </div>

      {canEdit && (
        <div className="mt-8 flex items-center gap-4">
          <Link
            to={`/edit/${post.id}`}
            className="inline-flex items-center px-4 py-2 rounded-md bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="inline-flex items-center px-4 py-2 rounded-md bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}

export default ReadBlog;
