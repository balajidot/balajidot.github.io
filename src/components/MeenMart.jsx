import {
  ArrowLeft,
  ArrowUpRight,
  Smartphone,
  Store,
  PackageCheck,
  Truck,
  ReceiptText,
  Megaphone,
  LayoutDashboard,
  Users,
  ShoppingBag,
  Globe,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import './MeenMart.css';

const tools = [
  {
    name: 'Store operations',
    icon: Store,
    text: 'Managers update prices and stock, verify weights with photos and check each package before dispatch.',
  },
  {
    name: 'Delivery partner',
    icon: Truck,
    text: 'Riders navigate to customers, distinguish prepaid orders from cash on delivery and confirm each handover.',
  },
  {
    name: 'Accounts & cash flow',
    icon: ReceiptText,
    text: 'Managers reconcile cash collections and store expenses. Each order shows profit after the cost of seafood, cleaning and delivery.',
  },
  {
    name: 'Marketing control',
    icon: Megaphone,
    text: 'Field staff log area visits, merchant meetings and promotions. The marketing dashboard brings those activities together in a report.',
  },
];

const products = [
  {
    title: 'Customer app',
    type: 'Mobile',
    icon: Smartphone,
    text: 'Shoppers can search by voice in Tamil or English, choose a delivery slot, pay from their wallet and track the order. The app has 500+ downloads on Google Play.',
  },
  {
    title: 'Online store',
    type: 'Web',
    icon: Globe,
    text: 'Customers can browse the day’s catch, pay online and track a delivery in their browser without installing the app.',
  },
  {
    title: 'Store & partner app',
    type: 'Mobile',
    icon: PackageCheck,
    text: 'One app gives store managers, delivery partners and marketing staff different dashboards for their work.',
    tools,
  },
  {
    title: 'Admin app',
    type: 'Mobile',
    icon: LayoutDashboard,
    text: 'Admins manage the catalogue, orders, delivery slots and promotions. They can monitor riders on a live map and review sales by area.',
  },
  {
    title: 'Partners Hub',
    type: 'Web',
    icon: Users,
    text: 'Business partners assign tasks, log shifts, compare workloads and discuss open work in a shared workspace.',
  },
];

export function MeenMartLogo() {
  return (
    <img
      className="meenmart-logo"
      src="/meenmart-logo.webp"
      alt="MeenMart — Fresh from Pulicat"
      width="256"
      height="256"
    />
  );
}

export function StoreScreen({ eager = false }) {
  return (
    <div className="phone" aria-hidden="true">
      <img
        className="app-screen"
        src="/meenmart-storefront.webp"
        srcSet="/meenmart-storefront-small.webp 360w, /meenmart-storefront.webp 600w"
        sizes={eager ? '(max-width: 760px) 46vw, min(22vw, 280px)' : 'min(40vw, 211px)'}
        alt=""
        loading={eager ? 'eager' : 'lazy'}
        width="600"
        height="1112"
      />
    </div>
  );
}

export function MeenMartCard() {
  return (
    <article className="meenmart">
      <a href="/meenmart/" className="cover" aria-label="Explore apps in the MeenMart ecosystem">
        <MeenMartLogo />
        <span className="ecosystem-label">MeenMart ecosystem</span>
        <span className="category">3 mobile apps · 2&nbsp;web&nbsp;apps</span>
        <span className="details-link">
          Explore apps <ArrowUpRight size={17} aria-hidden="true" />
        </span>
        <StoreScreen />
      </a>
    </article>
  );
}

export default function MeenMart() {
  return (
    <div className="case-page meenmart">
      <header>
        <div className="wrap bar">
          <a href="/#projects" className="case-link">
            <ArrowLeft size={18} /> All projects
          </a>
          <a href="/" className="brand" aria-label="Balaji R home">
            <img src="/br.svg" width="50" height="31" alt="" />
          </a>
          <a href="/#contact" className="case-link">
            Get in touch <ArrowUpRight size={18} />
          </a>
        </div>
      </header>
      <main className="wrap">
        <section className="case-hero">
          <div>
            <p className="byline">Balaji R · Founder &amp; Developer</p>
            <h1>
              MeenMart <span>ecosystem.</span>
            </h1>
            <p>
              I built three mobile apps and two web apps to run a seafood delivery service in Pulicat,
              Tamil Nadu. My work covered everything from the customer’s first order to the store’s daily
              accounts.
            </p>
            <div className="actions">
              <a className="button" href={PROFILE.playStore} target="_blank" rel="noreferrer">
                Google Play <ArrowUpRight size={17} />
              </a>
              <a className="button" href={PROFILE.website} target="_blank" rel="noreferrer">
                Visit store <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <div className="case-art">
            <MeenMartLogo />
            <StoreScreen eager />
          </div>
        </section>

        <section className="case-products">
          <h2>
            What I built<span>.</span>
          </h2>
          {products.map(({ title, type, icon: Icon, text, tools }) => (
            <article key={title} className="product">
              <h3>
                <Icon aria-hidden="true" size={23} />
                <span>
                  {title}
                  <small>{type} app</small>
                </span>
              </h3>
              <div>
                <p>{text}</p>
                {tools && (
                  <dl className="operations">
                    {tools.map(({ name, icon: Tool, text }) => (
                      <div key={name}>
                        <dt>
                          <Tool size={19} aria-hidden="true" />
                          {name}
                        </dt>
                        <dd>{text}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </article>
          ))}
        </section>
        <section className="case-flow">
          <ShoppingBag aria-hidden="true" size={27} />
          <div>
            <h2>How one order moves</h2>
            <p>
              A customer orders fish online. Store staff weigh it, photograph the scale and verify the
              package. The rider confirms delivery and any cash collected. The store manager can then
              check what the order earned.
            </p>
            <p>
              I also built the services that verify online payments, handle refund requests and send
              notifications.
            </p>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <a href="/#projects">
          <ArrowLeft size={16} /> All projects
        </a>
        <a href="/#contact">
          Get in touch <ArrowUpRight size={16} />
        </a>
      </footer>
    </div>
  );
}
