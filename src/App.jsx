import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      {/* Top Sub-Navigation Bar */}
      <div className="top-utility-bar">
        <span>Personal</span>
        <span className="active">Business</span>
      </div>

      {/* Main Header Navigation */}
      <header className="navbar">
        <div className="nav-left">
          <div className="brand-logo">
            Pay<span>Pal</span>
          </div>
          <nav>
            <ul className="nav-links">
              <li>Personal</li>
              <li>Business</li>
              <li>Partners</li>
              <li>Useful Info</li>
            </ul>
          </nav>
        </div>

        <div className="nav-right">
          <button className="btn btn-outline">Log In</button>
          <button className="btn btn-primary">Sign Up</button>
        </div>
      </header>

      {/* Main Hero Section */}
      <main className="hero-container">
        <section className="hero-left">
          <p className="hero-eyebrow">PayPal Open</p>
          <h1 className="hero-title">One platform for your business needs</h1>
          <p className="hero-subtitle">
            PayPal Open unifies your PayPal business solutions to help you get paid,
            get growing, and get ahead.
          </p>
          <div className="hero-cta-group">
            <button className="btn btn-dark">Sign Up</button>
            <button className="btn btn-outline-dark">Contact Sales</button>
          </div>
        </section>

        {/* Right Side Static UI Showcase */}
        <section className="hero-right">
          <div className="showcase-card">
            <div className="dashboard-mockup">
              <div className="mockup-header">
                <strong>PayPal Open Dashboard</strong>
                <span className="mockup-badge">Active</span>
              </div>

              <div className="stat-row">
                <div className="stat-box">
                  <div className="stat-label">Total Sales (3