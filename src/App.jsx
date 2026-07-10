import React from 'react';

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
      
      {/* Spotlight Aura overlay */}
      <div className="ambient-glow" />
      
      {/* Navigation Header */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#about" className="nav-logo">
            <span className="nav-status-dot" />
            Hisham Ali
          </a>
          <div className="nav-links">
            <a href="#profile" className="nav-link">profile</a>
            <a href="#projects" className="nav-link">projects</a>
            <a href="#experience" className="nav-link">experience</a>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <section className="hero-section">
          {/* Pill status badge */}
          <div className="hero-label">
            ● server_running
          </div>
          
          <h1 className="hero-title">
            Frontend, backend, everything in between.
          </h1>
          
          <p className="hero-profile">
            I'm Hisham Ali, a software developer building robust web applications and tools. 
            Focused on performance, clean architectures, and crafting refined user interfaces 
            inspired by modern developer tools.
          </p>

          {/* CTA Buttons */}
          <div className="cta-group">
            <a href="#workspace" className="btn btn-primary">
              View Work →
            </a>
            <a href="#console" className="btn btn-secondary">
              Open Console
            </a>
          </div>
        </section>
      </main>

    </div>
  );
}
