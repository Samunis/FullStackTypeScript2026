import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { postsApi } from '../../api/endpoints';
import { ApiError } from '../../api/errors';
import type { Post } from '../../types';
import './PostDetailPage.css';

interface PostResult {
  id: string;
  post: Post | null;
  error: string | null;
}

function toErrorMessage(e: unknown): string {
  if (e instanceof ApiError && e.status === 404) {
    return 'Post not found';
  }
  return e instanceof Error ? e.message : 'Failed to load post';
}

export function PostDetailPage() {
  const { id = '' } = useParams<{ id: string }>();
  const isValidId = /^\d+$/.test(id);
  const [result, setResult] = useState<PostResult | null>(null);

  useEffect(() => {
    if (!isValidId) {
      return;
    }

    let ignore = false;

    postsApi
      .getById(id)
      .then((post) => {
        if (!ignore) {
          setResult({ id, post, error: null });
        }
      })
      .catch((e: unknown) => {
        if (!ignore) {
          setResult({ id, post: null, error: toErrorMessage(e) });
        }
      });

    return () => {
      ignore = true;
    };
  }, [id, isValidId]);

  const isLoading = isValidId && result?.id !== id;
  const error = isValidId ? result?.error : 'Invalid post id';
  const post = result?.id === id ? result.post : null;

  if (isLoading) {
    return <p className="post-detail__status">Loading post...</p>;
  }

  if (error || !post) {
    return (
      <div className="post-detail">
        <p className="post-detail__error" role="alert">
          {error ?? 'Post not found'}
        </p>
        <Link to="/" className="post-detail__back">
          ← Back to posts
        </Link>
      </div>
    );
  }

  const createdAt = post.createdAt
    ? new Date(post.createdAt).toLocaleDateString('fi-FI')
    : null;

  return (
    <article className="post-detail">
      <Link to="/" className="post-detail__back">
        ← Back to posts
      </Link>
      <h1 className="post-detail__title">{post.title}</h1>
      <div className="post-detail__meta">
        {post.author && <span>by {post.author.username}</span>}
        {createdAt && <span>{createdAt}</span>}
        <span>{post.views ?? 0} views</span>
        <span
          className={
            post.published
              ? 'post-detail__badge post-detail__badge--published'
              : 'post-detail__badge'
          }
        >
          {post.published ? 'Published' : 'Draft'}
        </span>
      </div>
      {post.summary && <p className="post-detail__summary">{post.summary}</p>}
      <div className="post-detail__content">
        {post.content ?? 'This post has no content.'}
      </div>
    </article>
  );
}