import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Network.css';

function Network({ user }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');

  useEffect(() => {
    fetchUsers();
  }, [searchTerm, filterType]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (filterType !== 'All') params.userType = filterType;

      const response = await axios.get('/api/users', { params });
      setUsers(response.data.users.filter(u => u._id !== user.id));
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleConnect = async (userId) => {
    try {
      const userToUpdate = users.find(u => u._id === userId);
      const isConnected = user.connections && user.connections.includes(userId);

      if (isConnected) {
        await axios.delete(`/api/users/connect/${userId}`);
      } else {
        await axios.post(`/api/users/connect/${userId}`);
      }

      fetchUsers();
    } catch (error) {
      console.error('Error toggling connection:', error);
    }
  };

  const isConnected = (userId) => {
    return user.connections && user.connections.some(conn =>
      typeof conn === 'string' ? conn === userId : conn._id === userId
    );
  };

  return (
    <div className="network-page">
      <div className="container">
        <h1>Network</h1>

        <div className="network-controls card">
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />

          <div className="filter-buttons">
            <button
              className={`filter-btn ${filterType === 'All' ? 'active' : ''}`}
              onClick={() => setFilterType('All')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filterType === 'PA' ? 'active' : ''}`}
              onClick={() => setFilterType('PA')}
            >
              PAs
            </button>
            <button
              className={`filter-btn ${filterType === 'Pre-PA' ? 'active' : ''}`}
              onClick={() => setFilterType('Pre-PA')}
            >
              Pre-PAs
            </button>
          </div>
        </div>

        <div className="users-grid">
          {loading ? (
            <div className="loading">Loading users...</div>
          ) : users.length === 0 ? (
            <div className="no-results">No users found</div>
          ) : (
            users.map(u => (
              <div key={u._id} className="user-card card">
                <Link to={`/user/${u._id}`} className="user-card-link">
                  <div className="user-avatar">
                    {u.firstName[0]}{u.lastName[0]}
                  </div>
                  <h3>{u.firstName} {u.lastName}</h3>
                  <span className="user-type-badge">{u.userType}</span>
                  {u.specialty && <p className="user-specialty">{u.specialty}</p>}
                  {u.location && <p className="user-location">📍 {u.location}</p>}
                  {u.school && <p className="user-school">🎓 {u.school}</p>}
                </Link>

                <button
                  onClick={() => handleConnect(u._id)}
                  className={`btn ${isConnected(u._id) ? 'btn-secondary' : 'btn-primary'} connect-btn`}
                >
                  {isConnected(u._id) ? 'Connected' : 'Connect'}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Network;
