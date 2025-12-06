import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <nav className="dashboard-nav">
        <h2>Auth App</h2>
        <button onClick={handleLogout} className="btn-logout">
          Logout
        </button>
      </nav>

      <div className="dashboard-content">
        <div className="welcome-card">
          <h1>Welcome, {user?.name}! 🎉</h1>
          <p className="subtitle">You are successfully logged in</p>

          <div className="user-info">
            <h3>Your Profile</h3>
            <div className="info-grid">
              <div className="info-item">
                <span className="label">Name:</span>
                <span className="value">{user?.name}</span>
              </div>
              <div className="info-item">
                <span className="label">Email:</span>
                <span className="value">{user?.email}</span>
              </div>
              <div className="info-item">
                <span className="label">Role:</span>
                <span className="value badge">{user?.role}</span>
              </div>
              <div className="info-item">
                <span className="label">ID:</span>
                <span className="value">{user?.id}</span>
              </div>
            </div>
          </div>

          <div className="protected-info">
            <h3>Protected Content</h3>
            <p>This page is only accessible to authenticated users. Your JWT token is being used to verify your identity.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
