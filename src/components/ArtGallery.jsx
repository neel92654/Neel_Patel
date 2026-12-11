import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { ARTWORK_COLLECTION } from '../data/artwork';

export default function ArtGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const activeItem = activeIndex !== null ? ARTWORK_COLLECTION[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % ARTWORK_COLLECTION.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ARTWORK_COLLECTION.length) % ARTWORK_COLLECTION.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex]);

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + ARTWORK_COLLECTION.length) % ARTWORK_COLLECTION.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % ARTWORK_COLLECTION.length
    );
  };

  return (
    <section id="art" className="section">
      <div className="container">
        <Reveal>
          <SectionHeader
            number="03"
            title="Sketches"
            subtitle="sketches and visual Click any plate to inspect it in detail."
          />
        </Reveal>

        {ARTWORK_COLLECTION.length === 0 ? (
          <div className="art-empty-state">
            <p>
              Artwork gallery is ready. Add web-ready images to <code>public/art/</code> and
              register them in <code>src/data/artwork.js</code>.
            </p>
          </div>
        ) : (
          <div className="art-masonry" role="list">
            {ARTWORK_COLLECTION.map((piece, idx) => (
              <Reveal key={piece.id} delay={idx * 65}>
                <figure className="art-card" role="listitem">
                  <button
                    type="button"
                    className="art-image-btn"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Open ${piece.title || piece.plate} in lightbox`}
                  >
                    <img
                      src={piece.src}
                      alt={piece.alt}
                      loading="lazy"
                      className="art-image"
                    />
                    <span className="art-hover-overlay" aria-hidden="true">
                      <Expand size={16} />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <figcaption className="art-caption">
                    <span className="art-plate">{piece.title || piece.plate}</span>
                    {(piece.medium || piece.year) ? (
                      <span className="art-meta">
                        {[piece.medium, piece.year].filter(Boolean).join(' · ')}
                      </span>
                    ) : null}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {activeItem ? (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title || activeItem.plate}
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-toolbar">
              <div className="lightbox-counter">
                <span>{activeItem.title || activeItem.plate}</span>
                <span className="lightbox-index">
                  {activeIndex + 1} / {ARTWORK_COLLECTION.length}
                </span>
              </div>

              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={showPrev}
                  aria-label="Previous artwork"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={showNext}
                  aria-label="Next artwork"
                >
                  <ChevronRight size={18} />
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close lightbox"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="lightbox-image"
              />
            </div>

            {(activeItem.medium || activeItem.year || activeItem.note) ? (
              <div className="lightbox-details">
                {(activeItem.medium || activeItem.year) ? (
                  <p className="lightbox-meta">
                    {[activeItem.medium, activeItem.year].filter(Boolean).join(' · ')}
                  </p>
                ) : null}
                {activeItem.note ? <p className="lightbox-note">{activeItem.note}</p> : null}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
