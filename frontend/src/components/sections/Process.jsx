import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, PenTool, Code2, Rocket } from 'lucide-react';
import FadeIn from '../common/FadeIn';
import { useInView } from '../../hooks/useInView';

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discover & Align',
    description: 'Align on goals, scope, and timeline with clarity.',
    Icon: MessageSquare,
    offsetClass: 'lg:mt-0',
  },
  {
    step: '02',
    title: 'Design & Architect',
    description: 'Craft intuitive UI/UX and scalable system architecture.',
    Icon: PenTool,
    offsetClass: 'lg:mt-12',
  },
  {
    step: '03',
    title: 'Build & Iterate',
    description: 'Ship clean code in fast sprints with weekly demos.',
    Icon: Code2,
    offsetClass: 'lg:mt-0',
  },
  {
    step: '04',
    title: 'Launch & Support',
    description: 'Deploy smoothly and scale with ongoing support.',
    Icon: Rocket,
    offsetClass: 'lg:mt-12',
  },
];

// Quadratic Bezier segments in viewBox "0 0 1200 112" touching icon edges
const SEGMENTS = [
  { p0: [172, 34], p1: [295, 82], p2: [418, 78] },
  { p0: [482, 76], p1: [600, 14], p2: [718, 34] },
  { p0: [782, 34], p1: [905, 82], p2: [1028, 78] },
];

const CONNECTOR_PATHS = SEGMENTS.map(
  ({ p0, p1, p2 }) => `M ${p0[0]} ${p0[1]} Q ${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}`
);

function evalQuadBezier(seg, t) {
  const u = 1 - t;
  const x = u * u * seg.p0[0] + 2 * u * t * seg.p1[0] + t * t * seg.p2[0];
  const y = u * u * seg.p0[1] + 2 * u * t * seg.p1[1] + t * t * seg.p2[1];
  const dx = 2 * u * (seg.p1[0] - seg.p0[0]) + 2 * t * (seg.p2[0] - seg.p1[0]);
  const dy = 2 * u * (seg.p1[1] - seg.p0[1]) + 2 * t * (seg.p2[1] - seg.p1[1]);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angle };
}

