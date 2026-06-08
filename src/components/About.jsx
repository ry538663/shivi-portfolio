import { useState } from 'react';

export default function About() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="about" className="section">
      <div className="container">
        <p className="section-subtitle" style={{ marginBottom: 0 }}>Who I Am</p>
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Driven developer with a passion for clean code and real-world impact</p>

        <div className="about-grid">
          <div className="about-avatar-wrap">
            <div className="about-avatar-ring" style={{ position: 'relative' }}>
              {!imgError ? (
                <img
                  src="/shivani.jpg"
                  alt="Shivani Yadav"
                  className="about-photo"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="about-avatar-fallback">SY</div>
              )}
              <div className="about-gpa">
                <div className="gpa-num">8.77</div>
                <div className="gpa-label">GPA</div>
              </div>
            </div>
          </div>

          <div className="about-text">
            <h3>Building the web, <span className="gradient-text">one component at a time</span></h3>
            <p>
              I'm a Computer Science & Engineering graduate (B.Tech, 2022–2026) from Babu Banarasi Das University,
              Lucknow. With hands-on industry experience as a Software Engineer Intern at AlkaTech Software Solution,
              I've worked across the full stack — from React frontends to Node.js backends and AWS deployments.
            </p>
            <p>
              My work spans IoT-based emergency response systems, air quality visualization platforms, and
              REST API design. I've had my research published at IEEE iConSCEPT 2025 and hold Microsoft Azure
              certification.
            </p>

            <div className="about-info-grid">
              <div className="info-item">
                <span className="info-label">Degree</span>
                <span className="info-value">B.Tech — CSE</span>
              </div>
              <div className="info-item">
                <span className="info-label">University</span>
                <span className="info-value">BBD University, Lucknow</span>
              </div>
              <div className="info-item">
                <span className="info-label">Graduation</span>
                <span className="info-value">May 2026</span>
              </div>
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">Lucknow, India</span>
              </div>
              <div className="info-item">
                <span className="info-label">Internship</span>
                <span className="info-value">AlkaTech Pvt. Ltd</span>
              </div>
              <div className="info-item">
                <span className="info-label">Availability</span>
                <span className="info-value" style={{ color: 'var(--accent-green)' }}>
                  ✅ Open to Work
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
