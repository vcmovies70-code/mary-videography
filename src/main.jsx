import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const portrait = '/media/mary-portrait.png'
const works = [
  { id: '01', title: 'First light', category: 'Story / Edit', src: '/media/first-light.mp4', note: 'A soft opening cut with room for the feeling to arrive.' },
  { id: '02', title: 'In motion', category: 'Rhythm / Pace', src: '/media/in-motion.mp4', note: 'Movement, music, and a cut that knows exactly when to turn.' },
  { id: '03', title: 'The final frame', category: 'Finish / Grade', src: '/media/final-frame.mp4', note: 'A considered finish where color carries the last word.' },
]
const nav = [{ href: '/', label: 'Home' }, { href: '/about', label: 'About' }, { href: '/works', label: 'Collection' }, { href: '/contact', label: 'Contact' }]

function useRouter() {
  const [path, setPath] = useState(window.location.pathname)
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  useEffect(() => {
    const titles = { '/': 'Mary — The Video Editor', '/about': 'About Mary — The Video Editor', '/works': 'Collection — Mary The Video Editor', '/contact': 'Contact Mary — The Video Editor' }
    document.title = titles[path] || 'Mary — The Video Editor'
  }, [path])
  const navigate = (href) => {
    window.history.pushState({}, '', href)
    setPath(href)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  return { path, navigate }
}

function Link({ href, children, navigate, className = '', ...props }) {
  return <a href={href} className={className} onClick={(e) => { if (href.startsWith('/')) { e.preventDefault(); navigate(href) } }} {...props}>{children}</a>
}

function Clock() {
  const [started] = useState(Date.now())
  const [now, setNow] = useState(Date.now())
  useEffect(() => { const timer = setInterval(() => setNow(Date.now()), 42); return () => clearInterval(timer) }, [])
  const elapsed = Math.max(0, now - started)
  const pad = (n) => String(n).padStart(2, '0')
  return <span className="timecode"><i></i> REC {pad(Math.floor(elapsed / 3600000))}:{pad(Math.floor(elapsed / 60000) % 60)}:{pad(Math.floor(elapsed / 1000) % 60)}:{pad(Math.floor(elapsed % 1000 / (1000 / 24)))}</span>
}

function Header({ path, navigate }) {
  const [open, setOpen] = useState(false)
  const go = (href) => { setOpen(false); navigate(href) }
  return <header className="site-header"><Link href="/" navigate={go} className="wordmark"><span>MARY</span><small>THE VIDEO EDITOR</small></Link><button className={`menu-button ${open ? 'open' : ''}`} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><span><i></i><i></i><i></i></span><b>{open ? 'Close' : 'Menu'}</b></button><nav className={open ? 'open' : ''}>{nav.map((item) => <Link key={item.href} href={item.href} navigate={go} className={path === item.href ? 'active' : ''}>{item.label}<em>↗</em></Link>)}</nav></header>
}

function Footer({ navigate }) {
  return <footer className="site-footer"><div className="footer-cta"><p className="kicker">Ready when you are</p><h2>Let’s make<br /><em>something move.</em></h2><Link href="/contact" navigate={navigate} className="round-arrow">↗</Link></div><div className="footer-bottom"><span>© 2026 Mary / The Video Editor</span><span>Editing · Rhythm · Story</span><a href="mailto:hello@maryvideoeditor.com">hello@maryvideoeditor.com</a></div></footer>
}

function Kicker({ children, number }) { return <p className="kicker"><b>{number}</b>{children}</p> }

function VideoCard({ item, featured = false }) {
  const [muted, setMuted] = useState(true)
  return <article className={`video-card ${featured ? 'featured' : ''}`}><div className="video-shell"><video src={item.src} autoPlay loop playsInline muted={muted} preload="metadata" /><div className="video-wash"></div><span className="video-number">{item.id}</span><button className="sound-toggle" onClick={() => setMuted(!muted)} aria-label={muted ? `Play sound for ${item.title}` : `Mute ${item.title}`}>{muted ? 'Sound off' : 'Sound on'} <i>{muted ? '◌' : '◉'}</i></button><span className="video-scan"></span></div><div className="video-meta"><div><span>{item.category}</span><h3>{item.title}</h3></div><p>{item.note}</p></div></article>
}

function Home({ navigate }) {
  return <main className="home-page"><section className="home-hero"><div className="hero-copy"><Kicker number="01">A VIDEO EDITOR WITH A FEELING FOR PACE</Kicker><h1>Mary<br /><em>makes</em><br />things move.</h1><p className="hero-intro">Stories shaped with patience, rhythm, and a very good eye for the moment that changes everything.</p><Link href="/works" navigate={navigate} className="line-link">See the collection <span>↗</span></Link></div><div className="hero-reel"><video src={works[1].src} autoPlay loop muted playsInline preload="metadata" /><div className="reel-overlay"><span>LIVE CUT / 02</span><Clock /></div><div className="reel-orbit"></div></div><div className="hero-footer"><span>Based anywhere / available everywhere</span><span>Scroll to explore ↓</span></div></section><section className="home-statement page-width"><div><Kicker number="02">THE EDITORIAL POINT OF VIEW</Kicker></div><div><h2>Raw footage is only<br /><em>the beginning.</em></h2><p>Mary works in the space between what was captured and what it can become — finding the rhythm, protecting the feeling, and keeping the story clear.</p><Link href="/about" navigate={navigate} className="line-link">Meet Mary <span>↗</span></Link></div></section><section className="home-collection page-width"><div className="section-head"><Kicker number="03">SELECTED WORK / 2024—26</Kicker><Link href="/works" navigate={navigate} className="line-link">Full collection <span>↗</span></Link></div><div className="home-video-grid"><VideoCard item={works[0]} /><VideoCard item={works[2]} /></div></section><section className="home-contact page-width"><div><Kicker number="04">LET’S WORK TOGETHER</Kicker><h2>Have a story<br /><em>in the rough?</em></h2><Link href="/contact" navigate={navigate} className="bright-button">Start a conversation <span>↗</span></Link></div><div className="contact-orbit"><span>MARY / THE VIDEO EDITOR</span><strong>Available<br /><em>for the next cut.</em></strong></div></section></main>
}

function About({ navigate }) {
  return <main className="inner-page"><section className="inner-intro page-width"><Kicker number="01">ABOUT MARY</Kicker><h1>The person<br /><em>behind the cut.</em></h1><p>Mary is a video editor who believes the best work happens when the edit feels effortless — even though every frame has been considered.</p></section><section className="about-feature page-width"><div className="portrait-frame"><img src={portrait} alt="Mary smiling in a patterned shirt" /><span className="portrait-ring"></span><span className="portrait-caption">MARY / IN THE ROOM</span></div><div className="about-story"><Kicker number="02">THE WORK, IN HER WORDS</Kicker><h2>Make the story<br /><em>feel like itself.</em></h2><p>I like edits with a pulse. The kind where the viewer does not notice the cut — only that they are suddenly more inside the moment.</p><p>From a rough assembly to the last color pass, I bring structure to the material without sanding away what makes it human.</p><Link href="/contact" navigate={navigate} className="bright-button">Work with Mary <span>↗</span></Link></div></section><section className="about-principles page-width"><Kicker number="03">THE PRACTICE</Kicker><div className="principle-row"><strong>01 / Feel the rhythm</strong><p>Every story has a pace. Find it before you force it.</p></div><div className="principle-row"><strong>02 / Keep the truth</strong><p>Polish the frame, never polish away the feeling.</p></div><div className="principle-row"><strong>03 / Finish with intention</strong><p>Color, sound, and motion are the final sentence.</p></div></section></main>
}

function Works() {
  return <main className="inner-page works-page"><section className="inner-intro page-width"><Kicker number="01">THE COLLECTION / VIDEO WORKS</Kicker><h1>Three cuts.<br /><em>Many feelings.</em></h1><p>Silent by default. Sound when you want it. Each piece loops because a good moment deserves another look.</p></section><section className="works-grid page-width">{works.map((item, index) => <VideoCard key={item.id} item={item} featured={index === 1} />)}</section><div className="works-note page-width"><span>01—03</span><p>Turn the sound on when the picture has something to say.</p></div></main>
}

function Contact() {
  const [sent, setSent] = useState(false)
  return <main className="inner-page contact-page"><section className="inner-intro page-width"><Kicker number="01">CONTACT / MAKE A START</Kicker><h1>Let’s make<br /><em>something real.</em></h1><p>Tell me what you are making, what you have, and what you want the viewer to feel.</p></section><section className="contact-layout page-width"><div className="contact-direct"><Kicker number="02">DIRECT LINE</Kicker><a className="big-email" href="mailto:hello@maryvideoeditor.com">hello@maryvideoeditor.com</a><div className="contact-details"><span>EDITING / STORY</span><span>REMOTE / WORLDWIDE</span></div></div><form onSubmit={(e) => { e.preventDefault(); setSent(true) }}><div className="form-row"><label>Your name<input required placeholder="Your name" /></label><label>Your email<input required type="email" placeholder="you@email.com" /></label></div><label>What are we making?<textarea required rows="5" placeholder="A short film, a campaign, a feeling..."></textarea></label><button className="bright-button" type="submit">{sent ? 'Message noted — thank you' : 'Send an inquiry'} <span>↗</span></button>{sent && <p className="form-note">Your inquiry is ready to send. Please use the email address above to complete the message.</p>}</form></section></main>
}

function App() {
  const { path, navigate } = useRouter()
  const Page = path === '/' ? Home : path === '/about' ? About : path === '/works' ? Works : path === '/contact' ? Contact : Home
  return <><Header path={path} navigate={navigate} /><Page navigate={navigate} /><Footer navigate={navigate} /></>
}

createRoot(document.getElementById('root')).render(<App />)
