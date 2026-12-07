import './App.css'

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">EM<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#tradind">Trading</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">Let's talk ↗</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

            <h1>
              Hi, I'm <span>Eric Mageto.</span>
              <br />
              I build things for the web.
            </h1>

            <p className="intro">
              An IT student and aspiring software developer passionate
              about technology, problem-solving and creating useful
              digital experiences.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore my work ↗
              </a>
              <a href="#contact" className="secondary-button">
                Contact me
              </a>
              <a
               href="/Eric_Mageto_CV.pdf"
               download="Eric_Mageto_CV.pdf"
               className="btn btn-primary"
              >
                <span className="download-icon">↓</span>
                Download My CV
              </a>

            </div>
          </div>

          <div className="hero-card">
            <img
             src="/profile.jpeg"
             alt="Eric Mageto"
             className="profile-photo"
             />
            <p className="card-label">CURRENT FOCUS</p>
            <h3>Learning. Building. Growing.</h3>
            <p>Turning curiosity into practical skills and projects.</p>
            <div className="status">
              <span></span> Open to opportunities
            </div>
            <div className="social-links">
              <a
               href="https://github.com/mzazi-hub"
               target="_blank"
               rel="noreferrer"
               >
                GitHub ↗️ 
              </a>

              <a
               href="https://www.linkedin.com/in/eric-mageto"
               target="_blank"
               rel="noreferrer"
               >
                LinkedIn ↗️
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <p className="eyebrow">01 / ABOUT ME</p>
          <h2>A little about me.</h2>
          <p className="section-text">
            I'm Eric Mageto, an Information Technology student
            interested in software development, computing and
            technology. I enjoy learning new skills, solving
            problems and turning ideas into practical solutions.
            I'm currently developing my technical abilities
            through learning and hands-on projects.
          </p>
        </section>

        <section className="section" id="skills">
          <p className="eyebrow">02 / MY SKILLS</p>
          <h2>Technologies I'm exploring.</h2>

          <div className="skills-grid">
            {['HTML', 'CSS', 'JavaScript', 'React',
              'Python', 'Microsoft Excel', 'Git', 'VS Code'
            ].map(skill => (
              <div className="skill" key={skill}>{skill}</div>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <p className="eyebrow">03 / MY WORK</p>
          <h2>Projects & experiments.</h2>
          <p className="section-text">
            This is where I'll showcase projects I've built
            and practical problems I've worked on.
          </p>

          <div className="projects-grid">
            <article className="project-card">
              <span>01 / WEB DEVELOPMENT</span>
              <h3>Personal Portfolio</h3>
              <p>
                A personal website built using React and CSS
                to introduce myself and showcase my work.
              </p>
              <a href="#home">You're viewing this project ↗</a>
            </article>

            <article className="project-card">
              <span>04 / FULL-STACK DEVELOPMENT</span>
              <h3>Expense Tracker Web App</h3>
              <p>
                A responsive expense management web application
                built with Python Flask, SQLite, HTML and CSS.
                Features expense tracking, search, filtering,
                interactive charts and dashboard analytics.
              </p>

              <div className="project-links">
                <a
                  href="https://expense-tracker-web-dj3w.onrender.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo ↗
                </a>

                <a
                  href="https://github.com/mzazi-hub/expense-tracker-web"
                  target="_blank"
                  rel="noreferrer"
                >
                  View Source ↗
                </a>
              </div>
            </article>

            <article className="project-card">
              <span>03 / PYTHON DEVELOPMENT</span>
              <h3>Python Expense Tracker</h3>
              <p>
                A Python application for recording expenses,
                tracking spending, searching transactions and
                generating professional Excel reports with charts.
              </p>
              <a
                href="https://github.com/mzazi-hub/python-expense-tracker"
                target="_blank"
                rel="noreferrer"
              >
                View on GitHub ↗
              </a>
            </article>
            
            <article className="project-card">
              <span>02 / DATA & EXCEL</span>
              <h3>Sales Management System</h3>
              <p>
                A practical Excel project exploring sales
                records, formulas and data analysis.
              </p>
              <a href="#contact">Project details coming soon ↗</a>
            </article>
          </div>
        </section>

        <section className="section" id="trading">
          <p className="eyebrow">04 / TRADING</p>
          <h2>Understanding the markets.</h2>

          <p className="section-text">
            Beyond software development, I have a strong
            interest in financial markets, forex trading
            and trading technology.
          </p>

          <div className="projects-grid">
            <article className="project-card">
              <span>01 / MARKET ANALYSIS</span>
              <h3>Forex & Market Analysis</h3>
              <p>
                Analysing XAUUSD, EURUSD and XAEUR using
                market structure, liquidity concepts,
                order blocks and Smart Money Concepts.
              </p>
            </article>

            <article className="project-card">
              <span>02 / TRADING TECHNOLOGY</span>
              <h3>Algorithmic Trading</h3>
              <p>
                Exploring MetaTrader 5 automation,
                Expert Advisor development, trade
                management and strategy testing.
              </p>
            </article>

            <article className="project-card">
              <span>03 / RISK MANAGEMENT</span>
              <h3>Trading Performance</h3>
              <p>
                Focused on risk management, trading
                discipline, journaling and analysing
                trading performance.
              </p>
            </article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">05 / GET IN TOUCH</p>
          <h2>Have an idea? Let's connect.</h2>

          <p>
            I'm interested in learning, collaborating and
            exploring new opportunities in technology.
          </p>

          <p className="contact-email">
            magetoeric09@gmail.com
          </p>

          <div className="contact-actions">
            <a
              className="contact-icon-button"
              href="mailto:magetoeric09@gmail.com"
              aria-label="Email"
            >
              <img
                src="https://www.gstatic.com/images/branding/product/1x/gmail_48dp.png"
                alt="Gmail"
              />
            </a>

            <a
              className="contact-icon-button"
              href="https://www.linkedin.com/in/eric-mageto"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg"
                alt="LinkedIn"
              />
            </a>

            <a
              className="contact-icon-button"
              href="https://github.com/mzazi-hub"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <img
                src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/github.svg"
                alt="GitHub"
              />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>© {new Date().getFullYear()} Eric Mageto. Built with React.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
