import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  BarChart3,
  Battery,
  Calendar,
  CheckCircle2,
  Code2,
  Globe,
  Home,
  Layers,
  Rocket,
  Settings,
  ShieldCheck,
  Wifi,
  Zap,
} from 'lucide-react';
import Button from '../common/Button';

const TEAM_AVATARS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
];

const HERO_SLIDES = [
  {
    id: 'web-mobile',
    badge: 'Web • Cloud • Mobile',
    headlineStart: 'We Build Digital Platforms',
    headlineAccent: 'That Scale With You.',
    subtitle:
      'We help enterprises and fast-growing startups build reliable web platforms, cloud systems, and mobile apps, from first idea to launch and beyond.',
    ctaLabel: 'Book a Free Consultation',
    phoneTitle: 'inwebzz',
    phoneTopCard: 'Platform for building scalable web & mobile apps with modern UI',
    phoneCircleTitle: 'UI/UX Craft',
    phoneCircleMetric: '42+ Screens',
    phoneBottomLeftTitle: 'Sprint Goals',
    phoneBottomLeftSub: 'Next.js & React',
    phoneBottomRightTitle: 'Live Launch',
    phoneBottomRightSub: 'Team online now',
    phoneThumb: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    leftCardImg: '/hero-3d-studio.jpg',
    leftStatLabel: 'Returning Clients',
    leftStatValue: '+200%',
    leftPills: [
      { icon: Layers, text: 'Responsive UI', tone: 'dark' },
      { icon: Zap, text: 'Fast Delivery', tone: 'lavender' },
    ],
    rightTopCard: {
      title: 'Web & UI/UX Systems',
      desc: 'Responsive interfaces',
      thumb: '/hero-3d-mobile.jpg',
    },
    rightPills: [
      { icon: Code2, text: 'Clean Code', tone: 'purple' },
      { icon: ShieldCheck, text: 'Supportive', tone: 'dark' },
    ],
    rightBottomCard: {
      title: 'Team of Experts',
      subtitle: 'Where Ideas Thrive',
      thumb: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&q=80',
    },
  },
];

