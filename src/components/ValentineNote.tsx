export default function ValentineNote() {
  return (
    <div className="rounded-3xl border border-[#f4b8d6] bg-white/95 px-6 py-5 text-center shadow-[0_18px_60px_-35px_rgba(216,85,137,0.7)] backdrop-blur">
      <p className="font-[var(--font-playfair)] text-2xl text-[#d94c8f]">
        С Днём Святого Валентина!
      </p>
      <p className="mt-2 text-sm uppercase tracking-[0.3em] text-[#e07aaa]">От всего сердца</p>
      <p className="mt-4 text-base leading-relaxed text-[#7a3c5c]">гифка</p>
      <div className="mt-4 flex items-center justify-center gap-2 text-lg text-[#e85d9a]">
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
      </div>
    </div>
  );
}
