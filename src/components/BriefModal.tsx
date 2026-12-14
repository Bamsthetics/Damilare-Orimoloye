import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, MapPin, X } from 'lucide-react';
import type { InterestTrack, PressBrief } from '../data/content';

interface BriefModalProps {
  brief: PressBrief | null;
  onClose: () => void;
  onSelectTrack: (track: InterestTrack) => void;
}

export function BriefModal({ brief, onClose, onSelectTrack }: BriefModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [brief?.id]);

  useEffect(() => {
    if (!brief) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [brief, onClose]);

  if (!brief) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#0C111B]/15 bg-[#F5F7FA] text-[#0C111B] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#0C111B]/10 bg-[#F5F7FA]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs font-medium text-[#1D4ED8]">
            <span>{brief.category}</span>
            <span aria-hidden="true" className="text-[#0C111B]/30">
              ·
            </span>
            <span className="text-[#0C111B]/65">{brief.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close press brief"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0C111B]/15 text-[#0C111B] transition-colors hover:bg-black hover:text-[#A9C8F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="mb-6 overflow-hidden rounded-lg bg-black">
            {!imgFailed ? (
              <img
                src={brief.image}
                alt={brief.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="aspect-[16/9] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[16/9] w-full items-end bg-gradient-to-br from-black via-[#0B0E14] to-[#1D4ED8]/70 p-6">
                <p className="font-display text-lg font-normal text-[#A9C8F0]">{brief.title}</p>
              </div>
            )}
          </div>

          <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#0C111B]/65">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#2563EB]" />
              {brief.date}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
              {brief.location}
            </span>
          </div>

          <h3
            id="brief-modal-title"
            className="font-display text-2xl font-normal leading-tight tracking-[-0.015em] text-[#0C111B] text-balance sm:text-3xl"
          >
            {brief.title}
          </h3>

          <blockquote className="my-6 rounded-lg border border-[#2563EB]/25 bg-white px-5 py-4 text-base leading-relaxed font-medium text-[#0C111B]">
            “{brief.leadQuote}”
            <footer className="mt-2 text-xs font-normal text-[#0C111B]/60">
              — Mr. Damilare Orimoloye, APC Lagos State Youth Leader
            </footer>
          </blockquote>

          <div className="space-y-4 text-[15px] leading-relaxed text-[#0C111B]/85">
            {brief.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 rounded-lg border border-[#0C111B]/10 bg-white p-5">
            <h4 className="font-display text-sm font-normal tracking-tight text-[#1D4ED8]">
              Key Outcomes &amp; Next Steps
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#0C111B]/85">
              {brief.keyResolutions.map((resolution, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-[#2563EB] tabular-nums">
                    0{idx + 1}.
                  </span>
                  <span>{resolution}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#0C111B]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[#0C111B]/65">
              Aligned track: <span className="font-medium text-[#0C111B]">{brief.linkedTrack}</span>
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg border border-[#0C111B]/20 px-4 py-2.5 text-sm font-medium text-[#0C111B] transition-colors hover:bg-[#0C111B]/5 whitespace-nowrap shrink-0"
              >
                Close Brief
              </button>
              <button
                type="button"
                onClick={() => onSelectTrack(brief.linkedTrack)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
              >
                <span>Join This Track in Your LGA</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
