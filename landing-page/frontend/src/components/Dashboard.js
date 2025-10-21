import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="dashboard-wrapper">
      {/* Navigation */}
      <nav className="elegant-nav">
        <div className="nav-container">
          <div className="brand-logo">
            <span className="logo-diamond">◆</span>
            <span className="logo-text">AREEBA</span>
          </div>
          
          <ul className="nav-menu">
            <li><a href="#home" className="nav-item">Home</a></li>
            <li><a href="#services" className="nav-item">Services</a></li>
            <li><a href="#about" className="nav-item">About</a></li>
            <li><a href="#contact" className="nav-item">Contact</a></li>
          </ul>

          <div className="nav-actions">
            <div className="user-section">
              <div className="user-avatar">{user?.username?.charAt(0).toUpperCase()}</div>
              <span className="user-name">{user?.username}</span>
            </div>
            <button onClick={handleLogout} className="logout-button">
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-banner">
        <div className="hero-grid">
          <div className="hero-left">
            <span className="hero-badge">PREMIUM BUSINESS SOLUTIONS</span>
            <h1 className="hero-heading">
              Welcome Back,<br />
              <span className="hero-highlight">{user?.username}</span>
            </h1>
            <p className="hero-description">
              Elevate your business with our cutting-edge platform designed for modern enterprises. Experience excellence in every interaction.
            </p>
            <div className="hero-cta">
              <button className="cta-primary">Explore Dashboard</button>
              <button className="cta-secondary">View Analytics</button>
            </div>
          </div>
          <div className="hero-right">
            <div className="floating-metric">
              <div className="metric-icon">📊</div>
              <div className="metric-details">
                <div className="metric-label">Performance</div>
                <div className="metric-value">+127%</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-area">
        <div className="content-container">
          <div className="stats-row">
            <div className="stat-item">
              <div className="stat-emoji">⚡</div>
              <div className="stat-figure">99.9%</div>
              <div className="stat-text">Uptime</div>
            </div>
            <div className="stat-item">
              <div className="stat-emoji">🎯</div>
              <div className="stat-figure">500+</div>
              <div className="stat-text">Clients</div>
            </div>
            <div className="stat-item">
              <div className="stat-emoji">🏆</div>
              <div className="stat-figure">50+</div>
              <div className="stat-text">Awards</div>
            </div>
            <div className="stat-item">
              <div className="stat-emoji">💼</div>
              <div className="stat-figure">24/7</div>
              <div className="stat-text">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <section className="main-content">
        <div className="content-container">
          <div className="section-intro">
            <h2 className="section-heading">Account Overview</h2>
            <p className="section-text">Manage your profile and monitor your activity</p>
          </div>

          <div className="cards-layout">
            {/* Profile Card */}
            <div className="info-card">
              <div className="card-top">
                <h3 className="card-heading">Profile Information</h3>
                <span className="verified-badge">Verified</span>
              </div>
              <div className="card-content">
                <div className="detail-row">
                  <span className="detail-key">Username</span>
                  <span className="detail-val">{user?.username}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-key">Email</span>
                  <span className="detail-val">{user?.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-key">User ID</span>
                  <span className="detail-val">#{user?.id}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-key">Status</span>
                  <span className="detail-val status-online">● Active</span>
                </div>
              </div>
            </div>

            {/* Activity Card */}
            <div className="info-card">
              <div className="card-top">
                <h3 className="card-heading">Recent Activity</h3>
              </div>
              <div className="card-content">
                <div className="timeline-entry">
                  <div className="timeline-marker marker-success"></div>
                  <div className="timeline-info">
                    <div className="timeline-title">Successful Login</div>
                    <div className="timeline-timestamp">Just now</div>
                  </div>
                </div>
                <div className="timeline-entry">
                  <div className="timeline-marker marker-blue"></div>
                  <div className="timeline-info">
                    <div className="timeline-title">Account Created</div>
                    <div className="timeline-timestamp">Today</div>
                  </div>
                </div>
                <div className="timeline-entry">
                  <div className="timeline-marker marker-purple"></div>
                  <div className="timeline-info">
                    <div className="timeline-title">Email Verified</div>
                    <div className="timeline-timestamp">Today</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className="info-card">
              <div className="card-top">
                <h3 className="card-heading">Quick Actions</h3>
              </div>
              <div className="card-content">
                <div className="actions-grid">
                  <button className="quick-action">
                    <span className="action-emoji">✏️</span>
                    <span className="action-label">Edit Profile</span>
                  </button>
                  <button className="quick-action">
                    <span className="action-emoji">🔐</span>
                    <span className="action-label">Security</span>
                  </button>
                  <button className="quick-action">
                    <span className="action-emoji">⚙️</span>
                    <span className="action-label">Settings</span>
                  </button>
                  <button className="quick-action">
                    <span className="action-emoji">💬</span>
                    <span className="action-label">Support</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Technology Stack Card */}
            <div className="info-card premium-card">
              <div className="card-top">
                <h3 className="card-heading premium-heading">Technology Stack</h3>
              </div>
              <div className="card-content">
                <p className="premium-intro">
                  Built with modern DevOps practices and enterprise-grade infrastructure:
                </p>
                <div className="tech-stack">
                  <div className="tech-row">✓ React.js Frontend</div>
                  <div className="tech-row">✓ Node.js Backend</div>
                  <div className="tech-row">✓ MySQL Database</div>
                  <div className="tech-row">✓ Docker Containers</div>
                  <div className="tech-row">✓ Kubernetes Orchestration</div>
                  <div className="tech-row">✓ CI/CD Pipeline</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="elegant-footer">
        <div className="content-container">
          <div className="footer-columns">
            <div className="footer-block">
              <div className="footer-brand">
                <span className="logo-diamond">◆</span>
                <span className="footer-logo-text">AREEBA</span>
              </div>
              <p className="footer-about">
                Enterprise-grade solutions for modern businesses. Built with precision and care.
              </p>
            </div>
            <div className="footer-block">
              <h4 className="footer-heading">Company</h4>
              <a href="#" className="footer-link">About Us</a>
              <a href="#" className="footer-link">Services</a>
              <a href="#" className="footer-link">Careers</a>
            </div>
            <div className="footer-block">
              <h4 className="footer-heading">Resources</h4>
              <a href="#" className="footer-link">Documentation</a>
              <a href="#" className="footer-link">API</a>
              <a href="#" className="footer-link">Support</a>
            </div>
            <div className="footer-block">
              <h4 className="footer-heading">Legal</h4>
              <a href="#" className="footer-link">Privacy</a>
              <a href="#" className="footer-link">Terms</a>
              <a href="#" className="footer-link">Security</a>
            </div>
          </div>
          <div className="footer-base">
            <p className="footer-copy">© 2025 Areeba. All rights reserved.</p>
            <div className="footer-tech-badges">
              <span className="tech-badge">React</span>
              <span className="tech-badge">Docker</span>
              <span className="tech-badge">Kubernetes</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Dashboard;