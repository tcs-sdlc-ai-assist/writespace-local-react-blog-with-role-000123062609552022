import React from 'react';
import { Link } from 'react-router-dom';
import { getAvatar } from './Avatar';
import PropTypes from 'prop-types';

/**
 * BlogCard — displays a post summary card for the blog list.
 * Links to the full post view and conditionally shows an edit button.
 * @param {{ post: object, session: object|null }} props
 * @returns {JSX.Element}
 */
function BlogCard({ post, session }) {
  const excerpt =
    post.content && post.content.length > 100
      ? post.content.slice(0, 100) + '...'
      : post.content || '';

  const formattedDate = new Date(post.createdAt).toLocaleDateString();

  const authorRole = post.authorId === 'admin' ? 'admin' : 'user';

  const canEdit =
    session &&
    (session.role === 'admin' || post.authorId === session.userId);

  return (
    <div className="relative rounded-lg bg-white shadow hover:shadow-md transition-shadow border-l-4 border-indigo-500">
      <Link
        to={`/blog/${post.id}`}
        className="block p-5"
        aria-label={`Read post: ${post.title}`}
      >
        <h3 className="text-lg font-semibold text-gray-900 truncate">
          {post.title}
        </h3>

        <p className="mt-2 text-sm text-gray-600 leading-relaxed">
          {excerpt}
        </p>

        <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
          {getAvatar(authorRole)}
          <span className="font-medium text-gray-700">
            {post.authorName}
          </span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.createdAt}>{formattedDate}</time>
        </div>
      </Link>

      {canEdit && (
        <Link
          to={`/edit/${post.id}`}
          className="absolute top-3 right-3 inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-indigo-100 text-gray-500 hover:text-indigo-600 transition-colors"
          aria-label={`Edit post: ${post.title}`}
          onClick={(e) => e.stopPropagation()}
        >
          ✏️
        </Link>
      )}
    </div>
  );
}

BlogCard.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.string,
    title: PropTypes.string,
    content: PropTypes.string,
    createdAt: PropTypes.string,
    authorId: PropTypes.string,
    authorName: PropTypes.string,
  }).isRequired,
  session: PropTypes.shape({
    userId: PropTypes.string,
    role: PropTypes.string,
  }),
};

BlogCard.defaultProps = {
  session: null,
};

export default BlogCard;
