import React, { useEffect, useRef, useState } from 'react';
import { Rocket, Users, Wrench, Award } from 'lucide-react';
import FadeIn from '../common/FadeIn';

const STATS = [
  {
    number: '50+',
    value: 50,
    label: 'Projects Delivered',
    desc: 'High-performance digital products engineered and shipped.',
    Icon: Rocket,
  },
  {
    number: '30+',
    value: 30,
    label: 'Successful Collaborations',
    desc: 'Long-term partnerships across startups and growing enterprises.',
    Icon: Users,
  },
  {
    number: '25+',
    value: 25,
    label: 'Technologies & Tools',
    desc: 'Modern tech stacks mastered for speed, scale and security.',
    Icon: Wrench,
  },
  {
    number: '5+',
    value: 5,
    label: 'Years of Expertise',
    desc: 'Deep industry experience across digital product lifecycles.',
    Icon: Award,
  },
];

export default function Highlights() {
  const sectionRef = useRef(null);
  const rafs = useRef([]);
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState(
    STATS.map((stat) => `0${stat.number.endsWith('+') ? '+' : ''}`)
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setIsVisible(true);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return undefined;
    rafs.current = [];
    STATS.forEach((stat, i) => {
      const startTime = performance.now();
      const duration = 1500;
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * stat.value);
        setCounts((prev) => {
          const next = [...prev];
          next[i] = `${value}${stat.number.endsWith('+') ? '+' : ''}`;
          return next;
        });
        if (progress < 1) {
          rafs.current[i] = requestAnimationFrame(tick);
        }
      };
      rafs.current[i] = requestAnimationFrame(tick);
    });
    return () => {
      rafs.current.forEach((id) => cancelAnimationFrame(id));
    };
  }, [isVisible]);

  return (
    <section
      id="highlights"
      ref={sectionRef}
      className="relative py-16 sm:py-20 overflow-hidden bg-gradient-to-b from-white via-[#faf9ff] to-white w-full"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 mb-10">
        <FadeIn delay={1}>
          <div className="max-w-3xl text-center mx-auto">
            <div className="inline-block mb-3">
              <span className="text-base sm:text-lg font-bold font-heading text-[#090e1a] tracking-tight">
                Our Impact in Numbers
              </span>
              <span className="block h-[2.5px] w-24 bg-[#8B5CF6] rounded-full mt-1.5 mx-auto" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold font-heading text-[#090e1a] tracking-tight leading-[1.18]">
              Measurable Results,{' '}
              <span className="text-[#8B5CF6]">Proven at Scale</span>
            </h2>
          </div>
        </FadeIn>
      </div>

      {/* Staggered AOS-style Impact Cards */}
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {STATS.map((stat, idx) => {
          const Icon = stat.Icon;
          const rawCount = counts[idx];
          const hasPlus = rawCount.endsWith('+');
          const numericPart = hasPlus ? rawCount.slice(0, -1) : rawCount;
          return (
            <FadeIn key={idx} variant="zoom-in" delayMs={idx * 100} className="h-full">
              <div className="h-full rounded-2xl bg-white/95 border border-slate-200/75 p-6 shadow-[0_14px_30px_-14px_rgba(15,23,42,0.12)] hover:-translate-y-1.5 hover:border-violet-200 hover:shadow-[0_20px_38px_-12px_rgba(139,92,246,0.22)] transition-all duration-300 flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-2xl bg-violet-50 text-[#8B5CF6] flex items-center justify-center shrink-0 group-hover:bg-[#8B5CF6] group-hover:text-white transition-all duration-300">
                  <Icon className="h-6 w-6 stroke-[1.8]" />
                </div>

                <div className="text-left">
                  <div className="text-3xl sm:text-4xl font-extrabold font-heading tracking-tight text-[#090e1a] tabular-nums leading-none">
                    {numericPart}
                    {hasPlus && <span className="text-[#8B5CF6]">+</span>}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-1.5 leading-snug">
                    {stat.label}
                  </div>
                </div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
