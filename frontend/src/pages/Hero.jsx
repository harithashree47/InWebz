import React, { useState } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import Button from '../components/common/Button';
import FadeIn from '../components/common/FadeIn';

const BG_BUBBLES = [
  { id: 'bg-1', pos: 'top-24 left-[8%]', size: 'w-3 h-3', bubble: 'bg-[#7c3aed]/70', star: 'text-[#7c3aed] fill-[#7c3aed] h-4 w-4' },
  { id: 'bg-2', pos: 'bottom-32 left-[22%]', size: 'w-4 h-4', bubble: 'bg-[#ddd6fe]', star: 'text-[#8B5CF6] fill-[#c4b5fd] h-5 w-5' },
  { id: 'bg-3', pos: 'top-28 right-[14%]', size: 'w-2.5 h-2.5', bubble: 'bg-[#6366F1]/70', star: 'text-indigo-500 fill-indigo-400 h-4 w-4' },
  { id: 'bg-4', pos: 'bottom-36 right-[10%]', size: 'w-4 h-4', bubble: 'bg-[#fca5a5]/70', star: 'text-amber-400 fill-amber-400 h-5 w-5' },
];

function InteractiveBubble({ item, isStarred, onToggle, className = '' }) {
  return (
    <button
      type="button"
      onClick={() => onToggle(item.id)}
      aria-label={isStarred ? 'Reset star to bubble' : 'Turn bubble into star'}
      className={`pointer-events-auto absolute ${item.pos} flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-125 focus:outline-none ${className}`}
    >
      {isStarred ? (
        <Star className={`${item.star} drop-shadow-[0_4px_12px_rgba(139,92,246,0.45)] animate-[floatSlow_3s_ease-in-out_infinite] transition-all duration-300 scale-110`} />
      ) : (
        <span className={`block rounded-full transition-all duration-300 ${item.size} ${item.bubble}`} />
      )}
    </button>
  );
}

export default function Hero({ onBuildTogether }) {
  const [starredIds, setStarredIds] = useState({});

  const toggleBubble = (id) => {
    setStarredIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="home"
      className="relative pt-32 sm:pt-40 lg:pt-44 pb-28 sm:pb-36 overflow-hidden bg-white w-full"
    >
      {/* Subtle modern dot matrix canvas overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_55%_at_50%_20%,#000_60%,transparent_100%)] opacity-55" />

      {/* Clickable Pastel Circles & Accent Dots Background */}
      <div className="pointer-events-none hidden sm:block absolute inset-0 overflow-hidden z-10">
        {BG_BUBBLES.map((item) => (
          <InteractiveBubble
            key={item.id}
            item={item}
            isStarred={Boolean(starredIds[item.id])}
            onToggle={toggleBubble}
          />
        ))}
      </div>

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="max-w-4xl mx-auto space-y-6 text-center">
          <FadeIn delay={1}>
            <div className="text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase text-[#8B5CF6]">
              Innovation • Engineering • Digital Excellence
            </div>
          </FadeIn>

          <FadeIn delay={2}>
            <h1 className="text-3xl sm:text-5xl lg:text-[58px] font-extrabold font-heading text-[#090e1a] tracking-tight leading-[1.12]">
              Where Vision Meets{' '}
              <span className="text-[#8B5CF6]">Technology.</span>
              <span className="block mt-1.5">
                Where Possibilities Become Reality.
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={3}>
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto">
              We transform ambitious ideas into exceptional digital solutions. Through intelligent engineering, thoughtful design and forward-thinking technology, we help businesses move beyond what&apos;s possible.
            </p>
          </FadeIn>

          <FadeIn delay={4}>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                href="#contact"
                onClick={onBuildTogether}
                variant="primary"
                size="lg"
                className="rounded-xl text-sm sm:text-base font-bold px-7 py-3.5 shadow-[0_12px_28px_-6px_rgba(124,58,237,0.45)] hover:shadow-[0_16px_32px_-6px_rgba(124,58,237,0.6)] transition-all duration-300"
                iconRight={<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
              >
                Let&apos;s Discuss
              </Button>

              <Button
                href="#projects"
                variant="outline"
                size="lg"
                className="rounded-xl text-sm sm:text-base font-bold px-7 py-3.5 text-slate-800 hover:text-[#8B5CF6] hover:border-violet-300 transition-all duration-300"
              >
                Explore Our Work
              </Button>
            </div>
          </FadeIn>
        </div>
      </div>

      {/* Single Light Bottom Wave Divider */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 110"
          className="w-full h-20 sm:h-28 text-[#EDE9FE]"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,84 C360,28 720,96 1080,46 C1260,20 1360,12 1440,8 L1440,110 L0,110 Z"
          />
        </svg>
      </div>
    </section>
  );
}
