import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

// Original artwork supplied by Taqib Creative, optimised to local WebP copies so
// the portfolio has no third-party image dependency at runtime.
const artwork = [
  {
    title: 'Rollup Banner',
    category: 'Branding',
    type: 'Client Work',
    src: '/images/taqib/rollup-banner.webp',
    previewSrc: '/images/taqib/rollup-banner-600.webp',
    width: 1200,
    height: 801,
    alt: 'Rollup banner design for Senior Stack',
  },
  {
    title: 'Flyer Design',
    category: 'Flyer Design',
    type: 'Client Work',
    src: '/images/taqib/senior-stack-flyer.webp',
    previewSrc: '/images/taqib/senior-stack-flyer-600.webp',
    width: 1200,
    height: 900,
    alt: 'Senior Stack flyer design',
  },
  {
    title: 'Senior Facebook Cover',
    category: 'Social Media Design',
    type: 'Client Work',
    src: '/images/taqib/senior-stack-cover.webp',
    previewSrc: '/images/taqib/senior-stack-cover-600.webp',
    width: 1200,
    height: 900,
    alt: 'Senior Stack Facebook cover design',
  },
  {
    title: 'Sahal Agricultural Systems',
    category: 'Logo Design',
    type: 'Self-Initiated',
    src: '/images/taqib/sahal-logo.webp',
    previewSrc: '/images/taqib/sahal-logo-600.webp',
    width: 1200,
    height: 848,
    alt: 'Sahal Agricultural Systems logo presentation with a palm-tree mark and green palette',
  },
  {
    title: 'KACAL Company',
    category: 'Logo Design',
    type: 'Self-Initiated',
    src: '/images/taqib/kacal-logo.webp',
    previewSrc: '/images/taqib/kacal-logo-600.webp',
    width: 1200,
    height: 834,
    alt: 'KACAL Company logo embossed on a light textured wall',
  },
  {
    title: "KADH'SHE Craft",
    category: 'Logo Design',
    type: 'Self-Initiated',
    src: '/images/taqib/kadhs-craft-logo.webp',
    previewSrc: '/images/taqib/kadhs-craft-logo-600.webp',
    width: 1200,
    height: 848,
    alt: "KADH'SHE Craft logo with a lime and blue monogram on a dark background",
  },
];

const categories = ['All', ...new Set(artwork.map((item) => item.category))];
const archiveUrl = 'https://taqibcreative.vercel.app/';

function ArtworkImage({ item, className = '', sizes = '(min-width: 701px) 30vw, 45vw' }) {
  return (
    <img
      className={className}
      src={item.previewSrc}
      srcSet={`${item.previewSrc} 600w, ${item.src} 1200w`}
      sizes={sizes}
      width={item.width}
      height={item.height}
      alt=""
      loading="lazy"
      decoding="async"
      onError={(event) => {
        event.currentTarget.hidden = true;
      }}
    />
  );
}

export function TaqibPreview() {
  return (
    <div className="art art-taqib" aria-hidden="true">
      <div className="taqib-preview-grid">
        <div className="taqib-preview-mark">
          <small>THE MARK / 01</small>
          <strong>
            tc<span>.</span>
          </strong>
          <span>TAQIB CREATIVE®</span>
        </div>
        {[artwork[1], artwork[3], artwork[4]].map((item) => (
          <div className="taqib-preview-image" key={item.title}>
            <ArtworkImage item={item} sizes="(min-width: 701px) 15vw, 40vw" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function TaqibArchive() {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);
  const returnFocus = useRef(null);
  const filtered = category === 'All' ? artwork : artwork.filter((item) => item.category === category);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selected && dialog && !dialog.open) dialog.showModal();
    if (!selected && dialog?.open) dialog.close();
  }, [selected]);

  const open = (item, event) => {
    returnFocus.current = event.currentTarget;
    setSelected(item);
  };

  const onClose = () => {
    setSelected(null);
    returnFocus.current?.focus();
  };

  return (
    <div className="taqib-archive">
      <div className="archive-heading">
        <div>
          <div className="eyebrow">
            <span aria-hidden="true" /> TAQIB CREATIVE ARCHIVE · GRAPHIC DESIGN
          </div>
          <h3>
            Selected posters, campaigns &amp; <em>visual craft.</em>
          </h3>
        </div>
        <a href={archiveUrl} target="_blank" rel="noopener noreferrer">
          View full archive on Taqib Creative <ArrowUpRight aria-hidden="true" size={16} />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>

      <div className="archive-filters" role="group" aria-label="Filter graphic design work">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            className={category === item ? 'active' : ''}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? 'work' : 'works'} shown
        {category === 'All' ? '' : ` in ${category}`}.
      </p>

      <div className="archive-grid">
        {filtered.map((item) => (
          <button
            className="archive-item"
            type="button"
            key={item.title}
            onClick={(event) => open(item, event)}
          >
            <ArtworkImage item={item} />
            <span className="archive-caption">
              <span>
                <strong>{item.title}</strong>
                <small>
                  {item.category} · {item.type}
                </small>
              </span>
              <ArrowUpRight aria-hidden="true" size={17} />
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="archive-dialog"
        onClose={onClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        aria-label={selected ? `${selected.title} artwork` : 'Artwork'}
      >
        {selected && (
          <div className="lightbox-content">
            <div className="lightbox-bar">
              <div>
                <strong>{selected.title}</strong>
                <span>
                  {selected.category} · {selected.type}
                </span>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close artwork"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </div>
            <img
              src={selected.src}
              width={selected.width}
              height={selected.height}
              alt={selected.alt}
              decoding="async"
              onError={(event) => {
                event.currentTarget.hidden = true;
              }}
            />
            <a href={archiveUrl} target="_blank" rel="noopener noreferrer">
              Explore on Taqib Creative <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        )}
      </dialog>
    </div>
  );
}
