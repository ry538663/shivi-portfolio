const skillGroups = [
  {
    icon: '💻',
    title: 'Languages',
    tags: ['C++', 'Python', 'JavaScript', 'SQL'],
    color: 'purple',
  },
  {
    icon: '🎨',
    title: 'Frontend',
    tags: ['React.js', 'Next.js', 'HTML', 'CSS', 'Leaflet.js'],
    color: 'cyan',
  },
  {
    icon: '⚙️',
    title: 'Backend',
    tags: ['Node.js', 'Express.js', 'Django', 'REST APIs', 'FastAPI', 'JWT Auth'],
    color: 'green',
  },
  {
    icon: '🗄️',
    title: 'Databases',
    tags: ['MongoDB', 'MySQL', 'PostgreSQL'],
    color: 'pink',
  },
  {
    icon: '☁️',
    title: 'Cloud & DevOps',
    tags: ['AWS', 'Azure', 'Git', 'GitHub', 'Vercel', 'Netlify'],
    color: 'purple',
  },
  {
    icon: '🛠️',
    title: 'Tools',
    tags: ['VS Code', 'Postman', 'ESP32', 'IoT', 'OpenStreetMap'],
    color: 'cyan',
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'rgba(10,22,40,0.6)' }}>
      <div className="container">
        <p className="section-subtitle" style={{ marginBottom: 0 }}>What I Know</p>
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Technologies I've worked with across the full stack</p>

        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="glass-card skill-card">
              <div className="skill-icon">{group.icon}</div>
              <h4>{group.title}</h4>
              <div className="skill-tags">
                {group.tags.map(tag => (
                  <span key={tag} className="skill-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
