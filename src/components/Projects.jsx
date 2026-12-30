import { ArrowUpRight, X, Wallet, ScanLine, ShoppingBag, Plus } from 'lucide-react';
import { useRef } from 'react';
import { PROFILE } from '../data/portfolioData';

const projects = [
  {
    name: 'MeenMart',
    id: 'meenmart',
    icon: MeenMartLogo,
    category: 'Seafood delivery',
    services: 'Mobile apps · Web development',
    summary: 'I built the mobile apps and web store for a seafood delivery service in Tamil Nadu.',
    highlights: [
      'Customers can shop in Tamil or English, search by voice and track a delivery in real time.',
      'Store and delivery staff use dedicated tools to verify weights, pack orders and record payments.',
      'The customer app has over 500 downloads on Google Play.',
    ],
    links: [
      ['Google Play', PROFILE.playStore],
      ['Website', PROFILE.website],
    ],
  },
  {
    name: 'My Purse',
    id: 'purse',
    icon: Wallet,
    category: 'Personal finance',
    services: 'Mobile app · Workflow automation',
    summary:
      'I built an offline-first expense tracker that turns payment screenshots and bank statements into a searchable transaction history.',
    highlights: [
      'On-device text recognition reads the amount, merchant and reference number from UPI screenshots.',
      'The app flags duplicate expenses when importing PDF statements and saves transactions on the phone.',
      'Users can lock their records with biometrics and sync across devices.',
    ],
    links: [],
  },
];

function MeenMartLogo() {
  return (
    <img
      className="meenmart-logo"
      src="/meenmart-logo.webp"
      alt="MeenMart — Fresh from Pulicat"
      width="256"
      height="256"
      fetchPriority="low"
    />
  );
}

function Screen({ store }) {
  if (store)
    return (
      <div className="phone" aria-hidden="true">
        <img
          className="app-screen"
          src="/meenmart-app.webp"
          alt=""
          loading="lazy"
          width="540"
          height="960"
        />
      </div>
    );
  return (
    <div className="phone" aria-hidden="true">
      <div className="notch" />
      <div className="row">
        My Purse <ScanLine size={15} />
      </div>
      <div className="balance">
        Total balance<b>₹24,580</b>
        <svg viewBox="0 0 154 52">
          <path
            d="M0 44 Q10 40 17 40 T36 30 T55 30 T74 24 T91 20 T111 17 T128 14 T154 4"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>
      <div className="row">
        Transactions <Plus size={14} />
      </div>
      <div className="row">
        <ShoppingBag size={12} /> Shopping
      </div>
    </div>
  );
}

function Project({ data }) {
  const dialog = useRef(null);
  const Icon = data.icon;
  return (
    <article className={data.id}>
      <button
        className="cover"
        onClick={() => dialog.current.showModal()}
        aria-label={`View ${data.name} project details`}
      >
        {data.id === 'meenmart' ? (
          <Icon />
        ) : (
          <>
            <span className="app-icon">
              <Icon size={29} />
            </span>
            <span className="project-name">{data.name}</span>
          </>
        )}
        <span className="category">{data.category}</span>
        <span className="details-link">
          View project <ArrowUpRight size={17} />
        </span>
        <Screen store={data.id === 'meenmart'} />
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={data.id}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="detail">
          <button className="close" onClick={() => dialog.current.close()} aria-label="Close details">
            <X />
          </button>
          {data.id === 'meenmart' ? (
            <h3 id={data.id}>
              <Icon />
            </h3>
          ) : (
            <>
              <span className="app-icon">
                <Icon size={29} />
              </span>
              <h3 id={data.id}>{data.name}</h3>
            </>
          )}
          <small>{data.services}</small>
          <p>{data.summary}</p>
          <ul>
            {data.highlights.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          {data.links.length > 0 && (
            <div className="actions">
              {data.links.map(([label, url]) => (
                <a className="button" key={url} href={url} target="_blank" rel="noreferrer">
                  {label} <ArrowUpRight size={17} />
                </a>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>
        Selected projects<span>.</span>
      </h2>
      <div className="projects">
        {projects.map((data) => (
          <Project key={data.id} data={data} />
        ))}
      </div>
    </section>
  );
}