export default function Hero({ onBuildTogether }) {
  const [phase, setPhase] = useState('split');
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('center'), 2200);
    const t2 = setTimeout(() => setPhase('expanded'), 3000);
    const t3 = setTimeout(() => setPhase('center'), 6800);
    const t4 = setTimeout(() => {
      setPhase('split');
      setCycle((c) => c + 1);
    }, 7500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [cycle]);

  const currentSlide = HERO_SLIDES[0];
  const isSplit = phase === 'split';
  const isExpanded = phase === 'expanded';

  return (
    <section
      id="home"
      aria-label="Inwebzz Digital Solutions Showcase"
      className={`relative pb-16 sm:pb-24 overflow-hidden bg-gradient-to-b from-white via-[#faf8ff] to-white w-full transition-all duration-700 ${
        !isSplit ? 'pt-24 sm:pt-28 lg:pt-32' : 'pt-24 sm:pt-28 lg:pt-26'
      }`}
    >
      {/* Crumpled Paper Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/hero-crumpled-bg.jpg')] bg-cover bg-center bg-no-repeat opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/75 via-[#faf8ff]/60 to-white/90"
      />

      {/* Subtle Lavender Glows & Architectural Dot Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ddd6fe_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,#000_50%,transparent_100%)] opacity-55" />
      <div className="pointer-events-none absolute -top-24 right-[8%] h-[420px] w-[420px] rounded-full bg-gradient-to-br from-[#8B5CF6]/14 via-[#EDE9FE]/50 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-[5%] h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-[#EDE9FE]/70 via-indigo-100/25 to-transparent blur-3xl" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Centered Headline shown smoothly during Center & Split-Up Phases on Desktop (out of flow so zero extra top space initially) */}
        <div
          className={`hidden lg:flex flex-col items-center text-center lg:absolute lg:top-0 lg:left-0 lg:right-0 lg:z-30 transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            !isSplit
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-4 pointer-events-none'
          }`}
          aria-hidden={isSplit}
        >
          <h2 className="text-3xl xl:text-4xl font-bold font-heading text-[#090e1a] tracking-tight">
            {currentSlide.headlineStart}{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] via-[#7c3aed] to-[#6366F1] bg-clip-text text-transparent">
              {currentSlide.headlineAccent}
            </span>
          </h2>
        </div>

        <div
          className={`relative min-h-[460px] sm:min-h-[500px] flex flex-col lg:flex-row items-center justify-center transition-all duration-700 ${
            !isSplit ? 'lg:pt-28 lg:min-h-[590px]' : 'lg:pt-0'
          }`}
        >
          {/* STAGE 1 LEFT CONTENT — Always visible on mobile; fades smoothly on lg+ during Figma Smart Animate */}
          <div
            className={`w-full lg:w-[48%] lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2 text-center lg:text-left space-y-4 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${isSplit
                ? 'opacity-100 translate-x-0 pointer-events-auto'
                : 'opacity-100 lg:opacity-0 lg:-translate-x-12 lg:pointer-events-none'
              }`}
          >
            <div className="inline-block">
              <span className="text-base sm:text-lg font-bold font-heading text-[#090e1a] tracking-tight">
                {currentSlide.badge}
              </span>
              <span className="block h-[2.5px] w-24 bg-[#8B5CF6] rounded-full mt-1.5 mx-auto lg:mx-0" />
            </div>

            <h1 className="text-3xl sm:text-4xl xl:text-[46px] font-bold font-heading text-[#090e1a] tracking-[-0.03em] leading-[1.14]">
              {currentSlide.headlineStart}{' '}
              <span className="text-[#7c3aed]">
                {currentSlide.headlineAccent}
              </span>
            </h1>

            <p className="text-[15px] sm:text-base text-slate-600 leading-[1.65] max-w-[490px] mx-auto lg:mx-0">
              {currentSlide.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Button
                href="#contact"
                onClick={onBuildTogether}
                variant="primary"
                size="lg"
                className="rounded-full text-sm font-semibold px-6 py-3 shadow-[0_10px_24px_-6px_rgba(139,92,246,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(139,92,246,0.6)] transition-all duration-300"
                iconRight={<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />}
              >
                {currentSlide.ctaLabel}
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

            {/* Benefit Points */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1.5 text-xs font-medium text-slate-600 pt-0.5">
              {['Fast delivery', 'Clean, secure code', 'Support after launch'].map((point) => (
                <span key={point} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  {point}
                </span>
              ))}
            </div>

            {/* Social Proof */}
            <div className="flex items-center justify-center lg:justify-start gap-3 border-t border-slate-100 pt-3.5">
              <div className="flex -space-x-2">
                {TEAM_AVATARS.map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Global client"
                    className="h-7 w-7 rounded-full object-cover ring-2 ring-white grayscale-[25%]"
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-slate-500">
                Trusted by 1,200+ clients worldwide
              </span>
            </div>
          </div>

          {/* STAGE 3 & 4 SYMMETRICAL IMAGE + CONTENT CARDS (6 clean upright cards, z-30) */}
          <div
            className={`hidden md:block pointer-events-none absolute inset-x-0 bottom-0 top-12 lg:top-24 z-30 transition-all duration-700 ${isExpanded ? 'opacity-100' : 'opacity-0'
              }`}
          >
            {/* Left Top — Analytics & Client Growth (Image + Content) */}
            <div
              className={`absolute left-[1%] lg:left-[2%] top-2 w-60 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isExpanded
                  ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
                  : 'translate-x-20 translate-y-4 scale-90 opacity-0'
                }`}
              style={{ transitionDelay: '70ms' }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=400&q=85"
                  alt="Analytics & Growth"
                  className="h-14 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[11px] font-bold text-[#090e1a] truncate">
                      Client Growth
                    </span>
                    <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-bold text-emerald-600">
                      +200%
                    </span>
                  </div>
                  <p className="mt-0.5 text-[10px] text-slate-500 truncate">
                    Real-time SaaS analytics
                  </p>
                  <div className="mt-1.5 flex -space-x-1.5">
                    {TEAM_AVATARS.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt="Client"
                        className="h-5 w-5 rounded-full object-cover ring-1 ring-white"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Left Mid — Web & SaaS Platforms (Image + Content) */}
            <div
              className={`absolute left-[1%] lg:left-[2%] top-[148px] w-60 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isExpanded
                  ? 'translate-x-0 scale-100 opacity-100'
                  : 'translate-x-20 scale-90 opacity-0'
                }`}
              style={{ transitionDelay: '150ms' }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=85"
                  alt="Web & SaaS Platforms"
                  className="h-14 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#090e1a] truncate">
                    Web &amp; SaaS Platforms
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500 truncate">
                    Next.js • React • Node.js
                  </div>
                  <span className="mt-1 inline-block rounded-full bg-violet-50 px-2 py-0.5 text-[9px] font-semibold text-[#7c3aed]">
                    Fast Delivery
                  </span>
                </div>
              </div>
            </div>

            {/* Left Bottom — Product Architecture (Image + Content) */}
            <div
              className={`absolute left-[1%] lg:left-[2%] bottom-4 w-60 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isExpanded
                  ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
                  : 'translate-x-20 -translate-y-4 scale-90 opacity-0'
                }`}
              style={{ transitionDelay: '230ms' }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="/hero-3d-studio.jpg"
                  alt="Product Architecture"
                  className="h-14 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#090e1a] truncate">
                    Scalable Architecture
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500 truncate">
                    100/100 Core Web Vitals
                  </div>
                  <span className="mt-1 inline-block text-[9.5px] font-semibold text-emerald-600">
                    ✓ Clean, secure code
                  </span>
                </div>
              </div>
            </div>

            {/* Right Top — Mobile App Studio (Image + Content) */}
            <div
              className={`absolute right-[1%] lg:right-[2%] top-2 w-60 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isExpanded
                  ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
                  : '-translate-x-20 translate-y-4 scale-90 opacity-0'
                }`}
              style={{ transitionDelay: '110ms' }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="/hero-3d-mobile.jpg"
                  alt="Mobile App Studio"
                  className="h-14 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#090e1a] truncate">
                    iOS &amp; Android Apps
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500 truncate">
                    42+ Custom UI Screens
                  </div>
                  <span className="mt-1 inline-block rounded-full bg-violet-50 px-2 py-0.5 text-[9px] font-semibold text-[#7c3aed]">
                    Native &amp; Smooth
                  </span>
                </div>
              </div>
            </div>

            {/* Right Mid — Cloud & Security (Image + Content) */}
            <div
              className={`absolute right-[1%] lg:right-[2%] top-[148px] w-60 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isExpanded
                  ? 'translate-x-0 scale-100 opacity-100'
                  : '-translate-x-20 scale-90 opacity-0'
                }`}
              style={{ transitionDelay: '190ms' }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=400&q=85"
                  alt="Cloud & Security"
                  className="h-14 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] font-bold text-[#090e1a] truncate">
                      Cloud &amp; Security
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500 truncate">
                    99.98% Uptime • 256-Bit SSL
                  </div>
                  <span className="mt-1 inline-block text-[9.5px] font-semibold text-emerald-600">
                    ✓ Enterprise Ready
                  </span>
                </div>
              </div>
            </div>

            {/* Right Bottom — Dedicated Engineers (Image + Content) */}
            <div
              className={`absolute right-[1%] lg:right-[2%] bottom-4 w-60 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.12)] backdrop-blur-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isExpanded
                  ? 'translate-x-0 translate-y-0 scale-100 opacity-100'
                  : '-translate-x-20 -translate-y-4 scale-90 opacity-0'
                }`}
              style={{ transitionDelay: '270ms' }}
            >
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=400&q=85"
                  alt="Dedicated Engineering Team"
                  className="h-14 w-16 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-[#090e1a] truncate">
                    Dedicated Engineers
                  </div>
                  <div className="mt-0.5 text-[10px] text-slate-500 truncate">
                    1,200+ Global Clients
                  </div>
                  <span className="mt-1 inline-block text-[9.5px] font-semibold text-[#7c3aed]">
                    Support after launch
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* REALISTIC MACBOOK PRO / LAPTOP HARDWARE MOCKUP (Clean gap from iPhone) */}
          <div
            className={`hidden md:flex flex-col items-center absolute z-10 transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${isSplit
                ? 'lg:translate-x-[115px] xl:translate-x-[145px] translate-y-0 scale-[0.76] opacity-100'
                : isExpanded
                  ? '-translate-x-[175px] lg:-translate-x-[200px] translate-y-2 scale-[0.94] opacity-100'
                  : '-translate-x-[145px] lg:-translate-x-[170px] translate-y-2 scale-[0.92] opacity-95'
              }`}
          >
            {/* Laptop Lid & Screen */}
            <div className="w-[360px] lg:w-[395px] rounded-t-2xl border-[7px] border-[#0f172a] bg-[#0f172a] shadow-[0_32px_70px_-15px_rgba(15,23,42,0.36)]">
              {/* Top Camera Notch */}
              <div className="mx-auto mb-1.5 flex h-2.5 w-16 items-center justify-center rounded-b-md bg-[#0f172a]">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
              </div>

              {/* Desktop Screen Content */}
              <div className="relative overflow-hidden rounded-lg bg-gradient-to-br from-white via-[#faf8ff] to-[#f3e8ff]/60 p-4 text-slate-900">
                {/* Browser Top Chrome */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="ml-2 rounded-md bg-slate-100 px-2.5 py-0.5 text-[10px] font-medium text-slate-500">
                      inwebzz.io/{currentSlide.id}
                    </span>
                  </div>
                  <span className="rounded-full bg-[#EDE9FE] px-2.5 py-0.5 text-[10px] font-bold text-[#7c3aed]">
                    {currentSlide.badge}
                  </span>
                </div>

                {/* Desktop Dashboard Grid */}
                <div className="mt-3.5 grid grid-cols-12 gap-3">
                  <div className="col-span-7 space-y-2.5">
                    <div className="rounded-xl bg-white p-3 shadow-xs border border-violet-100">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[#8B5CF6]">
                        Live Workspace
                      </div>
                      <div className="mt-0.5 text-sm font-bold font-heading text-[#090e1a]">
                        {currentSlide.headlineStart} {currentSlide.headlineAccent}
                      </div>
                      <div className="mt-2 flex items-end gap-1.5 h-12">
                        {[45, 65, 52, 80, 68, 92, 100].map((bar, idx) => (
                          <div
                            key={idx}
                            className={`flex-1 rounded-t-sm ${idx >= 5
                                ? 'bg-gradient-to-t from-[#7c3aed] to-[#a78bfa]'
                                : 'bg-violet-200'
                              }`}
                            style={{ height: `${bar}%` }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-xl border border-violet-100 bg-white p-2.5 shadow-2xs">
                        <div className="text-[9px] text-slate-500">{currentSlide.leftStatLabel}</div>
                        <div className="text-sm font-bold font-heading text-[#7c3aed]">
                          {currentSlide.leftStatValue}
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#EDE9FE] p-2.5">
                        <div className="text-[9px] text-[#5b21b6]">{currentSlide.phoneCircleTitle}</div>
                        <div className="text-sm font-bold font-heading text-[#090e1a]">
                          {currentSlide.phoneCircleMetric}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Visual Preview inside Laptop */}
                  <div className="col-span-5 flex flex-col justify-between rounded-xl border border-violet-100 bg-white p-2 shadow-xs">
                    <img
                      src={currentSlide.phoneThumb}
                      alt={currentSlide.badge}
                      className="h-28 w-full rounded-lg object-cover"
                    />
                    <div className="mt-2 px-1">
                      <div className="text-[10px] font-bold text-[#090e1a] truncate">
                        {currentSlide.rightTopCard.title}
                      </div>
                      <div className="text-[9px] text-emerald-600 font-semibold">
                        Synced with Mobile ✓
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Symmetrical Aluminum MacBook Base / Chin */}
            <div className="relative h-3.5 w-[410px] lg:w-[448px] rounded-b-xl bg-gradient-to-b from-slate-300 via-slate-200 to-slate-400 shadow-[0_16px_28px_-8px_rgba(15,23,42,0.35)]">
              <div className="mx-auto h-1.5 w-20 rounded-b-md bg-slate-400/75" />
            </div>
          </div>

          {/* REALISTIC APPLE IPHONE PRO HARDWARE MOCKUP (Clean air gap beside Laptop) */}
          <div
            className={`relative z-20 transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${isSplit
                ? 'mt-6 lg:mt-0 lg:translate-x-[365px] xl:translate-x-[405px] lg:translate-y-2 rotate-0 scale-[0.75]'
                : isExpanded
                  ? 'mt-6 lg:mt-0 translate-x-0 md:translate-x-[170px] lg:translate-x-[185px] rotate-0 scale-[0.95]'
                  : 'mt-6 lg:mt-0 translate-x-0 md:translate-x-[145px] lg:translate-x-[165px] rotate-0 scale-[0.95]'
              }`}
          >
            {/* Mobile-only Image + Content Light-Glass Cards around iPhone */}
            <div
              className={`md:hidden pointer-events-none absolute -left-4 top-10 z-30 flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.14)] backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isExpanded
                  ? 'translate-x-0 scale-100 opacity-100'
                  : 'translate-x-8 scale-90 opacity-0'
              }`}
              style={{ transitionDelay: '80ms' }}
            >
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=300&q=80"
                alt="Analytics"
                className="h-9 w-9 rounded-lg object-cover"
              />
              <div>
                <div className="text-[10.5px] font-bold text-[#090e1a] leading-none">+200% Growth</div>
                <div className="text-[8.5px] font-medium text-[#7c3aed] mt-0.5">SaaS &amp; Web</div>
              </div>
            </div>

            <div
              className={`md:hidden pointer-events-none absolute -right-4 top-28 z-30 flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.14)] backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isExpanded
                  ? 'translate-x-0 scale-100 opacity-100'
                  : '-translate-x-8 scale-90 opacity-0'
              }`}
              style={{ transitionDelay: '160ms' }}
            >
              <img
                src="/hero-3d-mobile.jpg"
                alt="Mobile Apps"
                className="h-9 w-9 rounded-lg object-cover"
              />
              <div>
                <div className="text-[10.5px] font-bold text-[#090e1a] leading-none">Mobile Apps</div>
                <div className="text-[8.5px] text-slate-500 mt-0.5">iOS &amp; Android</div>
              </div>
            </div>

            <div
              className={`md:hidden pointer-events-none absolute -right-4 bottom-14 z-30 flex items-center gap-2 rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-[0_14px_30px_-8px_rgba(15,23,42,0.14)] backdrop-blur-md transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isExpanded
                  ? 'translate-x-0 scale-100 opacity-100'
                  : '-translate-x-8 scale-90 opacity-0'
              }`}
              style={{ transitionDelay: '240ms' }}
            >
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=300&q=80"
                alt="Cloud"
                className="h-9 w-9 rounded-lg object-cover"
              />
              <div>
                <div className="text-[10.5px] font-bold text-[#090e1a] leading-none">99.98% SLA</div>
                <div className="text-[8.5px] text-emerald-600 font-semibold mt-0.5">Cloud Ready</div>
              </div>
            </div>

            {/* Apple iPhone Pro Brushed Titanium Outer Frame */}
            <div className="relative w-[248px] sm:w-[264px] rounded-[3.1rem] bg-gradient-to-b from-[#a1a1aa] via-[#52525b] to-[#71717a] p-[3.5px] shadow-[0_38px_85px_-18px_rgba(15,23,42,0.42),0_0_0_1px_rgba(255,255,255,0.6)_inset]">
              {/* Apple Side Hardware Buttons (Action, Vol+, Vol-, Power) */}
              <div className="absolute -left-[3.5px] top-24 h-6 w-[3.5px] rounded-l-sm bg-gradient-to-b from-[#d4d4d8] to-[#71717a]" />
              <div className="absolute -left-[3.5px] top-34 h-11 w-[3.5px] rounded-l-sm bg-gradient-to-b from-[#d4d4d8] to-[#71717a]" />
              <div className="absolute -left-[3.5px] top-48 h-11 w-[3.5px] rounded-l-sm bg-gradient-to-b from-[#d4d4d8] to-[#71717a]" />
              <div className="absolute -right-[3.5px] top-36 h-16 w-[3.5px] rounded-r-sm bg-gradient-to-b from-[#d4d4d8] to-[#71717a]" />

              {/* Ultra-Slim Apple OLED Black Display Bezel */}
              <div className="relative rounded-[3.05rem] bg-[#000000] p-[7px] ring-1 ring-black/80">
                {/* Screen Canvas */}
                <div className="relative flex min-h-[495px] sm:min-h-[525px] flex-col justify-between overflow-hidden rounded-[2.6rem] bg-[#f8f7ff] text-slate-900">
                  {/* Subtle Apple Ceramic Shield Glass Reflection */}
                  <div className="pointer-events-none absolute inset-0 z-30 bg-gradient-to-tr from-transparent via-white/8 to-white/25" />

                  {/* Authentic Apple iOS Status Bar + Dynamic Island */}
                  <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5">
                    <span className="text-[11px] font-semibold tracking-tight text-slate-900">
                      9:41
                    </span>
                    <div className="flex h-[22px] w-[84px] items-center justify-between rounded-full bg-[#000000] px-2.5 shadow-inner">
                      <span className="h-2 w-2 rounded-full bg-[#0f172a]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-radial from-[#2563eb] via-[#1e3a8a] to-[#020617] ring-1 ring-slate-800" />
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-900">
                      <div className="flex items-end gap-[1.5px] h-2.5">
                        <span className="w-[2px] h-1 rounded-xs bg-slate-900" />
                        <span className="w-[2px] h-1.5 rounded-xs bg-slate-900" />
                        <span className="w-[2px] h-2 rounded-xs bg-slate-900" />
                        <span className="w-[2px] h-2.5 rounded-xs bg-slate-900" />
                      </div>
                      <Wifi className="h-3 w-3 stroke-[2.2]" />
                      <Battery className="h-3.5 w-3.5 fill-slate-900" />
                    </div>
                  </div>

                  {/* Modern iOS App Header */}
                  <div className="flex items-center justify-between px-4 pt-2 pb-1.5">
                    <div className="flex items-center gap-2">
                      <img
                        src={TEAM_AVATARS[0]}
                        alt="Lead"
                        className="h-7 w-7 rounded-full object-cover ring-2 ring-[#8B5CF6]/30"
                      />
                      <div>
                        <div className="text-[9px] font-medium text-slate-400 leading-none">
                          Inwebzz Studio
                        </div>
                        <div className="text-[11px] font-bold font-heading text-[#090e1a] mt-0.5">
                          {currentSlide.phoneTitle}
                        </div>
                      </div>
                    </div>
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-xs border border-slate-100">
                      <Settings className="h-3.5 w-3.5 text-slate-700" />
                    </div>
                  </div>

                  {/* Modern iOS App Body */}
                  <div className="px-3.5 pb-2 space-y-2.5">
                    {/* Light Lavender Hero Card with Sparkline */}
                    <div className="relative overflow-hidden rounded-2xl border border-violet-200/80 bg-gradient-to-br from-[#f5f3ff] via-[#EDE9FE] to-white p-3.5 text-[#090e1a] shadow-[0_12px_24px_-10px_rgba(139,92,246,0.22)]">
                      <div className="flex items-center justify-between">
                        <span className="text-[9.5px] font-semibold uppercase tracking-wider text-[#6d28d9]">
                          {currentSlide.phoneCircleTitle}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[9px] font-bold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          LIVE
                        </span>
                      </div>

                      <div className="mt-1 flex items-baseline justify-between">
                        <div className="text-xl font-bold font-heading tracking-tight text-[#090e1a]">
                          {currentSlide.phoneCircleMetric}
                        </div>
                        <span className="text-[10px] font-bold text-[#7c3aed]">
                          {currentSlide.leftStatValue}
                        </span>
                      </div>

                      {/* Crisp Mini Sparkline */}
                      <svg viewBox="0 0 200 34" className="mt-1.5 w-full h-7 overflow-visible" aria-hidden="true">
                        <defs>
                          <linearGradient id="phoneSpark" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.35" />
                            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,28 C30,26 50,18 80,20 C110,22 140,8 200,4 L200,34 L0,34 Z"
                          fill="url(#phoneSpark)"
                        />
                        <path
                          d="M0,28 C30,26 50,18 80,20 C110,22 140,8 200,4"
                          fill="none"
                          stroke="#7c3aed"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    {/* Clean 2-Column Bento Cards */}
                    <div className="grid grid-cols-2 gap-2">
                      <div className="rounded-2xl bg-white p-2.5 shadow-xs border border-slate-100">
                        <div className="flex items-center justify-between mb-1.5">
                          <div className="flex -space-x-1.5">
                            {TEAM_AVATARS.slice(0, 2).map((src, i) => (
                              <img
                                key={i}
                                src={src}
                                alt="Team member"
                                className="h-5 w-5 rounded-full object-cover ring-1 ring-white"
                              />
                            ))}
                          </div>
                          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-violet-50 text-[#8B5CF6]">
                            <Layers className="h-3 w-3" />
                          </span>
                        </div>
                        <div className="text-[10.5px] font-bold text-slate-900 truncate">
                          {currentSlide.phoneBottomLeftTitle}
                        </div>
                        <div className="text-[9px] text-slate-500 truncate">
                          {currentSlide.phoneBottomLeftSub}
                        </div>
                      </div>

                      <div className="relative overflow-hidden rounded-2xl bg-[#1e1b4b] p-2.5 text-white shadow-xs">
                        <img
                          src={currentSlide.phoneThumb}
                          alt={currentSlide.phoneBottomRightTitle}
                          className="absolute inset-0 h-full w-full object-cover opacity-70"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#090e1a]/95 via-[#1e1b4b]/65 to-[#4c1d95]/25" />
                        <div className="relative z-10 flex flex-col justify-end h-full">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300 mb-1" />
                          <div className="text-[10.5px] font-bold leading-tight truncate text-white">
                            {currentSlide.phoneBottomRightTitle}
                          </div>
                          <div className="text-[9px] text-violet-100 truncate">
                            {currentSlide.phoneBottomRightSub}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Modern Sleek Summary Pill */}
                    <div className="flex items-center justify-between gap-2 rounded-2xl bg-white p-2.5 shadow-xs border border-violet-100/80">
                      <p className="text-[10px] font-medium leading-snug text-slate-700 line-clamp-2">
                        {currentSlide.phoneTopCard}
                      </p>
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#8B5CF6] text-white shadow-2xs">
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </div>

                  {/* Floating Light iOS Glass Dock + Home Indicator */}
                  <div className="px-3 pb-1.5">
                    <div className="flex items-center justify-between rounded-2xl border border-violet-100 bg-white/95 px-4 py-2 text-slate-400 shadow-[0_8px_20px_-6px_rgba(139,92,246,0.18)] backdrop-blur-md">
                      <Home className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      <Calendar className="h-3.5 w-3.5" />
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] text-white shadow-sm">
                        <Rocket className="h-3 w-3" />
                      </span>
                      <BarChart3 className="h-3.5 w-3.5" />
                      <Globe className="h-3.5 w-3.5" />
                    </div>
                    <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-slate-900/80" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Curved Wave Divider */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 110"
          className="w-full h-16 sm:h-24 text-[#EDE9FE]"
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

