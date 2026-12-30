import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { handleImageError } from '../../utils/imageFallback';

export default function ImageGallery({ images = [], title = 'Product', categoryLabel = 'Item' }) {
  const safeImages = images.length > 0 ? images : [''];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const clampedIndex = Math.min(activeIndex, safeImages.length - 1);
  const hasMultiple = safeImages.length > 1;

  const prev = (e) => {
    e?.stopPropagation();
    setActiveIndex((i) => (i === 0 ? safeImages.length - 1 : i - 1));
  };

  const next = (e) => {
    e?.stopPropagation();
    setActiveIndex((i) => (i === safeImages.length - 1 ? 0 : i + 1));
  };

  return (
    <div className="space-y-3">
      {/* Main Image */}
      <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-subtle shadow-card">
        <img
          src={safeImages[clampedIndex]}
          alt={`${title} — image ${clampedIndex + 1}`}
          onError={(e) => handleImageError(e, title, categoryLabel)}
          onClick={() => setLightboxOpen(true)}
          className="h-full w-full cursor-zoom-in object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Enlarge image"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur-sm transition hover:bg-white focus-ring"
        >
          <Expand className="h-4 w-4" />
        </button>

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur-sm transition hover:bg-white focus-ring"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-md backdrop-blur-sm transition hover:bg-white focus-ring"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {clampedIndex + 1} / {safeImages.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {hasMultiple && (
        <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-hide">
          {safeImages.map((src, idx) => (
            <button
              key={`${src.slice(0, 24)}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`relative h-20 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition-all focus-ring ${
                idx === clampedIndex
                  ? 'border-brand-700 ring-2 ring-brand-100'
                  : 'border-border opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={src}
                alt={`${title} thumbnail ${idx + 1}`}
                onError={(e) => handleImageError(e, title, categoryLabel)}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 animate-fade-in"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen preview"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <X className="h-6 w-6" />
          </button>
          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
          <img
            src={safeImages[clampedIndex]}
            alt={title}
            onClick={(e) => e.stopPropagation()}
            onError={(e) => handleImageError(e, title, categoryLabel)}
            className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}
    </div>
  );
}
