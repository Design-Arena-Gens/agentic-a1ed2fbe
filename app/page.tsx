export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <div className="logo">AI INNOVATION</div>
          <h1>Transform Your Business<br />with AI</h1>
          <p className="subtitle">
            Harness the power of cutting-edge artificial intelligence to automate workflows,
            gain insights, and accelerate growth.
          </p>
          <div className="cta-buttons">
            <a href="#contact" className="btn btn-primary">Get Started</a>
            <a href="#features" className="btn btn-secondary">Learn More</a>
          </div>
        </div>
      </section>

      <section id="features" className="features">
        <div className="container">
          <h2>Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Lightning Fast</h3>
              <p>
                Deploy AI models in minutes, not months. Our platform handles the complexity
                so you can focus on innovation.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🧠</div>
              <h3>Smart Automation</h3>
              <p>
                Automate repetitive tasks with intelligent AI agents that learn and adapt
                to your business processes.
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Enterprise Security</h3>
              <p>
                Bank-level encryption and compliance with industry standards keep your
                data safe and secure.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <h3>98%</h3>
              <p>Customer Satisfaction</p>
            </div>
            <div className="stat-item">
              <h3>10M+</h3>
              <p>API Calls Daily</p>
            </div>
            <div className="stat-item">
              <h3>500+</h3>
              <p>Enterprise Clients</p>
            </div>
            <div className="stat-item">
              <h3>24/7</h3>
              <p>Expert Support</p>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="cta-section">
        <div className="container">
          <h2>Ready to Get Started?</h2>
          <p>
            Join hundreds of companies already using our AI platform to transform their business
          </p>
          <div className="cta-buttons">
            <a href="mailto:hello@example.com" className="btn btn-primary">Contact Sales</a>
            <a href="#" className="btn btn-secondary">View Demo</a>
          </div>
        </div>
      </section>
    </main>
  )
}
