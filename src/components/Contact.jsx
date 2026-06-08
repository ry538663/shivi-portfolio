const contacts = [
  {
    icon: '📧',
    cls: 'email',
    label: 'Email',
    value: 'shiviyadav1304@gmail.com',
    href: 'mailto:shiviyadav1304@gmail.com',
  },
  {
    icon: '💼',
    cls: 'linkedin',
    label: 'LinkedIn',
    value: 'Shivani Yadav',
    href: 'https://linkedin.com/in/Shivani-yadav-184032290',
  },
  {
    icon: '🐙',
    cls: 'github',
    label: 'GitHub',
    value: 'Shivaniyad13',
    href: 'https://github.com/Shivaniyad13',
  },
  {
    icon: '📱',
    cls: 'phone',
    label: 'Phone',
    value: '+91 8726398174',
    href: 'tel:8726398174',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section" style={{ background: 'rgba(10,22,40,0.6)' }}>
      <div className="container">
        <div className="contact-wrapper">
          <p className="section-subtitle" style={{ marginBottom: 0 }}>Say Hello</p>
          <h2 className="section-title">Get In Touch</h2>

          <p className="contact-desc">
            I'm actively looking for full-time opportunities as a Software Developer / Full-Stack Engineer.
            Whether you have a role, a project, or just want to connect — I'd love to hear from you!
          </p>

          <div className="contact-links">
            {contacts.map(c => (
              <a
                key={c.cls}
                href={c.href}
                target={c.cls !== 'phone' && c.cls !== 'email' ? '_blank' : undefined}
                rel="noreferrer"
                className="glass-card contact-card"
              >
                <div className={`contact-icon ${c.cls}`}>{c.icon}</div>
                <div className="contact-info">
                  <span className="c-label">{c.label}</span>
                  <span className="c-value">{c.value}</span>
                </div>
              </a>
            ))}
          </div>

          <div style={{ marginTop: 16 }}>
            <a href="mailto:shiviyadav1304@gmail.com" className="btn-primary" style={{ display: 'inline-flex' }}>
              ✉️ Send Me an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
