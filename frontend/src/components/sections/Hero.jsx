import React from 'react';
import { ArrowRight, CheckCircle2, Code2, Layers, ShieldCheck, Zap } from 'lucide-react';
import Button from '../common/Button';

const TEAM_AVATARS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
];

const METRICS = [
  { label: 'Client Growth', value: '+200%', accent: 'text-emerald-600' },
  { label: 'Uptime SLA', value: '99.9%', accent: 'text-[#7c3aed]' },
  { label: 'Delivery', value: '2x Faster', accent: 'text-[#090e1a]' },
];

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Web & UI/UX Systems',
    subtitle: 'Clean, responsive interfaces built to convert',
  },
  {
    icon: Code2,
    title: 'Scalable Cloud & APIs',
    subtitle: 'Modern React, Node.js & NestJS architecture',
  },
];

export default function Hero({ onBuildTogether }) {
  return (
    <section
      id="home"
      aria-label="Inwebzz Digital Solutions Showcase"
      className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-[#faf8ff] via-white to-white w-full"
    >
      {/* Subtle Ambient Lavender Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-[6%] h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#8B5CF6]/12 via-[#EDE9FE]/55 to-transparent blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[4%] h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-[#EDE9FE]/60 via-indigo-100/20 to-transparent blur-3xl"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Clear, Static Hero Copy & CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <div className="inline-block">
              <span className="text-sm sm:text-base font-bold font-heading text-[#090e1a] tracking-tight">
                Web • Cloud • Mobile
              </span>
              <span className="block h-[2.5px] w-20 bg-[#8B5CF6] rounded-full mt-1.5 mx-auto lg:mx-0" />
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold font-heading text-[#090e1a] tracking-[-0.03em] leading-[1.14]">
              We Build Digital Platforms{' '}
              <span className="text-[#7c3aed]">That Scale With You.</span>
            </h1>

            <p className="text-[15px] sm:text-base text-slate-600 leading-[1.7] max-w-[500px] mx-auto lg:mx-0">
              We help startups and growing businesses launch reliable web platforms, cloud systems, and mobile apps — from first idea to long-term support.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-1">
              <Button
                href="#contact"
                onClick={onBuildTogether}
                variant="primary"
                size="lg"
                className="rounded-full text-sm font-semibold px-6 py-3 shadow-[0_10px_24px_-6px_rgba(139,92,246,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(139,92,246,0.6)] transition-all duration-300"
                iconRight={<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
              >
                Book a Free Consultation
              </Button>

              <Button
                href="#projects"
                variant="outline"
                size="lg"
                className="rounded-full text-sm font-semibold px-6 py-3 text-slate-700 hover:text-[#7c3aed] hover:border-violet-300 transition-all duration-300"
              >
                View Our Work
              </Button>
            </div>

            {/* Key Benefits */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
              {['Fast delivery', 'Clean, secure code', 'Post-launch support'].map((point) => (
                <span key={point} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  {point}
                </span>
              ))}
            </div>

            {/* Trust Strip */}
            <div className="flex items-center justify-center lg:justify-start gap-3 border-t border-slate-100 pt-5">
              <div className="flex -space-x-2">
                {TEAM_AVATARS.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Client"
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-white"
                  />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                Trusted by <strong className="font-semibold text-[#090e1a]">1,200+</strong> clients worldwide
              </span>
            </div>
          </div>

          {/* Right Column: Single Neat Focal Product Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[520px]">
              {/* Main App Frame */}
              <div className="rounded-3xl bg-white border border-slate-200/80 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] overflow-hidden">
                {/* Browser Top Bar */}
                <div className="flex items-center justify-between px-5 py-3.5 bg-slate-50/80 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <div className="rounded-full bg-white border border-slate-200/80 px-3.5 py-0.5 text-[11px] font-medium text-slate-500">
                    inwebz.app
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                    Live
                  </div>
                </div>

                {/* Inner Showcase Content */}
                <div className="p-5 sm:p-6 space-y-5">
                  {/* Top Metrics Row */}
                  <div className="grid grid-cols-3 gap-3">
                    {METRICS.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-2xl bg-[#faf9ff] border border-violet-100/80 p-3 text-center"
                      >
                        <div className={`text-base sm:text-lg font-bold font-heading ${item.accent}`}>
                          {item.value}
                        </div>
                        <div className="text-[11px] font-medium text-slate-500 mt-0.5">
                          {item.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Clean Dashboard Visual */}
                  <div className="relative rounded-2xl overflow-hidden border border-slate-100 bg-slate-50 h-44 sm:h-48">
                    <img
                      src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=85"
                      alt="Product Analytics Dashboard"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a]/55 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                      <div>
                        <div className="text-xs font-bold font-heading">Custom Product Engineering</div>
                        <div className="text-[11px] text-white/80">Design, code & launch in one place</div>
                      </div>
                      <span className="rounded-full bg-white/20 backdrop-blur-md px-2.5 py-1 text-[10px] font-semibold">
                        Full-Stack
                      </span>
                    </div>
                  </div>

                  {/* Two Compact Capability Rows */}
                  <div className="space-y-2.5">
                    {HIGHLIGHTS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.title}
                          className="flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-white p-3"
                        >
                          <div className="h-9 w-9 shrink-0 rounded-xl bg-violet-50 text-[#7c3aed] flex items-center justify-center">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-bold font-heading text-[#090e1a]">
                              {item.title}
                            </div>
                            <div className="text-[11px] text-slate-500 truncate">
                              {item.subtitle}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Subtle Floating Badge 1 (Top Right) */}
              <div className="hidden sm:flex items-center gap-2 absolute -top-4 -right-4 rounded-2xl bg-white border border-violet-100 px-3.5 py-2 shadow-[0_14px_30px_-8px_rgba(139,92,246,0.22)]">
                <span className="h-7 w-7 rounded-lg bg-violet-50 text-[#8B5CF6] flex items-center justify-center">
                  <Zap className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-bold font-heading text-[#090e1a] leading-tight">Fast Sprints</div>
                  <div className="text-[10px] text-slate-500">Weekly demos</div>
                </div>
              </div>

              {/* Subtle Floating Badge 2 (Bottom Left) */}
              <div className="hidden sm:flex items-center gap-2 absolute -bottom-4 -left-4 rounded-2xl bg-[#090e1a] text-white px-3.5 py-2 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.3)]">
                <ShieldCheck className="h-4 w-4 text-[#a78bfa]" />
                <span className="text-xs font-semibold">Production-Ready Security</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
