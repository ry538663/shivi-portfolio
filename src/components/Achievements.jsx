const achievements = [
  {
    icon: '📜',
    title: 'IEEE iConSCEPT 2025 Research Paper',
    desc: '"A Real-Time Web Application for Autonomous Accident Detection and Emergency Response Coordination" — Published at IEEE.',
  },
  {
    icon: '☁️',
    title: 'Microsoft Certified: Azure Data Scientist Associate',
    desc: 'Earned industry-recognized Microsoft certification in Azure AI and data science.',
  },
  {
    icon: '🏆',
    title: 'GDG on Campus Solution Challenge',
    desc: 'Participated in Google Developer Groups Solution Challenge, building innovative real-world solutions.',
  },
  {
    icon: '🚀',
    title: 'ISRO & Adobe Hackathons',
    desc: 'Led teams in multiple hackathons organized by ISRO and Adobe, focusing on real-world problem solving.',
  },
  {
    icon: '🌟',
    title: 'Soft Skills Training — Learnovate Enterprises',
    desc: 'Successfully completed professional development training (Nov 2024 – Mar 2025).',
  },
  {
    icon: '🎖️',
    title: 'NSS Volunteer — 6+ Months',
    desc: 'Volunteered in the National Service Scheme, contributing to community development initiatives.',
  },
  {
    icon: '🏅',
    title: 'NextGen Hackathon 2025',
    desc: 'Earned Certificate of Participation organized by ACM Fremont Chapter for innovative project collaboration.',
  },
  {
    icon: '⭐',
    title: 'BBD University Competition',
    desc: 'Participated in prestigious BBD University competition and received outstanding performance certificate.',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <p className="section-subtitle" style={{ marginBottom: 0 }}>Recognition</p>
        <h2 className="section-title">Achievements</h2>
        <p className="section-subtitle">Awards, certifications, and milestones I'm proud of</p>

        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <div key={i} className="glass-card achievement-card">
              <div className="achievement-icon">{a.icon}</div>
              <div className="achievement-content">
                <h4>{a.title}</h4>
                <p>{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
