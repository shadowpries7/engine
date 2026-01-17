import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Post.css';

function Post({ post, currentUser, onDelete }) {
  const [likes, setLikes] = useState(post.likes.length);
  const [isLiked, setIsLiked] = useState(post.likes.includes(currentUser.id));
  const [comments, setComments] = useState(post.comments);
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLike = async () => {
    try {
      const response = await axios.post(`/api/posts/${post._id}/like`);
      setLikes(response.data.likes);
      setIsLiked(response.data.isLiked);
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setLoading(true);
    try {
      const response = await axios.post(`/api/posts/${post._id}/comments`, {
        content: newComment
      });
      setComments([...comments, response.data.comment]);
      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;

    try {
      await axios.delete(`/api/posts/${post._id}`);
      onDelete(post._id);
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="post card">
      <div className="post-header">
        <div className="post-author">
          <Link to={`/user/${post.author._id}`} className="author-link">
            <div className="author-avatar">
              {post.author.firstName[0]}{post.author.lastName[0]}
            </div>
            <div className="author-info">
              <div className="author-name">
                {post.author.firstName} {post.author.lastName}
              </div>
              <div className="author-meta">
                <span className="user-type">{post.author.userType}</span>
                {post.author.specialty && <span> • {post.author.specialty}</span>}
                <span> • {formatDate(post.createdAt)}</span>
              </div>
            </div>
          </Link>
        </div>
        {post.author._id === currentUser.id && (
          <button onClick={handleDelete} className="delete-btn">×</button>
        )}
      </div>

      <div className="post-content">
        {post.title && <h3>{post.title}</h3>}
        <p>{post.content}</p>
        {post.tags && post.tags.length > 0 && (
          <div className="post-tags">
            {post.tags.map((tag, index) => (
              <span key={index} className="tag">#{tag}</span>
            ))}
          </div>
        )}
        <span className="post-category">{post.category}</span>
      </div>

      <div className="post-actions">
        <button
          onClick={handleLike}
          className={`action-btn ${isLiked ? 'liked' : ''}`}
        >
          ♥ {likes} {likes === 1 ? 'Like' : 'Likes'}
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="action-btn"
        >
          💬 {comments.length} {comments.length === 1 ? 'Comment' : 'Comments'}
        </button>
      </div>

      {showComments && (
        <div className="comments-section">
          <form onSubmit={handleAddComment} className="comment-form">
            <input
              type="text"
              placeholder="Write a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button type="submit" disabled={loading || !newComment.trim()}>
              Post
            </button>
          </form>

          <div className="comments-list">
            {comments.map((comment) => (
              <div key={comment._id} className="comment">
                <div className="comment-author">
                  <strong>{comment.user.firstName} {comment.user.lastName}</strong>
                  <span className="user-type">{comment.user.userType}</span>
                </div>
                <p>{comment.content}</p>
                <span className="comment-date">{formatDate(comment.createdAt)}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Post;
