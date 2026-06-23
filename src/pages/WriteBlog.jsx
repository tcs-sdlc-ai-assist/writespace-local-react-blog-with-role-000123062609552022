import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPosts, addPost, updatePost, getSession } from '../utils/storage';

/**
 * WriteBlog — blog create/edit form for WriteSpace.
 * Serves both '/write' (create) and '/edit/:id' (edit).
 * @returns {JSX.Element}
 */
function WriteBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const isEditMode = Boolean(id);

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [existingPost, setExistingPost] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const session = getSession();

    // Guard: redirect if not authenticated (should be caught by ProtectedRoute)
    if (!session) {
      navigate('/login', { replace: true });
      return;
    }

    if (isEditMode) {
      const posts = getPosts();
      const post = posts.find((p) => p.id === id);

      if (!post) {
        setNotFound(true);
        return;
      }

      // Ownership check: only author or admin may edit
      if (session.role !== 'admin' && post.authorId !== session.userId) {
        navigate('/blogs', { replace: true });
        return;
      }

      setExistingPost(post);
      setTitle(post.title);
      setContent(post.content);
    }
  }, [id, isEditMode, navigate]);

  /**
   * Handle form submission for create or edit.
   * @param {React.FormEvent<HTMLFormElement>} e
   */
  function handleSubmit(e) {
    e.preventDefault();
    setError('');

    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();

    if (!trimmedTitle) {
      setError('Title is required.');
      return;
    }

    if (!trimmedContent) {
      setError('Content is required.');
      return;
    }

    const session = getSession();
    if (!session) {
      navigate('/login', { replace: true });
      return;
    }

    if (isEditMode && existingPost) {
      updatePost({ ...existingPost, title: trimmedTitle, content: trimmedContent });
    } else {
      addPost({
        id: crypto.randomUUID(),
        title: trimmedTitle,
        content: trimmedContent,
        createdAt: new Date().toISOString(),
        authorId: session.userId,
        authorName: session.displayName,
      });
    }

    navigate('/blogs');
  }

  if (notFound) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-gray-900">Post not found</h1>
        <p className="mt-2 text-gray-600">
          The post you are trying to edit does not exist.
        </p>
        <button
          type="button"
          onClick={() => navigate('/blogs')}
          className="mt-4 inline-flex items-center rounded-md bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
        >
          Back to Blogs
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        {isEditMode ? 'Edit Post' : 'Create Post'}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-2" role="alert">
            {error}
          </p>
        )}

        <div>
          <label htmlFor="post-title" className="block text-sm font-medium text-gray-700 mb-1">
            Title
          </label>
          <input
            id="post-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            className="w-full text-xl rounded-md border border-gray-300 px-4 py-2 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-colors"
          />
        </div>

        <div>
          <label htmlFor="post-content" className="block text-sm font-medium text-gray-700 mb-1">
            Content
          </label>
          <textarea
            id="post-content"
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post content here..."
            className="w-full min-h-[200px] resize-y rounded-md border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 leading-relaxed focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-colors"
          />
          <p className="mt-1 text-sm text-gray-500">
            {content.length} character{content.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/blogs')}
            className="inline-flex items-center rounded-md bg-gray-100 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center rounded-md bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            {isEditMode ? 'Update Post' : 'Publish Post'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default WriteBlog;
