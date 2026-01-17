import React, { useState } from 'react';
import axios from 'axios';
import './CreatePost.css';

function CreatePost({ onPostCreated }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    category: 'General',
    tags: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()) : []
      };

      const response = await axios.post('/api/posts', submitData);
      onPostCreated(response.data.post);
      setFormData({ title: '', content: '', category: 'General', tags: '' });
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  if (!showForm) {
    return (
      <div className="create-post-prompt card">
        <button onClick={() => setShowForm(true)} className="create-post-btn">
          What's on your mind? Share with the PA community...
        </button>
      </div>
    );
  }

  return (
    <div className="create-post card">
      <h3>Create Post</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="text"
            name="title"
            placeholder="Title (optional)"
            value={formData.title}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <textarea
            name="content"
            placeholder="What would you like to share?"
            value={formData.content}
            onChange={handleChange}
            required
            rows="4"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <select name="category" value={formData.category} onChange={handleChange}>
              <option value="General">General</option>
              <option value="Question">Question</option>
              <option value="Advice">Advice</option>
              <option value="Job Posting">Job Posting</option>
              <option value="Clinical Case">Clinical Case</option>
              <option value="News">News</option>
            </select>
          </div>

          <div className="form-group">
            <input
              type="text"
              name="tags"
              placeholder="Tags (comma-separated)"
              value={formData.tags}
              onChange={handleChange}
            />
          </div>
        </div>

        {error && <div className="error">{error}</div>}

        <div className="form-actions">
          <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Posting...' : 'Post'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePost;
