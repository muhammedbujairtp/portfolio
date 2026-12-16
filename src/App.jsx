const skillGroups = [
  {
    title: 'Build',
    text: 'I turn ideas into working websites and understand the systems they run on.',
    items: ['Web Development', 'BCA (Computer Applications)', 'CCNA Networking', 'Business Analytics'],
  },
  {
    title: 'Grow',
    text: 'I help brands get found, understood and remembered online.',
    items: ['Digital Marketing', 'Business Analytics'],
  },
  {
    title: 'Create',
    text: 'I shoot, edit and design the visuals that make a message stick.',
    items: ['Graphic Design', 'Videography', 'Video Editing', 'Photo Editing'],
  },
]

const certifications = [
  'BCA (Bachelor of Computer Applications)',
  'Web Development',
  'Digital Marketing',
  'Graphic Design',
  'Business Analytics',
  'CCNA Computer Networking',
  'Videography, Video Editing and Photo Editing',
]

const projects = [
  { name: 'Your first project', type: 'Web Development', note: 'Describe what you built and the tools you used.' },
  { name: 'Your second project', type: 'Video Editing', note: 'Add a short reel or a link to your work.' },
  { name: 'Your third project', type: 'Graphic Design', note: 'Show a poster, logo or brand kit you designed.' },
]

function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="brand">MB</a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="hero-role">BCA graduate · Developer · Marketer · Creator</p>
          <h1 className="hero-name" aria-label="Muhammed Bujair TP">
            <span><i>Muhammed</i></span>
            <span><i>Bujair TP</i></span>
          </h1>
          <p className="hero-sub">
            I build websites, grow brands and make videos and visuals, all from one skill set.
          </p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#work">See my work</a>
            <a className="btn btn-line" href="/Muhammed-Bujair-CV.pdf" target="_blank" rel="noreferrer">View my CV</a>
            <a className="btn btn-line" href="#contact">Get in touch</a>
          </div>
        </section>

        <section className="section light about" id="about">
          <h2>About me</h2>
          <div className="about-wrap">
            <img className="about-photo" src="/photo.jpg" alt="Muhammed Bujair TP" />
            <div className="about-body">
              <p>
                I&rsquo;m Muhammed Bujair TP, a computer applications graduate from India. I studied
                code, networks and business, and I also learned the creative side: design, video and
                photography.
              </p>
              <p>
                That mix means I can build a site, explain the numbers behind it, and produce the
                content that fills it. I&rsquo;m looking for work and projects where those skills meet.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <h2>What I do</h2>
          <div className="groups">
            {skillGroups.map((g) => (
              <article className="group" key={g.title}>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section cert" id="certs">
          <h2>Education and certifications</h2>
          <ul className="cert-list">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className="section" id="work">
          <h2>Selected work</h2>
          <div className="projects">
            {projects.map((p) => (
              <article className="project" key={p.name}>
                <p className="project-type">{p.type}</p>
                <h3>{p.name}</h3>
                <p>{p.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section light contact-section" id="contact">
          <div className="contact">
            <div className="contact-intro">
              <h2>Let&rsquo;s work together</h2>
              <p>Have a project, a job or an idea? Send me a message and I&rsquo;ll reply as soon as I can.</p>
              <a className="btn btn-solid" href="mailto:muhammedbujair10@gmail.com">Send an email</a>
            </div>
            <ul className="contact-list">
              <li>
                <a href="mailto:muhammedbujair10@gmail.com">
                  <span>Email</span>
                  <strong>muhammedbujair10@gmail.com</strong>
                </a>
              </li>
              <li>
                <a href="tel:+919778731084">
                  <span>Phone</span>
                  <strong>+91 9778731084</strong>
                </a>
              </li>
              <li>
                <a href="https://instagram.com/m__.bujair" target="_blank" rel="noreferrer">
                  <span>Instagram</span>
                  <strong>@m__.bujair</strong>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/YOUR-LINKEDIN-ID" target="_blank" rel="noreferrer">
                  <span>LinkedIn</span>
                  <strong>Muhammed Bujair</strong>
                </a>
              </li>
              <li>
                <a href="https://github.com/YOUR-GITHUB-USERNAME" target="_blank" rel="noreferrer">
                  <span>GitHub</span>
                  <strong>Muhammed Bujair TP</strong>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">© {new Date().getFullYear()} Muhammed Bujair TP</footer>
    </>
  )
}

export default App