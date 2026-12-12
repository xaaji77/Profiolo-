import { useRef, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';

const projects = [
  {
    name: 'MideSync',
    domain: 'midesync.com',
    status: 'LIVE',
    role: 'Product UI/UX & Front-End',
    href: 'https://midesync.com',
    link: 'midesync.com',
    external: true,
  },
  {
    name: 'Muke E',
    domain: 'github.com/ApdowJr/Muke-E',
    status: 'REPO',
    role: 'UI Direction & Web Build',
    href: 'https://github.com/ApdowJr/Muke-E',
    link: 'View repository',
    external: true,
  },
  {
    name: 'Taqib Creative',
    domain: 'taqibcreative.vercel.app',
    status: 'LIVE',
    role: 'Founder & Creative Director',
    href: 'https://taqibcreative.vercel.app/',
    link: 'taqibcreative.vercel.app',
    external: true,
  },
];

function MideSpotlight() {
  return (
    <div className="spotlight-art spotlight-mide" aria-hidden="true">
      <div className="spotlight-mide-top">
        <div className="spotlight-mide-mark">↻</div>
        <span>PRODUCT / 01</span>
      </div>
      <div className="spotlight-mide-title">
        MideSync <span>—</span>
        <br />
        Omnichannel SaaS
      </div>
      <div className="spotlight-channels">
        <span>WhatsApp</span>
        <span>Instagram</span>
        <span>Telegram</span>
        <span>AI Inbox</span>
      </div>
      <div className="spotlight-conversations">
        <div>
          <span className="channel-icon">W</span>
          <span>
            WhatsApp <small>Shared inbox</small>
          </span>
          <span className="conversation-tag">Team</span>
        </div>
        <div>
          <span className="channel-icon instagram">I</span>
          <span>
            Instagram <small>Shared inbox</small>
          </span>
          <span className="conversation-tag">AI assisted</span>
        </div>
      </div>
    </div>
  );
}

function MukeSpotlight() {
  return (
    <div className="spotlight-art spotlight-muke" aria-hidden="true">
      <div className="spotlight-art-top">
        <span>MUKE E / WEB EXPERIENCE</span>
        <span>01 — 03</span>
      </div>
      <div className="spotlight-muke-title">
        Digital
        <br />
        experiences
        <br />
        with <em>depth.</em>
      </div>
      <div className="spotlight-viewports">
        <span>Desktop</span>
        <span>Tablet</span>
        <span>Mobile</span>
      </div>
    </div>
  );
}

function TaqibSpotlight() {
  return (
    <div className="spotlight-art spotlight-taqib" aria-hidden="true">
      <div className="spotlight-art-top">
        <span>TAQIB CREATIVE / IDENTITY</span>
        <span>03 — 03</span>
      </div>
      <div className="spotlight-taqib-content">
        <div className="spotlight-monogram">
          tc<span>.</span>
        </div>
        <div className="spotlight-taqib-text">
          <div>
            Brand Identity &amp;
            <br />
            Campaign Direction
          </div>
          <div className="spotlight-swatches">
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className="spotlight-taqib-foot">FORM / FUNCTION / IDENTITY</div>
    </div>
  );
}

export default function StudioShowcase() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  const handleKeys = (event) => {
    let next;
    if (event.key === 'ArrowRight') next = (active + 1) % projects.length;
    else if (event.key === 'ArrowLeft') next = (active + projects.length - 1) % projects.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = projects.length - 1;
    else return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="studio-window">
      <div className="studio-chrome">
        <div className="spotlight-browser">
          <div className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="spotlight-url">
            <span
              className={`spotlight-live-dot ${projects[active].status === 'LIVE' ? '' : 'source'}`}
              aria-hidden="true"
            />
            <span>{projects[active].domain}</span>
            <span
              className={`spotlight-live ${projects[active].status === 'LIVE' ? '' : 'source'}`}
            >
              {projects[active].status}
            </span>
          </div>
        </div>
        <div
          className="studio-tabs"
          role="tablist"
          aria-label="Featured projects"
          onKeyDown={handleKeys}
        >
          {projects.map((project, index) => (
            <button
              key={project.name}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              type="button"
              role="tab"
              id={`studio-tab-${index}`}
              aria-selected={active === index}
              aria-controls={`studio-panel-${index}`}
              tabIndex={active === index ? 0 : -1}
              onClick={() => setActive(index)}
            >
              <span>0{index + 1} · </span>
              {project.name}
            </button>
          ))}
        </div>
      </div>

      <div className="spotlight-workspace">
        {projects.map((project, index) => (
          <div
            className="spotlight-panel"
            role="tabpanel"
            id={`studio-panel-${index}`}
            aria-labelledby={`studio-tab-${index}`}
            hidden={active !== index}
            key={project.name}
          >
            {index === 0 ? <MideSpotlight /> : index === 1 ? <MukeSpotlight /> : <TaqibSpotlight />}
            <div className="spotlight-spec">
              <div>
                <span>ROLE</span>
                <p>{project.role}</p>
              </div>
              <a
                href={project.href}
                {...(project.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                {project.link}{' '}
                {project.external ? (
                  <ArrowUpRight size={15} aria-hidden="true" />
                ) : (
                  <ArrowDown size={15} aria-hidden="true" />
                )}
                {project.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="studio-status">
        <span>Shipped work · Built to convert</span>
        <div>
          <span aria-live="polite" aria-atomic="true">
            <span className="sr-only">Showing project </span>0{active + 1} / 03
          </span>
          <button type="button" onClick={() => setActive((active + 1) % projects.length)}>
            Next <ArrowRight size={13} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
