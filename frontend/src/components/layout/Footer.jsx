import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Logo from '../common/Logo';
import FadeIn from '../common/FadeIn';
import { useInView } from '../../hooks/useInView';
import { LinkedinIcon, GithubIcon } from '../common/SocialIcons';

// Instagram Icon
function InstagramIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// YouTube Icon
function YoutubeIcon({ className = 'h-5 w-5' }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

export default function Footer() {
  const { ref: wordmarkRef, inView: wordmarkInView } = useInView({
    threshold: 0.15,
    triggerOnce: false,
    rootMargin: '0px',
  });

  return (
    <footer className="relative bg-[#0a0e1a] pt-24 sm:pt-28 pb-0 overflow-hidden text-white w-full">
      {/* Flowing Liquid / Spilled River Wave Top Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-full h-16 sm:h-20 overflow-hidden bg-[#f8f9fc] z-10"
      >
        {/* Back Translucent Violet Liquid Layer */}
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="animate-liquid-slow absolute bottom-0 left-0 w-[200%] h-full"
        >
          <path
            d="M0,52 C240,104 480,4 720,52 C960,100 1200,8 1440,52 C1680,104 1920,4 2160,52 C2400,100 2640,8 2880,52 L2880,120 L0,120 Z"
            fill="#8B5CF6"
            fillOpacity="0.22"
          />
        </svg>

        {/* Mid Translucent Indigo Liquid Layer */}
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="animate-liquid-fast absolute bottom-0 left-0 w-[200%] h-full"
        >
          <path
            d="M0,66 C260,18 500,106 720,64 C940,22 1180,108 1440,66 C1700,18 1940,106 2160,64 C2380,22 2620,108 2880,66 L2880,120 L0,120 Z"
            fill="#6366F1"
            fillOpacity="0.18"
          />
        </svg>

        {/* Foreground Dark Obsidian Liquid Crest */}
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className="animate-liquid-slow absolute -bottom-px left-0 w-[200%] h-[88%]"
        >
          <path
            d="M0,58 C240,12 480,104 720,58 C960,12 1200,104 1440,58 C1680,12 1920,104 2160,58 C2400,12 2640,104 2880,58 L2880,120 L0,120 Z"
            fill="#0a0e1a"
          />
        </svg>
      </div>

      {/* Radiant ambient purple aura */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#8B5CF6]/15 rounded-full blur-[140px]" />

      {/* Full width container */}
      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Main Columns Grid - High contrast, prominent, clean */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-slate-800/80">
          {/* Column 1: Brand Info */}
          <FadeIn variant="fade-down" delayMs={0} triggerOnce={false} className="lg:col-span-5 space-y-4">
            <Logo theme="dark" size="md" />

            <div className="text-sm font-bold tracking-wider text-[#a78bfa] uppercase pt-2">
              Imagine More. Create Beyond.
            </div>

            <p className="text-base text-slate-300 leading-relaxed max-w-md font-normal">
              Inwebzz Software Solutions — engineering meaningful digital experiences through innovation, creativity and technology.
            </p>
          </FadeIn>

          {/* Column 2: Quick Links */}
          <FadeIn variant="fade-down" delayMs={100} triggerOnce={false} className="lg:col-span-2 space-y-4">
            <h4 className="text-base font-bold text-white font-heading tracking-tight">
              Quick Links
            </h4>
            <ul className="space-y-3 text-sm sm:text-base font-medium text-slate-300">
              <li>
                <a href="#home" className="hover:text-[#a78bfa] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#a78bfa] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#a78bfa] transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#a78bfa] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#a78bfa] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </FadeIn>

          {/* Column 3: Services */}
          <FadeIn variant="fade-down" delayMs={180} triggerOnce={false} className="lg:col-span-2 space-y-4">
            <h4 className="text-base font-bold text-white font-heading tracking-tight">
              Services
            </h4>
            <ul className="space-y-3 text-sm sm:text-base font-medium text-slate-300">
              <li>
                <a href="#services" className="hover:text-[#a78bfa] transition-colors">
                  Web Development
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#a78bfa] transition-colors">
                  Mobile Applications
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#a78bfa] transition-colors">
                  UI/UX Design
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#a78bfa] transition-colors">
                  E-Commerce
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#a78bfa] transition-colors">
                  Custom Software
                </a>
              </li>
            </ul>
          </FadeIn>

          {/* Column 4: Contact & Socials */}
          <FadeIn variant="fade-down" delayMs={260} triggerOnce={false} className="lg:col-span-3 space-y-4">
            <h4 className="text-base font-bold text-white font-heading tracking-tight">
              Connect With Us
            </h4>

            <ul className="space-y-3 text-sm sm:text-base font-medium text-slate-300">
              <li className="flex items-center gap-2.5">
                <Mail className="h-5 w-5 text-[#a78bfa] shrink-0" />
                <a href="mailto:inwebzsoftware@gmail.com" className="hover:text-[#a78bfa] transition-colors">
                  inwebzsoftware@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-5 w-5 text-[#a78bfa] shrink-0" />
                <a href="tel:+916374189206" className="hover:text-[#a78bfa] transition-colors">
                  +91 63741 89206
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-5 w-5 text-[#a78bfa] shrink-0" />
                <span>Chennai, India</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="pt-2">
              <div className="flex items-center gap-3">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-300 hover:border-[#8B5CF6] hover:text-[#a78bfa] transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-300 hover:border-[#8B5CF6] hover:text-[#a78bfa] transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-300 hover:border-[#8B5CF6] hover:text-[#a78bfa] transition-colors"
                  aria-label="Instagram"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 w-10 rounded-full border border-slate-700 flex items-center justify-center text-slate-300 hover:border-[#8B5CF6] hover:text-[#a78bfa] transition-colors"
                  aria-label="YouTube"
                >
                  <YoutubeIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom Bar: Copyright & Tagline */}
        <div className="pt-8 pb-6 flex flex-col sm:flex-row items-center justify-between text-sm font-medium text-slate-400 gap-3">
          <div>
            © 2026 Inwebzz Software Solutions. All Rights Reserved.
          </div>
          <div className="text-slate-400">
            Designed With Intent. Built With Innovation.
          </div>
        </div>
      </div>

      {/* Oversized Liquid-Filled Editorial Footer Wordmark (fills & flows on scroll) */}
      <div
        ref={wordmarkRef}
        aria-hidden="true"
        className="relative z-10 w-full overflow-hidden select-none pointer-events-none pt-2"
      >
        <svg viewBox="0 0 1200 220" className="w-full h-auto block">
          <defs>
            <clipPath id="inwebzzTextClip">
              <text
                x="600"
                y="196"
                textAnchor="middle"
                className="font-heading font-extrabold uppercase"
                style={{ fontSize: '215px', letterSpacing: '-0.04em' }}
              >
                INWEBZZ
              </text>
            </clipPath>
            <linearGradient id="riverTextGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.45" />
              <stop offset="45%" stopColor="#8B5CF6" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#4f46e5" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Subtle Ghosted Letter Outline */}
          <text
            x="600"
            y="196"
            textAnchor="middle"
            fill="rgba(255, 255, 255, 0.05)"
            stroke="rgba(167, 139, 250, 0.18)"
            strokeWidth="1.2"
            className="font-heading font-extrabold uppercase"
            style={{ fontSize: '215px', letterSpacing: '-0.04em' }}
          >
            INWEBZZ
          </text>

          {/* Flowing Liquid River Clipped Inside INWEBZZ Letters */}
          <g clipPath="url(#inwebzzTextClip)">
            <g
              className="transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: wordmarkInView ? 'translateY(0px)' : 'translateY(190px)',
              }}
            >
              {/* Back Flowing Wave */}
              <g className="animate-liquid-fast">
                <path
                  d="M0,78 C200,118 400,38 600,78 C800,118 1000,38 1200,78 C1400,118 1600,38 1800,78 C2000,118 2200,38 2400,78 L2400,240 L0,240 Z"
                  fill="#a78bfa"
                  fillOpacity="0.24"
                />
              </g>

              {/* Front Flowing River Wave */}
              <g className="animate-liquid-slow">
                <path
                  d="M0,92 C200,52 400,132 600,92 C800,52 1000,132 1200,92 C1400,52 1600,132 1800,92 C2000,52 2200,132 2400,92 L2400,240 L0,240 Z"
                  fill="url(#riverTextGrad)"
                />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </footer>
  );
}
