import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Mail,
  Menu,
  MessageCircle,
  X,
  Copy,
  Check,
} from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import Projects from './components/Projects';
import Stack from './components/Stack';

const links = [
  ['top', 'Home'],
  ['projects', 'Projects'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('top');
  useEffect(() => {
    const update = () => {
      const atEnd = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 4;
      const current = links.filter(
        ([id]) => document.getElementById(id).getBoundingClientRect().top < innerHeight * 0.32,
      );
      const aboutVisible = document.getElementById('about').getBoundingClientRect().top >= 76;
      const endLink = location.hash === '#about' && aboutVisible ? 'about' : 'contact';
      setActive(atEnd ? endLink : current.at(-1)?.[0] || 'top');
    };
    const close = (event) => {
      if (event.key === 'Escape' || !event.target.closest('header')) setOpen(false);
    };
    update();
    window.addEventListener('hashchange', update);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('pointerdown', close);
    window.addEventListener('keydown', close);
    return () => {
      window.removeEventListener('hashchange', update);
      window.removeEventListener('scroll', update);
      window.removeEventListener('pointerdown', close);
      window.removeEventListener('keydown', close);
    };
  }, []);
  return (
    <header>
      <div className="wrap bar">
        <a className="brand" href="#top" aria-label="Balaji R home" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" width="54" height="38" alt="" />
        </a>
        <nav id="navigation" className={open ? 'open' : ''}>
          {links.map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              aria-current={id === active ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <a className="button resume" href={PROFILE.resumeUrl} download onClick={() => setOpen(false)}>
          Resume <Download size={16} />
        </a>
        <button
          className="menu"
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="intro">
        <div className="status">
          <i />
          Available for work
        </div>
        <h1>
          Balaji R<span>.</span>
        </h1>
        <p className="role">Mobile &amp; Web Developer</p>
        <p className="summary">
          Based in Chennai, I build apps and websites with Flutter, Next.js and Supabase.
        </p>
        <div className="actions">
          <a className="button primary" href="#projects">
            View projects <ArrowDown size={18} />
          </a>
          <a className="button" href="#contact">
            Get in touch <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
      <Stack />
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about">
      <img src={PROFILE.photoUrl} loading="lazy" alt="Balaji R" width="220" height="220" />
      <div>
        <h2>
          About me<span>.</span>
        </h2>
        <p>
          I’m Balaji, a computer science graduate from Ponneri, near Chennai. After working with clients
          at Shriram Finance, I founded MeenMart and built the apps that connect customers, stores and
          delivery partners.
        </p>
        <dl id="skills">
          <div>
            <dt>Mobile</dt>
            <dd>Flutter, Dart, Riverpod</dd>
          </div>
          <div>
            <dt>Web</dt>
            <dd>Next.js, React, Tailwind CSS</dd>
          </div>
          <div>
            <dt>Backend</dt>
            <dd>Supabase, PostgreSQL, Firebase</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:' + PROFILE.email;
    }
  }
  return (
    <section id="contact" className="section contact">
      <h2>
        Get in touch<span>.</span>
      </h2>
      <p>I’m open to mobile and web development roles.</p>
      <div className="email">
        <a href={'mailto:' + PROFILE.email}>
          <Mail size={22} />
          {PROFILE.email}
        </a>
        <button onClick={copy} aria-label="Copy email address">
          {copied ? <Check size={19} /> : <Copy size={19} />}
        </button>
        <small role="status">{copied ? 'Copied' : ''}</small>
      </div>
      <div className="social">
        <a href={PROFILE.github} target="_blank" rel="noreferrer">
          <Github size={18} /> GitHub
        </a>
        <a href={PROFILE.whatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> WhatsApp
        </a>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <div className="wrap">
          <Hero />
          <Projects />
          <About />
          <Contact />
        </div>
      </main>
      <footer className="wrap">
        <span>© {new Date().getFullYear()} Balaji R</span>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
