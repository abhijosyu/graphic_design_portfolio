import { useEffect, useState } from 'react'
import Carousel from './components/Carousel.jsx'
import Lightbox from './components/Lightbox.jsx'
import ToolIcon from './components/ToolIcon.jsx'
import CountUp from './components/CountUp.jsx'
import { profile, hero, ticker, stats, workIntro, projects, feed, services } from './content.js'

const pad = (i) => String(i + 1).padStart(2, '0')

// Everything listed here fades in and rises a little: on load for what's on
// screen, and on scroll for the rest. Items that appear together are staggered.
const REVEAL = [
  '.hero-copy > *', '.fan', '.ticker',
  '.stats h2', '.stats li',
  '.work .head', '.proj',
  '.feed-copy', '.phone',
  '.svc h2', '.list li',
  'footer .wrap',
].join(',')

function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll(REVEAL)]
    if (!('IntersectionObserver' in window)) return
    els.forEach((el) => el.classList.add('reveal'))
    const io = new IntersectionObserver((entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .forEach((e, i) => {
          e.target.style.animationDelay = `${i * 90}ms`
          e.target.classList.add('in')
          io.unobserve(e.target)
        })
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

export default function App() {
  const [open, setOpen] = useState(null)
  useReveal()
  const [first, ...rest] = profile.name.toUpperCase().split(' ')
  const last = rest.join(' ')
  const tickerItems = [...ticker, ...ticker, ...ticker, ...ticker]
  const altFor = Object.fromEntries(projects.flatMap((p) => p.images))

  return (
    <>
      <nav>
        <div className="wrap">
          <a className="mark" href="#top">{profile.name}</a>
          <a href="#work">Work</a>
          <a className="hide-sm" href="#feed">Feed</a>
          <a className="hide-sm" href="#services">Services</a>
          <a className="navcta" href="#contact">Contact</a>
        </div>
      </nav>

      <header id="top" className="band hero">
        <div className="wrap">
          <div className="hero-copy">
            <p className="kicker">{hero.kicker}</p>
            <h1 aria-label={profile.name}>
              <span className="ghost" aria-hidden="true">{first} <em>{last}</em></span>
              <span className="solid">{first} <em>{last}</em></span>
              <span className="ghost" aria-hidden="true">{first} <em>{last}</em></span>
            </h1>
            <p className="intro">{hero.intro}</p>
            <div className="platforms">
              <span className="platforms-label">Made for</span>
              <ul aria-label="Platforms I design for">
                {hero.platforms.map((name) => <li key={name}>{name}</li>)}
              </ul>
            </div>
            <div className="ctas">
              <a className="cta" href="#work">See the work <span aria-hidden="true">↓</span></a>
              <a className="cta alt" href="#contact">Work with me</a>
            </div>
          </div>

          <div className="fan" aria-hidden="true">
            {hero.images.map((f) => (
              <figure key={f}>
                <i className="tape" />
                <img src={`/img/${f}.webp`} alt="" />
              </figure>
            ))}
            <ToolIcon kind="play" className="s1" size={84} />
            <ToolIcon kind="cut" className="s2" size={52} />
          </div>
        </div>
      </header>

      <div className="ticker" aria-label="Types of design work">
        <div className="track">
          {tickerItems.map((t, i) => (
            <span key={i} aria-hidden={i >= ticker.length}>
              {t}<ToolIcon kind={['play', 'cut', 'playhead', 'clapper'][i % 4]} size={18} />
            </span>
          ))}
        </div>
      </div>

      <section className="band stats" aria-labelledby="stats-title">
        <div className="wrap">
          <h2 id="stats-title">Metrics at a <span className="outline">glance</span></h2>
          <ul>
            {stats.map(([big, label]) => (
              <li key={big + label}>
                <CountUp value={big} />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <main id="work" className="band work">
        <div className="wrap">
          <div className="head">
            <h2>Selected <span className="outline">work</span></h2>
            <p>{workIntro}</p>
          </div>
          {projects.map((p, i) => (
            <article className="proj" key={p.title}>
              <div className="proj-info">
                <div className="num" aria-hidden="true">{pad(i)}</div>
                <div className="client">{p.label}</div>
                <h3>{p.title}</h3>
                <p className="fmt">{p.format}</p>
              </div>
              <Carousel images={p.images} onOpen={(file, alt) => setOpen({ file, alt })} />
            </article>
          ))}
        </div>
      </main>

      <section id="feed" className="band feed">
        <div className="wrap">
          <div className="feed-copy">
            <div className="client">On the feed</div>
            <h2>{feed.title}</h2>
            <p>{feed.text}</p>
          </div>
          <div className="phone">
            <div className="notch" aria-hidden="true" />
            <div className="phone-top" aria-hidden="true">
              <b>Posts</b><span>feed preview</span>
            </div>
            <div className="grid">
              {feed.images.map((f) => (
                <button key={f} onClick={() => setOpen({ file: f, alt: altFor[f] || '' })} aria-label={`View ${altFor[f] || 'design'} full size`}>
                  <img src={`/img/${f}.webp`} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          </div>
          <ToolIcon kind="clapper" className="s3" size={72} />
        </div>
      </section>

      <section id="services" className="band svc">
        <div className="wrap">
          <h2>What I can make <span className="outline">for you</span></h2>
          <ol className="list">
            {services.map(([title, text], i) => (
              <li key={title}>
                <span className="idx">{pad(i)}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer>
        <div className="wrap">
          <span>© {profile.year} {profile.name}</span>
          <a id="contact" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <Lightbox image={open} onClose={() => setOpen(null)} />
    </>
  )
}
