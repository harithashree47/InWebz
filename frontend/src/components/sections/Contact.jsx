import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import Button from '../common/Button';
import FadeIn from '../common/FadeIn';
import { useInView } from '../../hooks/useInView';

const CONTACT_CHANNELS = [
  {
    label: 'Email Us',
    value: 'inwebzsoftware@gmail.com',
    href: 'mailto:inwebzsoftware@gmail.com',
    Icon: Mail,
  },
  {
    label: 'Call Us',
    value: '+91 63741 89206',
    href: 'tel:+916374189206',
    Icon: Phone,
  },
  {
    label: 'Headquarters',
    value: 'Chennai, India • Global Delivery',
    href: null,
    Icon: MapPin,
  },
];

const PLANE_SEGMENTS = [
  { p0: [14, 166], p1: [72, 170], p2: [128, 152], p3: [152, 124] },
  { p0: [152, 124], p1: [170, 102], p2: [154, 78], p3: [136, 90] },
  { p0: [136, 90], p1: [120, 100], p2: [132, 126], p3: [168, 124] },
  { p0: [168, 124], p1: [204, 122], p2: [244, 96], p3: [298, 56] },
];

const PLANE_PATH_D = `M 14 166 C 72 170, 128 152, 152 124 C 170 102, 154 78, 136 90 C 120 100, 132 126, 168 124 C 204 122, 244 96, 298 56`;

function evalCubicBezier(seg, t) {
  const u = 1 - t;
  const u2 = u * u;
  const t2 = t * t;
  const x = u2 * u * seg.p0[0] + 3 * u2 * t * seg.p1[0] + 3 * u * t2 * seg.p2[0] + t2 * t * seg.p3[0];
  const y = u2 * u * seg.p0[1] + 3 * u2 * t * seg.p1[1] + 3 * u * t2 * seg.p2[1] + t2 * t * seg.p3[1];
  const dx =
    3 * u2 * (seg.p1[0] - seg.p0[0]) +
    6 * u * t * (seg.p2[0] - seg.p1[0]) +
    3 * t2 * (seg.p3[0] - seg.p2[0]);
  const dy =
    3 * u2 * (seg.p1[1] - seg.p0[1]) +
    6 * u * t * (seg.p2[1] - seg.p1[1]) +
    3 * t2 * (seg.p3[1] - seg.p2[1]);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angle };
}

