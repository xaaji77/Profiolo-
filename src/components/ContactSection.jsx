import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import ContactForm from './ContactForm';
import { site } from '../data/site';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(
    () => () => {
      window.clearTimeout(timerRef.current);
    },
    []
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-heading">
      <div className="wrap contact-wrap">
        <div className="contact-copy">
          <div className="eyebrow light">
            <span aria-hidden="true" /> HAVE A PROJECT IN MIND? <b> / 04</b>
          </div>
          <h2 id="contact-heading">
            Let&apos;s make
            <br />
            <em>something good.</em>
          </h2>
          <p>
            Have an idea, a question, or a project that needs a little love? I&apos;d love to hear
            about it.
          </p>

          <button
            type="button"
            className="email-copy"
            onClick={copyEmail}
            aria-describedby="copy-status"
          >
            <span aria-hidden="true">✳</span>
            <span className="sr-only">Copy email address: </span>
            {site.email}
            {copied ? <Check aria-hidden="true" size={16} /> : <Copy aria-hidden="true" size={16} />}
          </button>

          <div className="copy-status" id="copy-status" aria-live="polite">
            {copied ? 'Email copied to clipboard.' : 'Or drop me a note directly.'}
          </div>

          <div className="contact-socials">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
              GitHub <span aria-hidden="true">↗</span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn (opens in a new tab)"
            >
              LinkedIn <span aria-hidden="true">↗</span>
            </a>
            <a href={`mailto:${site.email}`}>Email <span aria-hidden="true">↗</span></a>
          </div>

          <div className="contact-decoration" aria-hidden="true">
            ✳
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
