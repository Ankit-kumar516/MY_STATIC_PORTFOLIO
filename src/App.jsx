import './App.css'

function App() {
  const portfolio = {
    name: 'Ankit Kumar',
    role: 'Frontend Developer',
    bio: 'I build responsive and user-friendly websites using HTML, CSS, JavaScript, and React.',
    email: 'youremail@example.com',
    location: 'India',
    skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Git'],
    projects: [
      {
        title: 'Portfolio Website',
        description: 'A personal website to show my profile, skills, and projects.',
        stack: 'React, CSS',
      },
      {
        title: 'Landing Page',
        description: 'A clean and mobile-friendly landing page for a small business.',
        stack: 'HTML, CSS, JavaScript',
      },
      {
        title: 'Task Tracker',
        description: 'A simple app to add, complete, and manage daily tasks.',
        stack: 'React, Local Storage',
      },
    ],
  }

  return (
    <main className="portfolio">
      <section className="hero">
        <p className="tag">Portfolio</p>
        <h1>{portfolio.name}</h1>
        <h2>{portfolio.role}</h2>
        <p>{portfolio.bio}</p>
      </section>

      <section className="card">
        <h3>About Me</h3>
        <p>
          I am a passionate web developer from {portfolio.location}. I enjoy creating
          simple, clean, and useful websites.
        </p>
      </section>

      <section className="card">
        <h3>Skills</h3>
        <div className="skills-list">
          {portfolio.skills.map((skill) => (
            <span key={skill} className="skill-pill">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Projects</h3>
        <div className="projects-grid">
          {portfolio.projects.map((project) => (
            <article key={project.title} className="project-item">
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <small>{project.stack}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="card contact-card">
        <h3>Contact</h3>
        <p>Email: {portfolio.email}</p>
      </section>
    </main>
  )
}

export default App
