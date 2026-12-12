import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { FaLinkedinIn as Linkedin } from 'react-icons/fa6';
import Wordmark from './Wordmark';
import { site } from '../data/site';

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    const updateActiveSection = () => {
      const marker = window.scrollY + 140;
      let current = '';

      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = section.id;
      });

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2
      ) {
        current = sections.at(-1)?.id ?? current;
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const closeAndRestoreFocus = () => {
      setOpen(false);
      window.requestAnimationFrame(() => toggleRef.current?.focus());
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeAndRestoreFocus();
    };

    const onPointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setOpen(false);
    };

    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="header" ref={headerRef}>
      <nav className="nav wrap" aria-label="Main navigation">
        <Wordmark onClick={() => setOpen(false)} />

        <div className="nav-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          className="nav-social"
          href={site.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn (opens in a new tab)"
        >
          <Linkedin aria-hidden="true" size={17} />
        </a>

        <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>
          Start a project <ArrowUpRight aria-hidden="true" size={15} />
        </a>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <div
          id="mobile-menu"
          className={`mobile-menu ${open ? 'open' : ''}`.trim()}
          aria-hidden={!open}
          inert={!open ? true : undefined}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              aria-current={activeSection === link.href.slice(1) ? 'location' : undefined}
            >
              {link.label}
              <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          ))}
          <a
            className="mobile-menu-cta"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Start a project
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            <span className="mobile-social-label">
              <Linkedin aria-hidden="true" size={17} /> LinkedIn
            </span>
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>
      </nav>
    </header>
  );
}
