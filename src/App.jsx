import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Globe2,
  Layers3,
  Palette,
  PanelsTopLeft,
  Rocket,
  TerminalSquare,
} from 'lucide-react';
import SiteHeader from './components/SiteHeader';
import StudioAbout from './components/StudioAbout';
import StudioShowcase from './components/StudioShowcase';
import MideDashboard from './components/MideDashboard';
import TaqibArchive, { TaqibPreview } from './components/TaqibArchive';
import ContactSection from './components/ContactSection';
import Wordmark from './components/Wordmark';
import { site } from './data/site';

const projects = [
  {
    name: 'MideSync',
    category: 'PRODUCT UI · OMNICHANNEL SAAS',
    description:
      'An intelligent customer messaging platform uniting WhatsApp, Instagram, Messenger, and Telegram into one shared inbox with AI-assisted replies, automated workflows, and real-time analytics.',
    scope: 'Product UI/UX · SaaS Platform',
    visual: 'mide',
    link: 'https://midesync.com',
    linkLabel: 'Visit midesync.com',
  },
  {
    name: 'Muke E',
    category: 'WEB EXPERIENCE · DARK MODE',
    description:
      'A high-contrast digital experience that brings bold visual direction and responsive design together.',
    scope: 'Web design · Development',
    visual: 'muke',
    link: 'https://github.com/ApdowJr/Muke-E',
    linkLabel: 'View the repository on GitHub',
  },
  {
    name: 'Apex Trail',
    category: 'SPORTS CAMPAIGN · ART DIRECTION',
    description:
      'An energetic campaign identity made for movement, adventure, and the moments in between.',
    scope: 'Campaign · Art direction',
    visual: 'apex',
    link: null,
    linkLabel: 'Enquire about similar work',
  },
  {
    name: 'Taqib Creative',
    category: 'BRANDING · VISUAL IDENTITY',
    description:
      'A distinctive visual language with the flexibility to show up consistently across every medium.',
    scope: 'Identity · Brand system',
    visual: 'brand',
    link: 'https://taqibcreative.vercel.app/',
    linkLabel: 'Explore Taqib Creative',
  },
];

const services = [
  {
    icon: Globe2,
    number: '01',
    title: 'Custom Web Builds',
    description:
      'Beautiful, fast websites built to turn the right visitors into real opportunities.',
    best: 'Businesses ready to grow',
    items: [
      'Strategy & responsive design',
      'Front-end development',
      'Performance & SEO foundations',
    ],
  },
  {
    icon: Layers3,
    number: '02',
    title: 'Product UI/UX Design',
    description:
      'Intuitive digital experiences that make complex products feel refreshingly simple.',
    best: 'Startups & product teams',
    items: [
      'User flows & wireframes',
      'Interface design & prototypes',
      'Scalable design systems',
    ],
  },
  {
    icon: Palette,
    number: '03',
    title: 'Brand & Visual Identity',
    description:
      'Memorable visual identities that give good ideas a confident presence in the world.',
    best: 'Ambitious new ideas',
    items: [
      'Creative direction & identity',
      'Typography & color systems',
      'Brand assets & guidelines',
    ],
  },
];

const steps = [
  {
    title: 'Scope & strategy',
    timeline: 'Days 1–2',
    icon: Compass,
    description:
      'We align on your business goals, target audience, page architecture, and conversion priorities before a single pixel moves.',
    deliverables: ['Written project brief', 'Sitemap & user flow', 'Fixed timeline & quote'],
  },
  {
    title: 'Design & structure',
    timeline: 'Days 3–6',
    icon: PanelsTopLeft,
    description:
      'Wireframes evolve into a sharp visual direction, responsive layouts, and interactive UI components tailored to your brand.',
    deliverables: ['Interactive Figma prototype', 'Visual identity & UI kit', 'Mobile & desktop layouts'],
  },
  {
    title: 'Build & polish',
    timeline: 'Week 2',
    icon: TerminalSquare,
    description:
      'Approved designs are engineered into clean, fast-loading production code with smooth motion, SEO structure, and accessibility built in.',
    deliverables: ['Responsive production build', 'Technical SEO & OG setup', '95+ performance polish'],
  },
  {
    title: 'Launch & handover',
    timeline: 'Launch Day',
    icon: Rocket,
    description:
      'We run final QA across devices, connect your custom domain, go live smoothly, and hand over everything you need to grow.',
    deliverables: ['Live domain deployment', 'Full source code ownership', 'Post-launch walkthrough'],
  },
];

