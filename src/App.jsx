import React from 'react';

export default function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      
      {/* Navigation Header */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#about" className="nav-logo">
            <span className="nav-status" >
              <span className='nav-status-text'>
                portfolio
              </span>
              <span className='nav-status-year'>
                '26
              </span>
            </span>
          </a>
          <div className="nav-links">
            <a href="#console" className="nav-link">console</a>
            <a href="#specs" className="nav-link">specs</a>
            <a href="#workspace" className="nav-link">workspace</a>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main style={{ flex: 1 }}>
        <section className="hero-section">
          
          <h1 className="hero-title">
            Hi, <br /> I'm Hisham Ali.
          </h1>
          
          <p className="hero-profile">
            I'm a software developer building robust web applications and tools. 
            Focused on performance, clean architectures, and crafting refined user interfaces 
            inspired by modern developer tools.
          </p>
        </section>
      </main>

    </div>
  );
}
