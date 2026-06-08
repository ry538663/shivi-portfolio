const experiences = [
  {
    role: 'Software Engineer Intern',
    company: 'AlkaTech Software Solution Pvt. Ltd (Remote)',
    location: 'Lucknow, Uttar Pradesh',
    date: 'Nov 2024 – Apr 2025',
    bullets: [
      'Built and maintained full-stack web applications using React, Node.js, PostgreSQL, and AWS — contributing to 3+ production features across agile sprint cycles.',
      'Collaborated with a cross-functional team to design REST APIs and integrate third-party services, improving backend response efficiency.',
      'Followed code review processes and industry best practices (clean code, modular design, Git branching) to deliver maintainable, well-documented code.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <p className="section-subtitle" style={{ marginBottom: 0 }}>My Journey</p>
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">Professional experience building production-ready software</p>

        <div className="timeline">
          {experiences.map((exp, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" />
              <div className="glass-card timeline-card">
                <div className="timeline-header">
                  <div>
                    <div className="timeline-role">{exp.role}</div>
                    <div className="timeline-company">
                      🏢 {exp.company}
                    </div>
                  </div>
                  <span className="timeline-date">{exp.date}</span>
                </div>
                <ul className="timeline-bullets">
                  {exp.bullets.map((b, j) => <li key={j}>{b}</li>)}
                </ul>
                <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {['React', 'Node.js', 'PostgreSQL', 'AWS', 'REST APIs', 'Git'].map(t => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Education */}
          <div className="timeline-item">
            <div className="timeline-dot" style={{ background: 'var(--accent-cyan)' }} />
            <div className="glass-card timeline-card">
              <div className="timeline-header">
                <div>
                  <div className="timeline-role">Bachelor of Technology — Computer Science & Engineering</div>
                  <div className="timeline-company">🎓 Babu Banarasi Das University, Lucknow</div>
                </div>
                <span className="timeline-date">Jul 2022 – May 2026</span>
              </div>
              <ul className="timeline-bullets">
                <li>Maintained a stellar GPA of <strong style={{ color: 'var(--accent-green)' }}>8.77/10</strong> through 7 semesters.</li>
                <li>Published research paper at IEEE iConSCEPT 2025 on autonomous accident detection.</li>
                <li>Participated in NSS, hackathons (ISRO, Adobe), and GDG Solution Challenge.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
