const projects = [
  {
    icon: '🚨',
    name: 'Real-Time Accident Detection & Emergency Response Web App',
    desc: 'A smart web application to automatically detect accidents in real time using IoT sensors (ESP32 + MPU-6050) and trigger emergency alerts to nearby hospitals and contacts. Integrated Google Maps API for live location tracking.',
    tech: ['React', 'Django', 'AWS', 'ESP32', 'JWT', 'REST APIs', 'Google Maps API'],
    badge: '🏆 IEEE iConSCEPT 2025',
    badgeColor: 'var(--accent-cyan)',
    githubUrl: 'https://github.com/Shivaniyad13',
    paper: 'https://github.com/Shivaniyad13',
  },
  {
    icon: '🌿',
    name: 'Air Quality Visualizer & Forecast App',
    desc: 'Real-time AQI visualization website for rural and urban areas using satellite and sensor data. Implements predictive AQI forecasting for 24–72 hours using machine learning models with health advisory alerts.',
    tech: ['Leaflet.js', 'OpenStreetMap', 'Python', 'Machine Learning', 'REST APIs'],
    badge: null,
    githubUrl: 'https://github.com/Shivaniyad13',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section" style={{ background: 'rgba(10,22,40,0.6)' }}>
      <div className="container">
        <p className="section-subtitle" style={{ marginBottom: 0 }}>What I've Built</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Real-world applications combining hardware, software and cloud</p>

        <div className="projects-grid">
          {projects.map((p, i) => (
            <div key={i} className="glass-card project-card">
              <div className="project-header">
                <div className="project-icon">{p.icon}</div>
                {p.badge && (
                  <span className="badge badge-cyan">{p.badge}</span>
                )}
              </div>

              <h3 className="project-name">{p.name}</h3>
              <p className="project-desc">{p.desc}</p>

              <div className="project-tech">
                {p.tech.map(t => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={p.githubUrl} target="_blank" rel="noreferrer" className="project-link">
                  🐙 GitHub
                </a>
                {p.paper && (
                  <a href={p.paper} target="_blank" rel="noreferrer" className="project-link">
                    📄 Research Paper
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <a
            href="https://github.com/Shivaniyad13"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
            style={{ display: 'inline-flex' }}
          >
            🐙 View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
