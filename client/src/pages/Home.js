import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to Auth App</h1>
        <p className="tagline">Secure JWT Authentication with React & Node.js</p>
        
        <div className="features">
          <div className="feature">
            <span className="icon">🔐</span>
            <h3>Secure Authentication</h3>
            <p>JWT-based authentication with bcrypt password hashing</p>
          </div>
          <div className="feature">
            <span className="icon">⚡</span>
            <h3>Modern Stack</h3>
            <p>Built with React 18, Node.js, Express & MongoDB</p>
          </div>
          <div className="feature">
            <span className="icon">🎨</span>
            <h3>Beautiful UI</h3>
            <p>Clean, responsive design with gradient themes</p>
          </div>
        </div>

        <div className="cta-buttons">
          <Link to="/register" className="btn btn-primary">Get Started</Link>
          <Link to="/login" className="btn btn-secondary">Sign In</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;
