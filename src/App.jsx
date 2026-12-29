import { useState } from 'react'
import { profile, works, skills } from './data.js'

const chipColors = ['#7df9ff', '#fbe0fb', '#fdfd96', '#c4a1ff', '#ff9d85', '#6fc2ff', '#ffb3ef']

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

function Doodle({ type, className }) {
  const paths = {
    star: 'M50 8 61 38 93 40 68 60 76 92 50 73 24 92 32 60 7 40 39 38Z',
    spark: 'M50 5Q55 45 90 50 55 55 50 95 45 55 10 50 45 45 50 5Z',
    arrow: 'M5 75C35 30 70 40 58 65S30 60 55 40 80 25 92 18M76 17l17 0-5 16',
    zigzag: 'M5 30 95 22 30 50 80 52 40 75',
    heart: 'M50 85C-10 45 15 0 50 32 85 0 110 45 50 85Z',
  }
  return (
    <svg className={`doodle ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <path d={paths[type]} />
    </svg>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const select = (id) => {
    setOpen(false)
    go(id)
  }

  return (
    <header className="nav">
      <div className="wrap">
        <span className="logo box">PZ</span>
        <button className="menu-btn box" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? '✕' : '☰'}
        </button>
        <nav className={open ? 'open' : ''}>
          {[['home', 'Home'], ['works', 'Works'], ['skills', 'Skills'], ['contact', 'Contact Me']].map(([id, label]) => (
            <button key={id} onClick={() => select(id)}>{label}</button>
          ))}
          <a className="icon box" style={{ background: '#7df9ff' }} href={profile.github} aria-label="GitHub">GH</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero grid-bg">
      <div className="wrap cols">
        <div>
          <p>Halo, my name is <b>{profile.name}.</b></p>
          <h1>
            <span className="box" style={{ background: '#baffa3' }}>Full-Stack Developer</span> with
            <br />a love for <span className="box" style={{ background: '#fbe0fb' }}>AI.</span>
          </h1>
          <p className="intro">
            I build web apps with <b>React and Node.js</b>, and I'm now growing into Python and AI/ML.
          </p>
          <button className="btn box" onClick={() => go('contact')}>Contact Me</button>
          <Doodle type="zigzag" className="d-zig" />
        </div>
        <div className="portrait">
          <div className="ring" />
          <div className="frame">
            {profile.photo ? <img src={profile.photo} alt={profile.name} /> : <span>👩‍💻</span>}
          </div>
          <span className="hello box">Hello!</span>
          <span className="sticker box">&lt;/&gt;</span>
          <Doodle type="arrow" className="d-arrow" />
        </div>
      </div>
      <Doodle type="star" className="d-star" />
      <Doodle type="spark" className="d-spark" />
    </section>
  )
}

function Works() {
  return (
    <section id="works" className="works">
      <div className="wrap">
        <h2 className="title box" style={{ background: '#fdfd96' }}>
          Works <Doodle type="heart" className="d-heart" />
        </h2>
        <div className="work-grid">
          {works.map((w) => (
            <article key={w.title}>
              <div className="thumb" style={{ background: w.color }}>
                {w.image ? <img src={w.image} alt={`${w.title} screenshot`} /> : (
                  <div className="mock"><i /><b>{w.mark}</b><s /><s /></div>
                )}
              </div>
              <h3>{w.title}</h3>
              <p>{w.tag}</p>
              <p className="links">
                {w.live && <a href={w.live}>Live demo ↗</a>}
                {w.code && <a href={w.code}>Code ↗</a>}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="grid-bg skills">
      <div className="wrap">
        <h2 className="title box" style={{ background: '#ffb3ef' }}>Skills</h2>
        <div className="skill-grid">
          {skills.map((group) => (
            <div key={group.title} className="skill-card" style={{ background: group.bg }}>
              <h3 className="box" style={{ background: group.head }}>{group.title}</h3>
              <ul>
                {group.items.map((item, i) => (
                  <li key={item}>
                    <span className="icon box" style={{ background: chipColors[i % chipColors.length] }}>{item[0]}</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="badge" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <path id="circle" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0" fill="none" />
              <text><textPath href="#circle" textLength="260">BUILD • LEARN • SHIP •</textPath></text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)
  const copy = () =>
    navigator.clipboard?.writeText(profile.email).then(() => setCopied(true)).catch(() => {})

  return (
    <footer id="contact" className="contact">
      <h2>Let's Connect!</h2>
      <p>Feel free to send me a message.</p>
      <p className="mail">{profile.email}</p>
      <div className="row">
        <button className="btn box" onClick={copy}>{copied ? 'Copied!' : 'Copy email'}</button>
        <a className="btn box" href={profile.github}>GitHub</a>
        {profile.linkedin && <a className="btn box" href={profile.linkedin}>LinkedIn</a>}
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Works />
        <Skills />
      </main>
      <Contact />
    </>
  )
}