const pillars = [
  'HIGH-CONVERTING WEB BUILDS',
  'PRODUCT UI/UX SYSTEMS',
  'FEARLESS VISUAL IDENTITY',
  'CLEAN SCALABLE FRONT-END',
  'FAST TURNAROUND & CLEAR SCOPE',
];

function CapabilitiesMarquee() {
  return (
    <div className="ticker">
      <div
        className="ticker-viewport"
        role="region"
        aria-label="Capabilities marquee. Focus to pause the animation."
        tabIndex={0}
      >
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {pillars.map((pillar) => (
                <span key={pillar}>
                  {pillar}
                  <b aria-hidden="true">✦</b>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ type }) {
  if (type === 'mide') return <MideDashboard />;

  if (type === 'muke') {
    return (
      <div className="art art-muke" aria-hidden="true">
        <div className="muke-window">
          <div className="muke-nav">
            <b>
              muke<span>.</span>
            </b>
            <span>WORK &nbsp;&nbsp; ABOUT &nbsp;&nbsp; CONTACT</span>
            <i>↗</i>
          </div>
          <div className="muke-content">
            <small>INDEPENDENT CREATIVE STUDIO &nbsp; ✳</small>
            <div className="muke-title">
              Digital
              <br />
              with <em>depth.</em>
            </div>
            <p>Thoughtful experiences for a world in motion.</p>
            <span className="muke-button">EXPLORE OUR WORK ↗</span>
          </div>
          <div className="muke-circle">✳</div>
        </div>
        <div className="muke-phone">
          <b>
            muke<span>.</span>
          </b>
          <div>
            Ideas
            <br />
            in <em>motion.</em>
          </div>
          <span>↗</span>
        </div>
      </div>
    );
  }

  if (type === 'apex') {
    return (
      <div className="art art-apex" aria-hidden="true">
        <img
          src="/images/poster-apex-800.webp"
          alt=""
          width="800"
          height="1200"
          loading="lazy"
          decoding="async"
        />
        <div className="apex-overlay">
          <small>APEX TRAIL / CAMPAIGN 01</small>
          <div>
            <span>
              MADE FOR
              <br />
              THE <em>CLIMB.</em>
            </span>
            <p>Find your own way out there. ↗</p>
          </div>
        </div>
        <div className="apex-stamp">
          OUTSIDE
          <br />
          IS CALLING ↗
        </div>
      </div>
    );
  }

  return <TaqibPreview />;
}

export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section className="hero wrap" id="top" aria-labelledby="hero-heading">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse" aria-hidden="true" />
              <span>Available for new projects</span>
              <i aria-hidden="true" />
              <span className="availability-scope">Web builds · UI/UX · Identity</span>
            </div>

            <h1 id="hero-heading">
              Websites that look sharp, load fast, and turn visitors into <em>enquiries.</em>
            </h1>

            <p className="hero-description">
              Thoughtful design meets purposeful development. I help ambitious people build a digital
              presence that looks the part and does the work.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#contact">
                Start a project <ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="button secondary" href="#work">
                Explore selected work <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>

            <div className="stats">
              <div>
                <strong>
                  24<span>+</span>
                </strong>
                <small>Projects delivered</small>
              </div>
              <div>
                <strong>
                  3<span>+</span>
                </strong>
                <small>Years designing &amp; building</small>
              </div>
              <div>
                <strong>
                  &lt; 24<span>h</span>
                </strong>
                <small>Typical reply</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-caption">
              <span>INDEPENDENT CREATIVE PARTNER</span>
              <span>AVAILABLE WORLDWIDE</span>
            </div>
            <StudioShowcase />
            <div className="visual-foot">
              <span>DESIGN WITH INTENTION.</span>
              <span>BUILD FOR WHAT&apos;S NEXT. ↗</span>
            </div>
          </div>
        </section>

        <CapabilitiesMarquee />

        <section className="section wrap work-section" id="work" aria-labelledby="work-heading">
          <div className="section-top">
            <div>
              <div className="eyebrow">
                <span aria-hidden="true" /> SELECTED WORK <b> / 01</b>
              </div>
              <h2 id="work-heading">
                Work you can
                <br />
                <em>open and click.</em>
              </h2>
            </div>
            <p>
              A selection of digital experiences and visual identities, made with equal parts intention
              and attention to detail.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => {
              const external = Boolean(project.link);
              const href = project.link ?? '#contact';
              const linkLabel = external
                ? `${project.linkLabel} (opens in a new tab)`
                : project.linkLabel;

              return (
                <article className="project" key={project.name}>
                  <ProjectVisual type={project.visual} />

                  <div className="project-info">
                    <div className="project-meta">
                      <span>{project.category}</span>
                      <span>0{index + 1} / 04</span>
                    </div>

                    <div className="project-title">
                      <h3>{project.name}</h3>
                      <a
                        className="project-arrow"
                        href={href}
                        {...(external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        aria-label={linkLabel}
                      >
                        <ArrowUpRight aria-hidden="true" size={20} />
                      </a>
                    </div>

                    <p>{project.description}</p>

                    <div className="project-bottom">
                      <span>{project.scope}</span>
                      <a
                        href={href}
                        {...(external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        aria-label={linkLabel}
                      >
                        {project.linkLabel} <span aria-hidden="true">↗</span>
                        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <TaqibArchive />
        </section>

        <StudioAbout />

        <section className="services-section" id="services" aria-labelledby="services-heading">
          <div className="wrap section">
            <div className="section-top">
              <div>
                <div className="eyebrow">
                  <span aria-hidden="true" /> WHAT I DO <b> / 02</b>
                </div>
                <h2 id="services-heading">
                  Big ideas deserve
                  <br />
                  <em>better execution.</em>
                </h2>
              </div>
              <p>
                From the first sketch to the final click, I bring the pieces together to make your next
                move a good one.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article className="service-card" key={service.title}>
                    <div className="service-head">
                      <div className="service-icon">
                        <Icon aria-hidden="true" size={21} />
                      </div>
                      <span>{service.number} / 03</span>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="best">
                      BEST FOR <b>{service.best}</b>
                    </div>
                    <ul>
                      {service.items.map((item) => (
                        <li key={item}>
                          <Check aria-hidden="true" size={15} />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a href="#contact">
                      Let&apos;s talk about it <ArrowUpRight aria-hidden="true" size={17} />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section wrap process-section" id="process" aria-labelledby="process-heading">
          <div className="section-top">
            <div>
              <div className="eyebrow">
                <span aria-hidden="true" /> HOW IT WORKS <b> / 03</b>
              </div>
              <h2 id="process-heading">
                Four steps,
                <br />
                <em>no mystery.</em>
              </h2>
            </div>
            <p>
              A simple, collaborative process. No complicated jargon, no disappearing acts — just good
              work, together.
            </p>
          </div>

          <p className="process-timing-note">
            A typical project timeline; scope and timing are agreed together.
          </p>

          <div className="process-grid">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article
                  className={`process-card ${index === 3 ? 'process-launch' : ''}`.trim()}
                  key={step.title}
                >
                  <div className="step-head">
                    <span className="step-badge">STEP 0{index + 1}</span>
                    <span className="step-timeline">{step.timeline}</span>
                  </div>
                  <div className="step-icon">
                    <Icon size={23} aria-hidden="true" />
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <div className="deliverable">
                    <small>YOU LEAVE WITH:</small>
                    <ul>
                      {step.deliverables.map((item) => (
                        <li key={item}>
                          <Check size={13} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="process-action">
            <div>
              <span>READY WHEN YOU ARE</span>
              <p>
                Have a timeline in mind? <strong>Let&apos;s map out your build.</strong>
              </p>
            </div>
            <a href="#contact" className="button primary">
              Start a project <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="wrap footer">
          <Wordmark />
          <span>Independent design &amp; development, made with care.</span>
          <nav aria-label="Footer">
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={`mailto:${site.email}`}>
              Email <span aria-hidden="true">↗</span>
            </a>
            <a href="#top">
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
