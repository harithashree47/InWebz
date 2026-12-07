import React from 'react';
import { ArrowRight, Eye, ShieldCheck, Target } from 'lucide-react';
import Button from '../common/Button';
import { useInView } from '../../hooks/useInView';

const PILLARS = [
  {
    id: 'vision',
    title: 'Our Vision',
    description:
      'To become a catalyst for digital transformation, shaping a future where technology creates limitless opportunities.',
    Icon: Eye,
  },
  {
    id: 'mission',
    title: 'Our Mission',
    description:
      'To empower businesses through innovative, reliable and scalable digital solutions that deliver lasting value.',
    Icon: Target,
  },
];

export default function About({ onDiscoverStory }) {
  const { ref, inView } = useInView({ threshold: 0.15 });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-white via-[#faf8ff]/60 to-white w-full"
    >
      {/* Subtle Architectural Glow */}
      <div className="pointer-events-none absolute top-1/2 -left-24 h-80 w-80 -translate-y-1/2 rounded-full bg-[#EDE9FE]/70 blur-3xl" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Editorial Studio Photography + Floating Trust Card */}
          <div
            className={`lg:col-span-6 transition-all duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              inView
                ? 'opacity-100 translate-y-0 scale-100'
                : 'opacity-0 translate-y-10 scale-95'
            }`}
          >
            <div className="relative mx-auto max-w-xl pb-6 sm:pb-8">
              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-[0_28px_65px_-18px_rgba(15,23,42,0.16)]">
                <div className="overflow-hidden rounded-[1.25rem]">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85"
                    alt="Inwebzz engineering and design team collaborating"
                    loading="lazy"
                    className={`w-full h-[320px] sm:h-[400px] object-cover object-top block transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.03] ${
                      inView ? 'scale-100 blur-0' : 'scale-110 blur-[2px]'
                    }`}
                  />
                </div>
              </div>

              {/* Floating Frosted Glass Credential Badge */}
              <div
                className={`mt-4 sm:mt-0 sm:absolute sm:-bottom-2 sm:right-6 flex items-center gap-3.5 rounded-2xl border border-violet-200/80 bg-white/95 px-4 py-3.5 shadow-[0_20px_45px_-12px_rgba(139,92,246,0.22)] backdrop-blur-xl transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  inView
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-8 scale-90'
                }`}
                style={{ transitionDelay: '320ms' }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#6366F1] text-white shadow-sm">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold font-heading text-[#090e1a]">
                    98% Client Retention
                  </div>
                  <div className="text-[11px] font-medium text-slate-500">
                    Trusted by 1,200+ Global Teams
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Story + Vision & Mission Pillars */}
          <div className="lg:col-span-6">
            <div className="space-y-6 text-left">
              <div
                className={`inline-block transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: '100ms' }}
              >
                <span className="text-base sm:text-lg font-bold font-heading text-[#090e1a] tracking-tight">
                  Get to Know Inwebzz
                </span>
                <span className="block h-[2.5px] w-24 bg-[#8B5CF6] rounded-full mt-1.5" />
              </div>

              <h2
                className={`text-3xl sm:text-4xl lg:text-[42px] font-bold font-heading text-[#090e1a] tracking-[-0.03em] leading-[1.15] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
                style={{ transitionDelay: '180ms' }}
              >
                We Think Beyond Code.{' '}
                <span className="block mt-1 text-[#7c3aed]">
                  We Engineer What&apos;s Next.
                </span>
              </h2>

              <p
                className={`text-[15px] sm:text-base text-slate-600 leading-[1.75] max-w-xl transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
                style={{ transitionDelay: '260ms' }}
              >
                At Inwebzz, technology is more than a tool — it&apos;s an opportunity to create something meaningful. We are a software solutions company driven by innovation, creativity and technical excellence, turning complex challenges into purposeful digital products.
              </p>

              {/* Refined Side-by-Side Vision & Mission Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {PILLARS.map((pillar, idx) => {
                  const Icon = pillar.Icon;
                  return (
                    <div
                      key={pillar.id}
                      className={`group rounded-2xl border border-slate-200/85 bg-white p-5 shadow-[0_12px_30px_-12px_rgba(15,23,42,0.08)] hover:border-violet-200 hover:shadow-[0_18px_36px_-12px_rgba(139,92,246,0.16)] transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                      }`}
                      style={{ transitionDelay: `${320 + idx * 100}ms` }}
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-50 text-[#7c3aed] group-hover:bg-[#8B5CF6] group-hover:text-white transition-colors duration-300">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3 className="text-base font-bold font-heading text-[#090e1a]">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div
                className={`flex flex-wrap items-center gap-3.5 pt-2 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
                style={{ transitionDelay: '460ms' }}
              >
                <Button
                  href="#projects"
                  variant="primary"
                  size="md"
                  className="rounded-full px-7 py-3 text-sm font-semibold shadow-[0_10px_24px_-6px_rgba(139,92,246,0.45)]"
                  iconRight={<ArrowRight className="h-4 w-4" />}
                >
                  Explore Projects
                </Button>

                <button
                  type="button"
                  onClick={onDiscoverStory}
                  className="rounded-full bg-white hover:bg-violet-50 text-slate-800 hover:text-[#7c3aed] border border-slate-200 hover:border-violet-200 text-sm font-semibold px-7 py-3 transition-all duration-300 cursor-pointer"
                >
                  Discover Our Story
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
