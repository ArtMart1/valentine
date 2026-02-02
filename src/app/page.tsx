'use client';

import { useState } from 'react';
import Envelope from '@/components/Envelope';
import FullScreenConfetti from '@/components/FullScreenConfetti';
import HeartsBackdrop from '@/components/HeartsBackdrop';
import ValentineQuestion from '@/components/ValentineQuestion';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#ffe5f1] via-[#fff1f7] to-[#ffd1e6] px-6 py-16">
      <HeartsBackdrop />
      <FullScreenConfetti active={accepted} />

      <main className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-10">
        <Envelope isOpen={isOpen} onOpen={() => setIsOpen(true)} fromLabel="От Темочки">
          <ValentineQuestion accepted={accepted} onAccept={() => setAccepted(true)} />
        </Envelope>
      </main>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#ffd1e6] to-transparent" />
    </div>
  );
}
