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
            hishamali.dev
          </a>
          <div className="nav-links">
            <a href="#console" className="nav-link">console</a>
            <a href="#specs" className="nav-link">specs</a>
            <a href="#workspace" className="nav-link">workspace</a>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <section className="hero-section">
          {/* Pill status badge */}
          <div className="hero-label">
            ● system_active
          </div>
          
          <h1 className="hero-title">
            Designing systems that run with absolute precision.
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
