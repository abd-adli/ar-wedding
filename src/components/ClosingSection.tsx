'use client';

import { motion } from 'framer-motion';

export default function ClosingSection() {
  return (
    <section className="relative w-full py-16 sm:py-24 px-6 sm:px-8 flex flex-col items-center text-center bg-[#0B1528] text-white overflow-hidden">
      {/* Background ambient gold glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] pointer-events-none rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, rgba(245,158,11,0.35) 0%, transparent 70%)' }}
        aria-hidden="true"
      />

      <motion.div
        className="flex flex-col items-center text-center max-w-xl w-full relative z-10 transform-gpu"
        style={{ willChange: 'transform, opacity' }}
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        {/* Top subtle horizontal divider */}
        <div className="flex items-center gap-3 w-40 mb-8">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-500/50" />
          <span className="text-amber-500/70 text-xs">◆</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-500/50" />
        </div>

        {/* Closing line */}
        <p className="text-xs sm:text-sm text-slate-400 font-serif leading-relaxed max-w-lg px-2">
          Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan do&apos;a restu kepada kedua mempelai.
        </p>

        {/* Closing greeting */}
        <p className="text-sm sm:text-base text-slate-200 font-serif leading-relaxed mt-5 px-4">
          Wassalamu&apos;alaikum Warahmatullaahi Wabarakaatuh.
        </p>

        {/* Small gold label */}
        <p className="text-xs uppercase tracking-[0.25em] text-amber-400/85 font-serif mt-8 mb-5">
          Kami yang berbahagia,
        </p>

        {/* Two-family block */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-lg">
          <div className="flex flex-col items-center text-center">
            <p className="text-sm sm:text-base text-slate-200 font-serif font-medium tracking-wide leading-relaxed">
              Kel. Bapak Bambang Sugiarto
            </p>
            <p className="text-sm sm:text-base text-slate-300 font-serif tracking-wide leading-relaxed">
              &amp; Ibu Sri Marminah
            </p>
          </div>
          <div className="flex flex-col items-center text-center">
            <p className="text-sm sm:text-base text-slate-200 font-serif font-medium tracking-wide leading-relaxed">
              Kel. Bapak Much Taryo
            </p>
            <p className="text-sm sm:text-base text-slate-300 font-serif tracking-wide leading-relaxed">
              &amp; Ibu Karmini
            </p>
          </div>
        </div>

        {/* Bottom subtle horizontal divider */}
        <div className="flex items-center gap-3 w-40 mt-10">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-500/40" />
          <span className="text-amber-500/60 text-xs">◆</span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-500/40" />
        </div>
      </motion.div>
    </section>
  );
}