export default function Contact() {
  const { ref: sectionRef, inView } = useInView({ threshold: 0.1 });
  const planeRef = useRef(null);
  const trailRef = useRef(null);

  useEffect(() => {
    if (!inView) return undefined;

    let rafId;
    let startTime = performance.now();
    const totalDuration = 4.6; // seconds per full loop-the-loop flight

    const tick = (now) => {
      const elapsed = (now - startTime) / 1000;
      const cyclePos = (elapsed % (totalDuration + 1.0)) / totalDuration;
      const clamped = Math.min(1, cyclePos);

      // Fade smoothly at start & end of flight
      const opacity = clamped < 0.08 ? clamped / 0.08 : clamped > 0.9 ? (1 - clamped) / 0.1 : 1;

      const scaled = clamped * PLANE_SEGMENTS.length;
      const segIdx = Math.min(PLANE_SEGMENTS.length - 1, Math.floor(scaled));
      const t = clamped >= 1 ? 1 : scaled - segIdx;
      const { x, y, angle } = evalCubicBezier(PLANE_SEGMENTS[segIdx], t);

      if (planeRef.current) {
        planeRef.current.setAttribute(
          'transform',
          `translate(${x}, ${y}) rotate(${angle}) scale(0.72)`
        );
        planeRef.current.setAttribute('opacity', opacity.toFixed(2));
      }

      if (trailRef.current) {
        const len = trailRef.current.getTotalLength();
        trailRef.current.style.strokeDasharray = `${len}`;
        trailRef.current.style.strokeDashoffset = `${len * (1 - clamped)}`;
        trailRef.current.style.opacity = `${(0.55 * opacity).toFixed(2)}`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    lookingToBuild: 'Web Development',
    referralSource: 'Instagram',
    projectDetails: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        lookingToBuild: 'Web Development',
        referralSource: 'Instagram',
        projectDetails: '',
      });
    }, 3500);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 sm:py-28 overflow-hidden bg-[#f8f9fc] w-full border-t border-slate-200/60"
    >
      {/* Top-Right Corner 3D Shaded Paper Rocket Flying Along Loop Trail */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-3 right-2 sm:top-6 sm:right-4 lg:top-8 lg:right-12 w-36 sm:w-64 md:w-72 lg:w-80 opacity-85 sm:opacity-100 z-0"
      >
        <svg viewBox="0 0 380 200" fill="none" className="w-full h-auto overflow-visible">
          <defs>
            <filter id="planeShadow" x="-15%" y="-15%" width="140%" height="140%">
              <feDropShadow dx="-2" dy="8" stdDeviation="6" floodColor="#64748b" floodOpacity="0.22" />
            </filter>
            <linearGradient id="wingTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f8fafc" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
            <linearGradient id="wingSide" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <linearGradient id="foldShade" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#cbd5e1" />
            </linearGradient>
          </defs>

          {/* Subtle Faint Guide Path */}
          <path
            d={PLANE_PATH_D}
            stroke="#cbd5e1"
            strokeOpacity="0.45"
            strokeWidth="1.8"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />

          {/* Progressive Flight Trail Drawn Behind Rocket */}
          <path
            ref={trailRef}
            d={PLANE_PATH_D}
            stroke="#8B5CF6"
            strokeOpacity="0.55"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* 3D Shaded Paper Rocket (nose pointing +X, tail at 0,0) */}
          <g ref={planeRef} transform="translate(14, 166) rotate(5) scale(0.72)" filter="url(#planeShadow)">
            {/* Upper Left Wing */}
            <path
              d="M 68 0 L -16 -22 L 0 -4 Z"
              fill="url(#wingTop)"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            {/* Inner Folded Crease */}
            <path
              d="M 68 0 L 0 -4 L -4 10 L 12 4 Z"
              fill="url(#foldShade)"
              stroke="#94a3b8"
              strokeWidth="1"
              strokeLinejoin="round"
            />
            {/* Main Right Wing */}
            <path
              d="M 68 0 L 12 4 L 22 24 Z"
              fill="url(#wingSide)"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <FadeIn delay={1} className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-block mb-4">
            <span className="text-base sm:text-lg font-bold font-heading text-[#090e1a] tracking-tight">
              Get In Touch
            </span>
            <span className="block h-[2.5px] w-24 bg-[#8B5CF6] rounded-full mt-1.5 mx-auto" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-heading text-[#090e1a] tracking-tight leading-[1.18]">
            Big Ideas Begin With A{' '}
            <span className="block mt-1 text-[#8B5CF6]">
              Simple Conversation.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed mt-4 max-w-2xl mx-auto">
            Whether you&apos;re launching a new product or scaling an existing platform, our team is ready to turn your vision into reality.
          </p>
        </FadeIn>

        {/* Unified Executive Split Card */}
        <FadeIn variant="zoom-in" delay={1}>
          <div className="max-w-6xl mx-auto rounded-3xl bg-white border border-slate-200/75 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            {/* Left Panel: Dark Obsidian Contact Info */}
            <FadeIn
              variant="fade-right"
              delayMs={120}
              className="lg:col-span-5 relative bg-gradient-to-br from-[#0c1222] via-[#090e1a] to-[#131b2e] p-8 sm:p-10 text-white flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle Matrix Grid & Violet Glow */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#8B5CF6_1px,transparent_1px)] [background-size:20px_20px] opacity-15" />
              <div className="pointer-events-none absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-[#8B5CF6]/20 blur-3xl" />

              <div className="relative z-10 space-y-8">
                <div>
                  <h3 className="text-2xl font-bold font-heading text-white">
                    Contact Information
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed mt-2">
                    Share your goals and our technical lead will get back to you within 2 business hours.
                  </p>
                </div>

                <div className="space-y-5">
                  {CONTACT_CHANNELS.map((item, idx) => {
                    const Icon = item.Icon;
                    const content = (
                      <div className="flex items-center gap-4 group">
                        <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 text-[#a78bfa] flex items-center justify-center shrink-0 group-hover:bg-[#8B5CF6] group-hover:text-white group-hover:border-[#8B5CF6] transition-all duration-300">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                            {item.label}
                          </div>
                          <div className="text-sm sm:text-base font-semibold text-white group-hover:text-violet-300 transition-colors">
                            {item.value}
                          </div>
                        </div>
                      </div>
                    );

                    return (
                      <FadeIn key={item.label} variant="fade-up" delayMs={180 + idx * 90}>
                        {item.href ? (
                          <a href={item.href} className="block">
                            {content}
                          </a>
                        ) : (
                          <div>{content}</div>
                        )}
                      </FadeIn>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Availability Strip */}
              <div className="relative z-10 mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for New Projects
                </span>
                <span className="inline-flex items-center gap-1.5 text-slate-400 font-medium">
                  <Clock className="h-3.5 w-3.5 text-[#a78bfa]" />
                  Free Consultation
                </span>
              </div>
            </FadeIn>

            {/* Right Panel: Clean Modern SaaS Form */}
            <FadeIn variant="fade-left" delayMs={180} className="lg:col-span-7 p-8 sm:p-10 bg-white">
              {submitted ? (
                <div className="h-full min-h-[340px] flex flex-col items-center justify-center text-center space-y-4 py-8">
                  <div className="h-16 w-16 rounded-full bg-violet-50 text-[#8B5CF6] flex items-center justify-center">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold font-heading text-[#090e1a]">
                    Conversation Started!
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 max-w-sm">
                    Thank you! Our technical lead will review your message and reach out within 2 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50/60 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-[#8B5CF6] focus:ring-4 focus:ring-[#8B5CF6]/10 transition-all font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="alex@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50/60 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-[#8B5CF6] focus:ring-4 focus:ring-[#8B5CF6]/10 transition-all font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 63741 89206"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50/60 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-[#8B5CF6] focus:ring-4 focus:ring-[#8B5CF6]/10 transition-all font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                        What Are You Looking To Build?
                      </label>
                      <select
                        value={formData.lookingToBuild}
                        onChange={(e) => setFormData({ ...formData, lookingToBuild: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-50/60 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:bg-white focus:border-[#8B5CF6] focus:ring-4 focus:ring-[#8B5CF6]/10 transition-all font-medium"
                      >
                        <option>Web Development</option>
                        <option>Mobile App Development</option>
                        <option>UI/UX Design</option>
                        <option>E-Commerce Development</option>
                        <option>Custom Software Development</option>
                        <option>Web Application Development</option>
                        <option>Digital Solutions</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                      How Did You Hear About Us?
                    </label>
                    <select
                      value={formData.referralSource}
                      onChange={(e) => setFormData({ ...formData, referralSource: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50/60 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:bg-white focus:border-[#8B5CF6] focus:ring-4 focus:ring-[#8B5CF6]/10 transition-all font-medium"
                    >
                      <option>Instagram</option>
                      <option>Facebook</option>
                      <option>LinkedIn</option>
                      <option>WhatsApp</option>
                      <option>Friends / Relatives</option>
                      <option>Google Search</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                      Project Details *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Share your goals, target timeline, features, or technical questions..."
                      value={formData.projectDetails}
                      onChange={(e) => setFormData({ ...formData, projectDetails: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50/60 border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:bg-white focus:border-[#8B5CF6] focus:ring-4 focus:ring-[#8B5CF6]/10 transition-all resize-none font-medium"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      variant="primary"
                      size="lg"
                      className="w-full justify-center rounded-xl text-sm sm:text-base font-bold py-3.5 shadow-[0_10px_25px_-5px_rgba(139,92,246,0.45)] hover:shadow-[0_14px_30px_-5px_rgba(139,92,246,0.6)] transition-all"
                      iconRight={<Send className="h-4 w-4" />}
                    >
                      Start A Conversation
                    </Button>
                  </div>
                </form>
              )}
            </FadeIn>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
