import { ArrowUpRight, X, Wallet, ScanLine, ShoppingBag, Plus } from 'lucide-react';
import { useRef } from 'react';
import { MeenMartCard } from './MeenMart';

const purse = {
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
};
function Screen() {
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

function MyPurse() {
  const data = purse;
  const dialog = useRef(null);
  const Icon = data.icon;
  return (
    <article className={data.id}>
      <button
        className="cover"
        onClick={() => dialog.current.showModal()}
        aria-label={`View ${data.name} project details`}
      >
        <span className="app-icon">
          <Icon size={29} />
        </span>
        <span className="project-name">{data.name}</span>

        <span className="category">{data.category}</span>
        <span className="details-link">
          View project <ArrowUpRight size={17} />
        </span>
        <Screen />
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

          <span className="app-icon">
            <Icon size={29} />
          </span>
          <h3 id={data.id}>{data.name}</h3>

          <small>{data.services}</small>
          <p>{data.summary}</p>
          <ul>
            {data.highlights.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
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
        <MeenMartCard />
        <MyPurse />
      </div>
    </section>
  );
}
