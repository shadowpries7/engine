import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './UserProfile.css';

function UserProfile({ currentUser }) {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    fetchUser();
  }, [id]);

  const fetchUser = async () => {
    try {
      const response = await axios.get(`/api/users/${id}`);
      setUser(response.data.user);
      setIsConnected(response.data.user.connections.some(conn => conn._id === currentUser.id));
    } catch (error) {
      console.error('Error fetching user:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async () => {
    try {
      if (isConnected) {
        await axios.delete(`/api/users/connect/${id}`);
        setIsConnected(false);
      } else {
        await axios.post(`/api/users/connect/${id}`);
        setIsConnected(true);
      }
      fetchUser();
    } catch (error) {
      console.error('Error toggling connection:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading profile...</div>;
  }

  if (!user) {
    return <div className="error-message">User not found</div>;
  }

  const isOwnProfile = user._id === currentUser.id;

  return (
    <div className="user-profile-page">
      <div className="container">
        <div className="user-profile-container">
          <div className="user-profile-header card">
            <div className="profile-avatar-large">
              {user.firstName[0]}{user.lastName[0]}
            </div>
            <h1>{user.firstName} {user.lastName}</h1>
            <span className="user-type-badge">{user.userType}</span>

            {!isOwnProfile && (
              <button
                onClick={handleConnect}
                className={`btn ${isConnected ? 'btn-secondary' : 'btn-primary'}`}
              >
                {isConnected ? 'Disconnect' : 'Connect'}
              </button>
            )}
          </div>

          <div className="user-profile-details card">
            <h2>About</h2>

            <div className="profile-info">
              {user.bio && (
                <div className="info-item">
                  <strong>Bio:</strong>
                  <p>{user.bio}</p>
                </div>
              )}

              {user.location && (
                <div className="info-item">
                  <strong>Location:</strong>
                  <p>{user.location}</p>
                </div>
              )}

              {user.userType === 'PA' && user.specialty && (
                <div className="info-item">
                  <strong>Specialty:</strong>
                  <p>{user.specialty}</p>
                </div>
              )}

              {user.userType === 'Pre-PA' && (
                <>
                  {user.school && (
                    <div className="info-item">
                      <strong>School/Program:</strong>
                      <p>{user.school}</p>
                    </div>
                  )}
                  {user.graduationYear && (
                    <div className="info-item">
                      <strong>Graduation Year:</strong>
                      <p>{user.graduationYear}</p>
                    </div>
                  )}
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
                <p>{user.connections.length}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