export default function Process() {
  const { ref, inView } = useInView({ threshold: 0.15 });
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const riderRef = useRef(null);
  const mobileRiderRef = useRef(null);
  const riderScaleRef = useRef(null);
  const currentScaleRef = useRef(1.4);
  const backWheelRef = useRef(null);
  const frontWheelRef = useRef(null);
  const progressRef = useRef(0);

  useEffect(() => {
    if (!inView || isPaused) return undefined;

    let rafId;
    let lastTime = performance.now();
    const speedSegmentsPerSec = 0.28; // ~3.5s per curve, slow and smooth

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      progressRef.current += dt * speedSegmentsPerSec;
      if (progressRef.current >= 3.35) {
        progressRef.current = 0;
      }

      const p = progressRef.current;
      const segIdx = Math.min(2, Math.floor(p));
      const t = p >= 3 ? 1 : p - segIdx;
      const { x, y, angle } = evalQuadBezier(SEGMENTS[segIdx], t);

      if (riderRef.current) {
        riderRef.current.setAttribute('transform', `translate(${x}, ${y}) rotate(${angle})`);
      }
      if (mobileRiderRef.current) {
        const mx = 36 + (Math.min(3, p) / 3) * 328;
        const mScale = 1.05 + (Math.min(3, p) / 3) * 0.35;
        mobileRiderRef.current.setAttribute(
          'transform',
          `translate(${mx}, 28) scale(${mScale})`
        );
      }

      const coinsCollected = p >= 2.96 ? 3 : p >= 1.96 ? 2 : p >= 0.96 ? 1 : 0;
      const targetScale = 1.4 + coinsCollected * 0.26;
      currentScaleRef.current += (targetScale - currentScaleRef.current) * Math.min(1, dt * 6);
      if (riderScaleRef.current) {
        riderScaleRef.current.setAttribute(
          'transform',
          `translate(0, ${-9.5 * currentScaleRef.current}) scale(${currentScaleRef.current})`
        );
      }

      const wheelAngle = (p * 360 * 2.5) % 360;
      if (backWheelRef.current) {
        backWheelRef.current.setAttribute('transform', `rotate(${wheelAngle})`);
      }
      if (frontWheelRef.current) {
        frontWheelRef.current.setAttribute('transform', `rotate(${wheelAngle})`);
      }

      const nextStep = p >= 2.96 ? 3 : p >= 1.96 ? 2 : p >= 0.96 ? 1 : 0;
      setActiveStep((prev) => (prev !== nextStep ? nextStep : prev));

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, isPaused]);

  const jumpToStep = (idx) => {
    setActiveStep(idx);
    const targetProgress = idx === 0 ? 0 : idx === 1 ? 1 : idx === 2 ? 2 : 3;
    progressRef.current = targetProgress;
    const segIdx = Math.min(2, targetProgress);
    const t = targetProgress >= 3 ? 1 : 0;
    const { x, y, angle } = evalQuadBezier(SEGMENTS[segIdx], t);
    if (riderRef.current) {
      riderRef.current.setAttribute('transform', `translate(${x}, ${y}) rotate(${angle})`);
    }
    const nextScale = 1.4 + idx * 0.26;
    currentScaleRef.current = nextScale;
    if (riderScaleRef.current) {
      riderScaleRef.current.setAttribute(
        'transform',
        `translate(0, ${-9.5 * nextScale}) scale(${nextScale})`
      );
    }
  };

  return (
    <section
      id="process"
      ref={ref}
      className="relative py-20 sm:py-28 overflow-hidden bg-[#f8f9fc] w-full border-t border-slate-100"
    >
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        {/* Centered Header */}
        <FadeIn variant="fade-up" className="max-w-2xl mx-auto text-center mb-16 sm:mb-20">
          <div className="inline-block mb-4">
            <span className="text-base sm:text-lg font-bold font-heading text-[#090e1a] tracking-tight">
              Our Process
            </span>
            <span className="block h-[2.5px] w-24 bg-[#8B5CF6] rounded-full mt-1.5 mx-auto" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-heading text-[#090e1a] tracking-tight leading-[1.18]">
            Simple &amp; Seamless{' '}
            <span className="text-[#8B5CF6]">Process</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-500 font-normal leading-relaxed mt-4 max-w-xl mx-auto">
            A clear, collaborative workflow from first conversation to launch — designed to deliver reliable software without friction.
          </p>
        </FadeIn>

        {/* 4 Alternating Steps with Progressive 1 -> 4 Highlight & Curved Dashed Connectors */}
        <div
          className="relative max-w-6xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Desktop Curved Dashed SVG Connectors + Travelling Rider */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 112"
            preserveAspectRatio="none"
            fill="none"
            className="hidden lg:block pointer-events-none absolute top-0 left-0 w-full h-28 z-20 overflow-visible"
          >
            {CONNECTOR_PATHS.map((d, idx) => {
              const isLit = activeStep > idx;
              return (
                <path
                  key={idx}
                  d={d}
                  stroke={isLit ? '#8B5CF6' : '#cbd5e1'}
                  strokeWidth={isLit ? '2.5' : '2'}
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              );
            })}

            {/* Mini Cyclist Riding Along the Curved Path */}
            <g ref={riderRef} transform="translate(172, 34) rotate(14)">
              <g ref={riderScaleRef} transform="translate(0, -13.3) scale(1.4)">
                {/* Soft ground shadow */}
                <ellipse cx="0" cy="11" rx="14" ry="2.2" fill="#8B5CF6" opacity="0.2" />

                {/* Back Wheel */}
                <g transform="translate(-8, 5)">
                  <circle r="4.5" fill="#ffffff" stroke="#8B5CF6" strokeWidth="1.8" />
                  <g ref={backWheelRef}>
                    <line x1="-3.5" y1="0" x2="3.5" y2="0" stroke="#a78bfa" strokeWidth="1" />
                    <line x1="0" y1="-3.5" x2="0" y2="3.5" stroke="#a78bfa" strokeWidth="1" />
                  </g>
                </g>

                {/* Front Wheel */}
                <g transform="translate(9, 5)">
                  <circle r="4.5" fill="#ffffff" stroke="#8B5CF6" strokeWidth="1.8" />
                  <g ref={frontWheelRef}>
                    <line x1="-3.5" y1="0" x2="3.5" y2="0" stroke="#a78bfa" strokeWidth="1" />
                    <line x1="0" y1="-3.5" x2="0" y2="3.5" stroke="#a78bfa" strokeWidth="1" />
                  </g>
                </g>

                {/* Bike Frame & Handlebars */}
                <path
                  d="M -8 5 L -1 -1 L 6 -1 L 9 5 M -1 -1 L 1 5 L -8 5 M 5 -4 L 7.5 -4"
                  stroke="#090e1a"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />

                {/* Rider Torso & Arm */}
                <path
                  d="M -2 -2 L 1 -8 L 6 -4"
                  stroke="#8B5CF6"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />

                {/* Rider Head */}
                <circle cx="2" cy="-12.5" r="3.6" fill="#ffffff" stroke="#8B5CF6" strokeWidth="1.8" />
                <circle cx="3.3" cy="-12.8" r="0.8" fill="#090e1a" />
              </g>
            </g>
          </svg>

          {/* Mobile / Tablet Compact Cyclist Route Track */}
          <div className="lg:hidden mb-8 px-2">
            <svg
              aria-hidden="true"
              viewBox="0 0 400 48"
              fill="none"
              className="w-full max-w-md mx-auto h-12 overflow-visible"
            >
              <line
                x1="36"
                y1="28"
                x2="364"
                y2="28"
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeDasharray="5 5"
                strokeLinecap="round"
              />
              <line
                x1="36"
                y1="28"
                x2={36 + (activeStep / 3) * 328}
                y2="28"
                stroke="#8B5CF6"
                strokeWidth="2.5"
                strokeDasharray="5 5"
                strokeLinecap="round"
                className="transition-all duration-500"
              />
              {[0, 1, 2, 3].map((nodeIdx) => {
                const cx = 36 + (nodeIdx / 3) * 328;
                const lit = activeStep >= nodeIdx;
                return (
                  <circle
                    key={nodeIdx}
                    cx={cx}
                    cy="28"
                    r="5"
                    fill={lit ? '#8B5CF6' : '#ffffff'}
                    stroke={lit ? '#8B5CF6' : '#cbd5e1'}
                    strokeWidth="2"
                    className="transition-colors duration-300"
                  />
                );
              })}
              <g ref={mobileRiderRef} transform="translate(36, 28) scale(1.05)">
                <g transform="translate(0, -10)">
                  <circle cx="-8" cy="5" r="4" fill="#ffffff" stroke="#8B5CF6" strokeWidth="1.8" />
                  <circle cx="9" cy="5" r="4" fill="#ffffff" stroke="#8B5CF6" strokeWidth="1.8" />
                  <path
                    d="M -8 5 L -1 -1 L 6 -1 L 9 5 M -1 -1 L 1 5 L -8 5 M 5 -4 L 7.5 -4"
                    stroke="#090e1a"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <path
                    d="M -2 -2 L 1 -8 L 6 -4"
                    stroke="#8B5CF6"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                  <circle cx="2" cy="-12.5" r="3.4" fill="#ffffff" stroke="#8B5CF6" strokeWidth="1.8" />
                </g>
              </g>
            </svg>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-10 lg:gap-8">
            {PROCESS_STEPS.map((step, idx) => {
              const Icon = step.Icon;
              const isActive = activeStep === idx;
              const isCompleted = activeStep >= idx;
              const isReached = activeStep >= idx;

              return (
                <FadeIn
                  key={step.title}
                  variant="fade-up"
                  delayMs={idx * 120}
                  className={step.offsetClass}
                >
                  <div
                    onMouseEnter={() => jumpToStep(idx)}
                    onClick={() => jumpToStep(idx)}
                    className="flex flex-col items-center text-center cursor-pointer group [perspective:600px] pt-4 lg:pt-0"
                  >
                    {/* Floating Circular Icon (3D flip + primary bg when completed) + Coin Badge */}
                    <div
                      className={`relative h-16 w-16 rounded-full flex items-center justify-center mb-6 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isCompleted
                          ? 'bg-[#8B5CF6] border-2 border-[#8B5CF6] text-white shadow-[0_16px_36px_-8px_rgba(139,92,246,0.42)] [transform:rotateY(360deg)]'
                          : isActive
                          ? 'bg-[#8B5CF6] border-2 border-[#8B5CF6] text-white -translate-y-1 shadow-[0_16px_36px_-8px_rgba(139,92,246,0.42)] [transform:rotateY(360deg)]'
                          : 'bg-white border border-slate-100 text-[#8B5CF6] shadow-[0_14px_34px_-8px_rgba(15,23,42,0.08)] [transform:rotateY(0deg)]'
                      }`}
                    >
                      <Icon className="h-6 w-6 stroke-[1.7]" />
                      {isCompleted ? (
                        <span
                          title="Coin Collected"
                          className="animate-coin-rise absolute -top-5 left-1/2 -translate-x-1/2 h-8 w-8 drop-shadow-[0_6px_12px_rgba(217,119,6,0.45)] flex items-center justify-center"
                        >
                          <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none">
                            <defs>
                              <linearGradient id={`coinEdge-${idx}`} x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#B45309" />
                                <stop offset="100%" stopColor="#78350F" />
                              </linearGradient>
                              <radialGradient id={`coinFace-${idx}`} cx="35%" cy="30%" r="70%">
                                <stop offset="0%" stopColor="#FEF9C3" />
                                <stop offset="35%" stopColor="#FACC15" />
                                <stop offset="78%" stopColor="#EAB308" />
                                <stop offset="100%" stopColor="#CA8A04" />
                              </radialGradient>
                              <linearGradient id={`coinRim-${idx}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#FEF08A" />
                                <stop offset="100%" stopColor="#B45309" />
                              </linearGradient>
                            </defs>
                            {/* 3D Coin Thickness / Bottom Rim */}
                            <circle cx="18" cy="19.5" r="14" fill={`url(#coinEdge-${idx})`} />
                            {/* Main Gold Coin Face */}
                            <circle
                              cx="18"
                              cy="17"
                              r="14"
                              fill={`url(#coinFace-${idx})`}
                              stroke={`url(#coinRim-${idx})`}
                              strokeWidth="1.5"
                            />
                            {/* Milled Inner Ring */}
                            <circle
                              cx="18"
                              cy="17"
                              r="10.8"
                              stroke="#92400E"
                              strokeOpacity="0.4"
                              strokeWidth="1"
                              strokeDasharray="1.6 1.4"
                            />
                            {/* Inner Recessed Medallion */}
                            <circle
                              cx="18"
                              cy="17"
                              r="9"
                              fill="#F59E0B"
                              fillOpacity="0.22"
                              stroke="#FEF08A"
                              strokeOpacity="0.65"
                              strokeWidth="0.8"
                            />
                            {/* Embossed Center Emblem */}
                            <path
                              d="M 18 11.2 V 22.8 M 20.6 13.8 C 20.6 12.5 19.4 12 18 12 C 16.5 12 15.5 12.7 15.5 13.8 C 15.5 15.1 16.8 15.6 18 16 C 19.3 16.4 20.6 16.9 20.6 18.3 C 20.6 19.6 19.5 20.3 18 20.3 C 16.5 20.3 15.4 19.6 15.4 18.4"
                              stroke="#92400E"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                            />
                            <path
                              d="M 18 11.2 V 22.8 M 20.6 13.8 C 20.6 12.5 19.4 12 18 12 C 16.5 12 15.5 12.7 15.5 13.8 C 15.5 15.1 16.8 15.6 18 16 C 19.3 16.4 20.6 16.9 20.6 18.3 C 20.6 19.6 19.5 20.3 18 20.3 C 16.5 20.3 15.4 19.6 15.4 18.4"
                              stroke="#FEF9C3"
                              strokeOpacity="0.6"
                              strokeWidth="0.8"
                              strokeLinecap="round"
                              transform="translate(-0.4, -0.4)"
                            />
                            {/* Specular Glint */}
                            <path
                              d="M 10.5 10.5 Q 13.5 7 18.5 6.8"
                              stroke="#FFFFFF"
                              strokeOpacity="0.75"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      ) : (
                        <span
                          className={`absolute -top-1.5 -right-1.5 h-6 w-6 rounded-full text-[10px] font-bold font-mono flex items-center justify-center border shadow-sm transition-colors duration-300 ${
                            isActive
                              ? 'bg-[#8B5CF6] text-white border-white'
                              : 'bg-violet-50 text-[#7c3aed] border-violet-200'
                          }`}
                        >
                          {step.step}
                        </span>
                      )}
                    </div>

                    {/* Title */}
                    <h3
                      className={`text-lg sm:text-xl font-bold font-heading mb-2.5 transition-colors duration-300 ${
                        isActive ? 'text-[#8B5CF6]' : 'text-[#090e1a] group-hover:text-[#8B5CF6]'
                      }`}
                    >
                      {step.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-[230px] font-normal">
                      {step.description}
                    </p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
