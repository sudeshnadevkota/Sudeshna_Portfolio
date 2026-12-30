import { useEffect } from 'react'
import AskMe from './components/AskMe.jsx'
import AtLaptop from './components/AtLaptop.jsx'
import Build from './components/Build.jsx'
import Contact from './components/Contact.jsx'
import Lettering from './components/Lettering.jsx'
import ProjectArt from './components/ProjectArt.jsx'
import Quotes from './components/Quotes.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import Spark from './components/Spark.jsx'
import { me, projects, moreProjects, skills, education, photos, work } from './data.js'
import { startMotion } from './motion.js'

function Hero() {
  return (
    <header className="hero paper" id="top">
      <nav aria-label="Main">
        <a href="#about">About</a>
        <a href="#ask">Ask me</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <div className="poster">
        <div className="arch">
          <div className="arch-window">
            <img className="portrait" src={photos.portrait.src} alt={photos.portrait.alt} width="1000" height="1000" />
          </div>
        </div>
        <Spark className="s1" />
        <Spark className="s2" />
        <Spark className="s3" />
        <h1>
          <Lettering text={me.firstName} />
          <span className="surname">{me.lastName}</span>
        </h1>
      </div>
      <p className="intro">{me.intro}</p>
      <p className="actions">
        <a className="button" href="#projects">See my projects</a>
        <a className="button light" href="#contact">Contact me</a>
      </p>
    </header>
  )
}

function About() {
  return (
    <section className="about" id="about">
      <div className="wrap split">
        <div>
          <h2>About me</h2>
          {me.about.map((p) => <p key={p}>{p}</p>)}
        </div>
        <div className="photos">
          <figure className="polaroid" data-in="">
            <img src={photos.main.src} alt={photos.main.alt} width="900" height="900" />
            <figcaption>Hello there!</figcaption>
          </figure>
          <figure className="polaroid second" data-in="">
            <img src={photos.second.src} alt={photos.second.alt} width="700" height="700" loading="lazy" />
          </figure>
          <Spark className="s4" />
        </div>
      </div>
    </section>
  )
}

function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="wrap">
        <h2>Projects</h2>
        <div className="comic">
          {projects.map((p) => (
            <article className={`panel ${p.art}`} data-in="" key={p.name}>
              <div className="art">
                <ProjectArt name={p.art} />
                {p.badge && <strong className="badge">{p.badge}</strong>}
              </div>
              <div className="caption">
                <h3>{p.name}</h3>
                <p>{p.text}</p>
                <p className="stack">{p.stack}</p>
                {p.link && <a className="button visit" href={p.link} target="_blank" rel="noreferrer" aria-label={`Visit ${p.name}`}>Visit site</a>}
              </div>
            </article>
          ))}
          {moreProjects.map((p) => (
            <article className="panel small" data-in="" key={p.name}>
              <h3>{p.name}</h3>
              {p.text && <p>{p.text}</p>}
              <p className="stack">{p.stack}</p>
            </article>
          ))}
        </div>
        <p className="more"><a href={`https://${me.github}`}>See the code on GitHub</a></p>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="skills paper" id="skills">
      <div className="wrap split">
        <AtLaptop />
        <div>
          <h2>Skills</h2>
          <div className="skill-groups">
            {skills.map((g) => (
              <div key={g.title} className="group" data-in="">
                <h3>{g.title}</h3>
                <ul>
                  {g.items.map((s) => <li key={s}><Spark />{s}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <h2 className="edu-title">Work</h2>
          <div className="edu" data-in="">
            <div>
              <h3>{work.role}, {work.place}</h3>
              <p>{work.text}</p>
            </div>
            <p className="now">{work.years}</p>
          </div>
          <h2 className="edu-title">Education</h2>
          <div className="edu" data-in="">
            <div>
              <h3>{education.degree}</h3>
              <p>{education.school}<br />{education.note}<br />{education.years}</p>
            </div>
            <p className="cgpa"><b>{education.cgpa}</b>{education.cgpaNote}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  // Links like yoursite.com/#projects should land on that section
  useEffect(() => {
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  useEffect(startMotion, [])

  return (
    <>
      <ThemeToggle />
      <Hero />
      <main>
        <About />
        <AskMe />
        <Build />
        <Projects />
        <Skills />
        <Quotes />
      </main>
      <Contact />
    </>
  )
}
