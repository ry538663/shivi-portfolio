import { useState, useEffect } from 'react';

const roles = [
  'Full-Stack Developer',
  'React & Node.js Engineer',
  'IoT & Cloud Enthusiast',
  'Open Source Contributor',
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setRoleIdx((roleIdx + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIdx]);

  return (
    <section id="hero" className="hero">
      <div className="hero-bg" />
      <div className="hero-overlay" />

      <div className="container hero-content">
        <div className="hero-eyebrow">
          <span className="eyebrow-line" />
          <span className="eyebrow-text">Hello, World! 👋</span>
        </div>

        <h1 className="hero-name">
          <span className="first">Shivani</span>
          <span className="last">Yadav</span>
        </h1>

        <div className="hero-title">
          <span className="typed">{displayed}</span>
          <span className="cursor" />
        </div>

        <p className="hero-desc">
          B.Tech CSE graduate from Babu Banarasi Das University with a GPA of 8.77/10.
          Passionate about building scalable full-stack web applications, IoT solutions,
          and cloud-native software that solves real-world problems.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">
            🚀 View My Work
          </a>
          <a href="#contact" className="btn-outline">
            ✉️ Get In Touch
          </a>
        </div>

        <div className="hero-socials">
          <span className="social-label">Find me on</span>
          <a href="mailto:shiviyadav1304@gmail.com" className="social-link" title="Email" aria-label="Email">
            📧
          </a>
          <a href="https://linkedin.com/in/Shivani-yadav-184032290" target="_blank" rel="noreferrer" className="social-link" title="LinkedIn" aria-label="LinkedIn">
            💼
          </a>
          <a href="https://github.com/Shivaniyad13" target="_blank" rel="noreferrer" className="social-link" title="GitHub" aria-label="GitHub">
            🐙
          </a>
          <a href="tel:8726398174" className="social-link" title="Phone" aria-label="Phone">
            📱
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-number">8.77</div>
            <div className="stat-label">GPA / 10</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">2+</div>
            <div className="stat-label">Projects Shipped</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5+</div>
            <div className="stat-label">Certifications</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">1</div>
            <div className="stat-label">IEEE Paper</div>
          </div>
        </div>
      </div>
    </section>
  );
}
