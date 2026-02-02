import type { ReactNode } from 'react';

type EnvelopeProps = {
  isOpen: boolean;
  onOpen: () => void;
  children: ReactNode;
  fromLabel?: string;
};

export default function Envelope({ isOpen, onOpen, children, fromLabel }: EnvelopeProps) {
  return (
    <div className="relative w-[480px] max-w-[92vw] sm:w-[640px]">
      <div className="envelope-perspective relative aspect-[4/3]">
        <div className="absolute inset-0 rounded-[44px] overflow-hidden shadow-[0_30px_80px_-50px_rgba(212,77,125,0.9)]">
          <div className="absolute inset-0 bg-gradient-to-br from-[#ffe0ee] via-[#ffcce2] to-[#ffb8d8]" />
          <div className="absolute inset-0 rounded-[44px] border border-[#f4b3d2]" />
          <div className="absolute inset-0 z-10">
            <div className="envelope-fold-left" />
            <div className="envelope-fold-right" />
            <div className="envelope-fold-bottom" />
          </div>
        </div>

        <div
          className={`absolute left-1/2 top-[18%] z-20 w-[82%] -translate-x-1/2 transition-all duration-700 ease-out ${
            isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
          {children}
        </div>

        <div
          className="envelope-flap absolute inset-x-0 top-0 z-30 h-[60%] overflow-hidden rounded-t-[44px] transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{
            transform: isOpen ? 'rotateX(-160deg)' : 'rotateX(0deg)',
          }}>
          <div className="envelope-flap-face bg-gradient-to-b from-[#ffe2f0] to-[#f7b2d1]" />
          <div className="envelope-flap-back bg-gradient-to-b from-[#f7b2d1] to-[#f4a9cb]" />
        </div>

        <div
          className={`absolute inset-0 z-40 flex flex-col items-center justify-center gap-4 px-6 text-center transition-opacity duration-300 ${
            isOpen ? 'pointer-events-none opacity-0' : 'opacity-100'
          }`}>
          <p className="font-[var(--font-playfair)] text-2xl text-[#c7437c] sm:text-3xl">
            Валентинка для Сашулечки Потеряйко
          </p>
          <button
            type="button"
            onClick={onOpen}
            className="rounded-full bg-[#e85d9a] px-6 py-2 text-sm font-semibold uppercase tracking-widest text-white shadow-[0_12px_30px_-18px_rgba(201,65,113,0.9)] transition hover:translate-y-[-1px] hover:bg-[#d94c8f]"
            aria-label="Открыть валентинку">
            Открыть
          </button>
        </div>

        {fromLabel ?
          <div className="pointer-events-none absolute inset-x-6 bottom-4 z-30 text-center">
            <p className="text-[10px] uppercase tracking-[0.35em] text-[#c86a96] sm:text-xs">
              {fromLabel}
            </p>
          </div>
        : null}
      </div>
    </div>
  );
}
