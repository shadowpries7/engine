import React, { useState } from 'react';
import axios from 'axios';
import './Profile.css';

function Profile({ user, setUser }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    bio: user.bio || '',
    location: user.location || '',
    specialty: user.specialty || '',
    school: user.school || '',
    graduationYear: user.graduationYear || '',
    certifications: user.certifications ? user.certifications.join(', ') : ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const submitData = {
        ...formData,
        certifications: formData.certifications
          ? formData.certifications.split(',').map(cert => cert.trim())
          : []
      };

      const response = await axios.put('/api/users/profile', submitData);
      setUser(response.data.user);
      setIsEditing(false);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error updating profile:', error);
      setMessage('Failed to update profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-container">
          <div className="profile-header card">
            <div className="profile-avatar-large">
              {user.firstName[0]}{user.lastName[0]}
            </div>
            <h1>{user.firstName} {user.lastName}</h1>
            <span className="user-type-badge">{user.userType}</span>
            <p className="user-email">{user.email}</p>
          </div>

          <div className="profile-details card">
            <div className="profile-section-header">
              <h2>Profile Information</h2>
              {!isEditing && (
                <button onClick={() => setIsEditing(true)} className="btn btn-primary">
                  Edit Profile
                </button>
              )}
            </div>

            {message && <div className={message.includes('success') ? 'success' : 'error'}>{message}</div>}

            {!isEditing ? (
              <div className="profile-info">
                <div className="info-item">
                  <strong>Bio:</strong>
                  <p>{user.bio || 'No bio added yet'}</p>
                </div>

                <div className="info-item">
                  <strong>Location:</strong>
                  <p>{user.location || 'Not specified'}</p>
                </div>

                {user.userType === 'PA' && (
                  <div className="info-item">
                    <strong>Specialty:</strong>
                    <p>{user.specialty || 'Not specified'}</p>
                  </div>
                )}

                {user.userType === 'Pre-PA' && (
                  <>
                    <div className="info-item">
                      <strong>School/Program:</strong>
                      <p>{user.school || 'Not specified'}</p>
                    </div>
                    <div className="info-item">
                      <strong>Graduation Year:</strong>
                      <p>{user.graduationYear || 'Not specified'}</p>
                    </div>
                  </>
                )}

                {user.certifications && user.certifications.length > 0 && (
                  <div className="info-item">
                    <strong>Certifications:</strong>
                    <div className="certifications-list">
                      {user.certifications.map((cert, index) => (
                        <span key={index} className="certification-badge">{cert}</span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="info-item">
                  <strong>Connections:</strong>
                  <p>{user.connections ? user.connections.length : 0}</p>
                </div>

                <div className="info-item">
                  <strong>Member Since:</strong>
                  <p>{new Date(user.createdAt).toLocaleDateString('en-US', {
                    month: 'long',
                    year: 'numeric'
                  })}</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="profile-edit-form">
                <div className="form-group">
                  <label>Bio</label>
                  <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Tell us about yourself..."
                  />
                </div>

                <div className="form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State"
                  />
                </div>

                {user.userType === 'PA' && (
                  <div className="form-group">
                    <label>Specialty</label>
                    <input
                      type="text"
                      name="specialty"
                      value={formData.specialty}
                      onChange={handleChange}
                      placeholder="e.g., Emergency Medicine"
                    />
                  </div>
                )}

                {user.userType === 'Pre-PA' && (
                  <>
                    <div className="form-group">
                      <label>School/Program</label>
                      <input
                        type="text"
                        name="school"
                        value={formData.school}
                        onChange={handleChange}
                        placeholder="University or PA program"
                      />
                    </div>
                    <div className="form-group">
                      <label>Graduation Year</label>
                      <input
                        type="number"
                        name="graduationYear"
                        value={formData.graduationYear}
                        onChange={handleChange}
                        placeholder="2025"
                      />
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label>Certifications (comma-separated)</label>
                  <input
                    type="text"
                    name="certifications"
                    value={formData.certifications}
                    onChange={handleChange}
                    placeholder="e.g., NCCPA, ACLS, PALS"
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="btn btn-secondary"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" disabled={loading}>
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
