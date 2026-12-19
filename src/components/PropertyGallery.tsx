import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { PropertyImage } from './PropertyImage';

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const safeImages = images.length > 0 ? images : [''];

  const goPrev = () =>
    setActiveIndex((prev) => (prev === 0 ? safeImages.length - 1 : prev - 1));
  const goNext = () =>
    setActiveIndex((prev) => (prev === safeImages.length - 1 ? 0 : prev + 1));

  useEffect(() => {
    setActiveIndex(0);
  }, [title]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowLeft') goPrev();
      if (event.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EAF2FA] border border-[#102B50]/10">
        <PropertyImage
          src={safeImages[activeIndex]}
          alt={`${title} – view ${activeIndex + 1}`}
          eager
          className="w-full h-full object-cover"
        />

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#102B50] flex items-center justify-center border border-[#102B50]/10 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#102B50] flex items-center justify-center border border-[#102B50]/10 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open full-screen photo view"
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#091A30]/80 hover:bg-[#091A30] text-white text-xs font-medium transition-colors"
        >
          <Expand className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="tabular-nums">
            {activeIndex + 1} / {safeImages.length}
          </span>
        </button>
      </div>

      {safeImages.length > 1 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3" role="tablist" aria-label="Property photographs">
          {safeImages.map((img, index) => {
            const isSelected = index === activeIndex;
            return (
              <button
                key={`${img}-${index}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`Show photo ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`aspect-[4/3] overflow-hidden rounded-lg border-2 transition-colors ${
                  isSelected
                    ? 'border-[#C5A15D]'
                    : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <PropertyImage
                  src={img}
                  alt={`${title} thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#091A30]/95 flex flex-col items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} photo gallery`}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full-screen photo view"
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="relative max-w-5xl w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#091A30]">
            <PropertyImage
              src={safeImages[activeIndex]}
              alt={`${title} – enlarged view ${activeIndex + 1}`}
              eager
              className="w-full h-full object-contain"
            />
          </div>

          <div className="mt-5 flex items-center gap-4 text-sm text-[#EAF2FA]">
            {safeImages.length > 1 && (
              <button
                type="button"
                onClick={goPrev}
                className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 transition-colors"
              >
                Previous
              </button>
            )}
            <span className="tabular-nums">
              {activeIndex + 1} of {safeImages.length}
            </span>
            {safeImages.length > 1 && (
              <button
                type="button"
                onClick={goNext}
                className="px-4 py-2 rounded-lg border border-white/20 hover:bg-white/10 transition-colors"
              >
                Next
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
