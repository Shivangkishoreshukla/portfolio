import { useState } from 'react'
import './App.css'

const projects = [
  { title: 'Safe-Route', description: 'Safety navigation platform with route risk analytics and heatmaps.', tags: ['React', 'Leaflet', 'Tailwind CSS'], icon: '⌖', art: 'route', year: '2025' },
  { title: 'InterviewAI', description: 'AI powered interview preparation built around your role and experience.', tags: ['React', 'Express', 'MongoDB'], icon: '◉', art: 'interview', year: '2026' },
  { title: 'IntelliDocs AI', description: 'Local first PDF question answering with retrieval and page citations.', tags: ['Python', 'RAG', 'Ollama'], icon: '⌘', art: 'docs', year: '2026' },
]

const skills = ['Python', 'JavaScript', 'C++', 'React', 'FastAPI', 'Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'RAG / AI', 'LangChain', 'Ollama', 'ChromaDB', 'Tailwind CSS', 'Power BI']

function Icon({ children }) { return <span className="icon" aria-hidden="true">{children}</span> }

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="nav-bar">
        <a className="brand" href="#home"><span className="brand-mark">SK</span><span>Shivang <b>Kishore</b></span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen ? 'Close' : 'Menu'}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a><a href="#about" onClick={closeMenu}>About</a><a href="#projects" onClick={closeMenu}>Projects</a><a href="#skills" onClick={closeMenu}>Skills</a><a href="#experience" onClick={closeMenu}>Experience</a><a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="nav-cta" href="mailto:shuklashivang419@gmail.com">Let's Talk <span>→</span></a>
      </header>

      <section className="hero" id="home">
        <div className="hero-photo" aria-hidden="true" />
        <div className="hero-copy">
          <p className="hero-hello">Hi, I'm</p>
          <h1>Shivang <span>Kishore</span></h1>
          <h2>Software Developer <i>&amp;</i> <span>AI Enthusiast</span></h2>
          <p className="hero-description">I build useful web experiences, explore the world of AI, and turn ideas into thoughtful products.</p>
          <div className="hero-actions"><a className="button button-hot" href="#projects">View My Projects <span>→</span></a><a className="button button-quiet" href="/Shivang-Kishore-Resume.pdf" download = "Shivang-Kishore-Resume.pdf">Download Resume <span>↓</span></a></div>
          <div className="social-row"><a href="mailto:shuklashivang419@gmail.com" aria-label="Email Shivang">@</a><a href="tel:+918076602321" aria-label="Call Shivang">☎</a><span>NEW DELHI, INDIA</span></div>
          <a className="scroll-cue" href="#about"><span>↓</span> Scroll to explore</a>
        </div>
        <div className="hero-signature">BUILDING<br />WHAT'S NEXT <b>✳</b></div>
        <div className="hero-edge" />
      </section>

      <section className="intro-band" id="about">
        <div className="about-block">
          <p className="section-kicker">// About Me</p>
          <h2>Turning Ideas<br />Into <span>Reality</span></h2>
          <p className="body-copy">I'm a B.Sc. (Hons.) Computer Science student at Dyal Singh College, University of Delhi, passionate about web development, AI/ML, and data analytics. I love solving real-world problems with technology.</p>
          <a className="outline-link" href="#experience">Know More <span>→</span></a>
        </div>
        <div className="quick-facts">
          <div><Icon>&lt;/&gt;</Icon><strong>4</strong><span>Selected projects</span></div>
          <div><Icon>♜</Icon><strong>Core Leader</strong><span>VEERON assistive tech</span></div>
          <div><Icon>⌂</Icon><strong>B.Sc. Computer Science</strong><span>University of Delhi · 2024—2028</span></div>
        </div>
        <div className="skills-block" id="skills">
          <p className="section-kicker">// Skills</p><h2>My Tech Stack</h2>
          <div className="skill-grid">{skills.map((skill, i) => <div className="skill-tile" key={skill}><span className={`skill-symbol symbol-${i % 5}`}>{['⌘', 'JS', '{ }', 'AI', '◈'][i % 5]}</span><span>{skill}</span></div>)}</div>
        </div>
      </section>

      <section className="projects-section" id="projects">
        <div className="section-heading"><div><p className="section-kicker">// Projects</p><h2>Featured Projects</h2></div><a href="mailto:shuklashivang419@gmail.com?subject=Project%20details">Ask about all projects <span>→</span></a></div>
        <div className="project-grid">{projects.map((project) => <article className="project-card" key={project.title}><div className={`project-art art-${project.art}`}><span className="art-symbol">{project.icon}</span><span className="art-lines" /><span className="art-year">{project.year} / SHK</span></div><div className="project-detail"><div><h3>{project.title}</h3><p>{project.description}</p></div><span className="project-arrow">↗</span></div><div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
      </section>

      <section className="lower-band" id="experience">
        <div className="lower-column experience-column"><p className="section-kicker">✦ &nbsp;// Experience</p><div className="experience-entry"><span className="company-mark">V</span><div><h3>Data Analytics Intern</h3><p>Internship Studio · Sep—Dec 2026</p><small>Internship certificate · ISDTAI3700411</small></div></div><div className="experience-entry"><span className="company-mark">V</span><div><h3>Core Leader</h3><p>VEERON · Assistive Bio-Signal Technology</p><small>Team coordination and system integration</small></div></div></div>
        <div className="lower-column"><p className="section-kicker">✺ &nbsp;// Certifications</p><div className="cert-list"><p><b>Oracle</b> Agentic AI Certified Foundations Associate</p><p><b>AMD</b> ROCm Certified Associate</p><p><b>Oracle</b> AI Database Certified Foundations Associate</p><p><b>Jio Institute</b> AI Classroom Foundation Course</p></div><p className="achievement"><span>★</span> National-level Kabaddi player</p></div>
        <div className="lower-column contact-column" id="contact"><p className="section-kicker">✉ &nbsp;// Contact</p><h3>Let's Connect</h3><p>Open to internships, collaborations, and interesting problems.</p><a className="email-link" href="mailto:shuklashivang419@gmail.com">shuklashivang419@gmail.com <span>↗</span></a><a className="phone-link" href="tel:+918076602321">+91 80766 02321</a></div>
      </section>

      <footer className="footer"><span>© 2026 Shivang Kishore. All rights reserved.</span><span className="footer-motto">M O V E &nbsp; F O R W A R D</span><a href="#home">Back to top ↑</a></footer>
    </main>
  )
}

export default App
