import { FaLinkedinIn as Linkedin } from 'react-icons/fa6';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Download } from 'lucide-react';
import { site } from '../data/site';

export default function StudioAbout() {
  const signatureRef = useRef(null);
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    const node = signatureRef.current;
    if (!node || !('IntersectionObserver' in window)) {
      setSigned(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setSigned(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section wrap" id="about" aria-labelledby="about-heading">
      <div className="about-studio">
        <div className="about-heading">
          <div className="about-eyebrow">
            <span aria-hidden="true">●</span> ABOUT ME
          </div>
          <h2 id="about-heading">
            Who is <em>Apdirahman?</em>
          </h2>
        </div>
        <div className="about-grid">
          <div className="portrait-stage">
            <div className="portrait-frame">
              <img
                src="/images/portrait-800.webp"
                alt="Illustrated portrait of Apdirahman, also known as Apdow Jr"
                width="800"
                height="1200"
                loading="lazy"
                decoding="async"
              />
              <div className="portrait-caption">Apdirahman / <span>Apdow Jr</span></div>
            </div>
            <span className="skill-badge skill-react">React</span>
            <span className="skill-badge skill-photoshop">Photoshop</span>
            <span className="skill-badge skill-ui">UI/UX</span>
            <span className="skill-badge skill-branding">Branding</span>
            <span className="skill-badge skill-github">GitHub</span>
          </div>
          <div className="about-content">
            <div className="about-bio">
              <p>I'm a <strong>full-stack developer</strong> and <strong>visual designer</strong> living at the intersection of logic and art. I engineer clean, scalable web products by day and craft bold visual systems by night — founder of <strong className="amber">Taqib Creative</strong>, where ambitious brands come to look fearless.</p>
              <p>From React and Next.js applications to high-impact brand identities and UI systems, I bring one obsession to every build: make it work effortlessly, and make it impossible to ignore.</p>
            </div>
            <div className="about-stats">
              <div><strong>24+</strong><span>PROJECTS COMPLETED</span></div>
              <div><strong>3+</strong><span>YEARS OF EXPERIENCE</span></div>
              <div><strong>6+</strong><span>GITHUB REPOS</span></div>
            </div>
            <div className="about-actions">
              <a className="about-action about-download" href={site.cv} download><Download aria-hidden="true" size={16}/> Download CV</a>
              <a className="about-action about-linkedin" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" size={16}/> LinkedIn <ArrowUpRight aria-hidden="true" size={14}/><span className="sr-only"> (opens in a new tab)</span></a>
              <span className="craft-tag">CODE · DESIGN · REPEAT</span>
            </div>
            <div className={'signature ' + (signed ? 'signed' : '')} ref={signatureRef} aria-hidden="true">
              <div>Apdow <span>Jr</span></div>
              <svg viewBox="0 0 220 22" aria-hidden="true"><defs><linearGradient id="signatureGradient" x1="0" x2="1" y1="0" y2="0"><stop stopColor="#8B5CF6"/><stop offset="1" stopColor="#F59E0B"/></linearGradient></defs><path d="M 5 17 C 55 5, 134 4, 210 11" fill="none" stroke="url(#signatureGradient)" strokeWidth="3" strokeLinecap="round"/></svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
