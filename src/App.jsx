import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Mail,
  Phone,
  Menu,
  MessageCircle,
  X,
  Copy,
  Check,
  Smartphone,
  Globe,
  Workflow,
  MessagesSquare,
} from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import Projects from './components/Projects';
import MeenMart from './components/MeenMart';
import Portrait from './components/Portrait';

const links = [
  ['top', 'Home'],
  ['services', 'Services'],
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
          <img src="/br.svg" width="55" height="34" alt="" />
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
      <Portrait />
      <div className="intro">
        <div className="actions">
          <a className="button primary" href="#contact">
            Get in touch{' '}
            <span>
              <ArrowUpRight size={21} aria-hidden="true" />
            </span>
          </a>
          <a className="text-link" href="#projects">
            View projects <ArrowDown size={17} aria-hidden="true" />
          </a>
        </div>
        <div>
          <p className="role">
            Developer &amp;
            <br />
            Consultant
          </p>
          <div className="status">
            <i />
            Available for work
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  {
    title: 'Mobile app development',
    icon: Smartphone,
    description:
      'I build apps that let customers place orders, pay and track deliveries from their phones.',
  },
  {
    title: 'Web development',
    icon: Globe,
    description:
      'I build business websites, online stores and dashboards for managing orders and inventory.',
  },
  {
    title: 'Workflow automation',
    icon: Workflow,
    description:
      'I automate tasks like generating invoices, sending order updates and recording expenses from receipts.',
  },
  {
    title: 'Business process consulting',
    icon: MessagesSquare,
    description:
      'I work with your team to trace delays, spot duplicate work and recommend what to change first.',
  },
];

function Services() {
  return (
    <section className="section" id="services">
      <h2>
        Digital Services<span>.</span>
      </h2>
      <dl className="services" id="skills">
        {services.map(({ title, icon: Icon, description }) => (
          <div key={title}>
            <dt>
              <Icon aria-hidden="true" size={23} />
              {title}
            </dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section about">
      <div>
        <h2>
          About me<span>.</span>
        </h2>
        <p>
          I’m Balaji, a computer science graduate from Ponneri, near Chennai. After working with clients
          at Shriram Finance, I founded MeenMart. I built the customer app and website, along with tools
          for store operations, delivery, marketing, accounts and partner coordination.
        </p>
      </div>
    </section>
  );
}

const phone = PROFILE.phone.replaceAll(' ', '');
const gmail = new URL('https://mail.google.com/mail/');
gmail.search = new URLSearchParams({ view: 'cm', fs: '1', to: PROFILE.email });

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
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="contact-intro">
        <h2 id="contact-title">
          Get in touch<span>.</span>
        </h2>
        <p>Have a project in mind? Tell me what you’d like to build or what’s slowing your team down.</p>
        <a className="github" href={PROFILE.github} target="_blank" rel="noreferrer">
          <Github size={18} aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="channels">
        <a className="channel call" href={'tel:' + phone}>
          <span className="channel-icon">
            <Phone size={21} aria-hidden="true" />
          </span>
          <span>
            Call me<small>{PROFILE.phone}</small>
          </span>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
        <a className="channel gmail" href={gmail.href} target="_blank" rel="noreferrer">
          <span className="channel-icon">
            <Mail size={22} aria-hidden="true" />
          </span>
          <span>
            Open Gmail<small>{PROFILE.email}</small>
          </span>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
        <a
          className="channel whatsapp"
          href={'https://wa.me/' + phone.slice(1)}
          target="_blank"
          rel="noreferrer"
        >
          <span className="channel-icon">
            <MessageCircle size={22} aria-hidden="true" />
          </span>
          <span>
            WhatsApp<small>Start a chat</small>
          </span>
          <ArrowUpRight size={20} aria-hidden="true" />
        </a>
        <div className="email-tools">
          <a href={'mailto:' + PROFILE.email}>Use another email app</a>
          <button onClick={copy} aria-label="Copy email address">
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span role="status">{copied ? 'Copied' : 'Copy email'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default function App({ ecosystem = false }) {
  if (ecosystem) return <MeenMart />;
  return (
    <>
      <Header />
      <main>
        <div className="wrap">
          <Hero />
          <Services />
          <Projects />
          <About />
          <Contact />
        </div>
      </main>
      <footer className="wrap">
        <span suppressHydrationWarning>© {new Date().getFullYear()} Balaji R</span>
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
