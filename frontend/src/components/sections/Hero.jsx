import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Button from '../common/Button';

// Put the file in /public. Later you can swap this for an .mp4 or .webm and the
// component will switch to a <video> tag by itself.
const HERO_MEDIA = '/hero-phone.gif';

const TEAM_AVATARS = [
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
];

const isVideo = /\.(mp4|webm)$/i.test(HERO_MEDIA);

export default function Hero({ onBuildTogether }) {
  return (
    <section
      id="home"
      aria-label="Inwebz Digital Solutions Showcase"
      className="relative pt-28 pb-20 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-[#f3f0ff] via-[#faf8ff] to-white w-full"
    >
      {/* Ambient lavender glows */}
      <div aria-hidden="true" className="pointer-events-none absolute -top-28 right-[4%] h-[480px] w-[480px] rounded-full bg-gradient-to-br from-[#8B5CF6]/20 via-[#EDE9FE]/55 to-transparent blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-[4%] h-[320px] w-[320px] rounded-full bg-gradient-to-tr from-[#EDE9FE]/60 via-indigo-100/20 to-transparent blur-3xl" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center">
          {/* Left column: copy and CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left space-y-6">
            <div className="inline-block">
              <span className="text-sm sm:text-base font-bold font-heading text-[#090e1a] tracking-tight">
                Web • Cloud • Mobile
              </span>
              <span className="block h-[2.5px] w-20 bg-[#8B5CF6] rounded-full mt-1.5 mx-auto lg:mx-0" />
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[52px] font-bold font-heading text-[#090e1a] tracking-[-0.03em] leading-[1.1]">
              We Build Digital Platforms{' '}
              <span className="text-[#7c3aed]">That Scale With You.</span>
            </h1>

            <p className="text-[15px] sm:text-base text-slate-600 leading-[1.7] max-w-[500px] mx-auto lg:mx-0">
              We help startups and growing businesses launch reliable web platforms, cloud systems, and mobile apps — from first idea to long-term support.
            </p>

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

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs font-medium text-slate-600">
              {['Fast delivery', 'Clean, secure code', 'Post-launch support'].map((point) => (
                <span key={point} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#8B5CF6]" />
                  {point}
                </span>
              ))}
            </div>

            {/* Trust strip: replace the number with your real client count */}
            <div className="flex items-center justify-center lg:justify-start gap-3 border-t border-slate-200/70 pt-5">
              <div className="flex -space-x-2">
                {TEAM_AVATARS.map((src, i) => (
                  <img key={i} src={src} alt="" loading="lazy" className="h-8 w-8 rounded-full object-cover ring-2 ring-white" />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                Trusted by <strong className="font-semibold text-[#090e1a]">1,200+</strong> clients worldwide
              </span>
            </div>
          </div>

          {/* Right column: transparent blended phone animation */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto w-full max-w-[540px]">
              {isVideo ? (
                <video
                  src={HERO_MEDIA}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-hidden="true"
                  className="block w-full h-[320px] sm:h-[380px] lg:h-[430px] object-contain mix-blend-multiply"
                  style={{
                    WebkitMaskImage: 'radial-gradient(closest-side, #000 62%, transparent 100%)',
                    maskImage: 'radial-gradient(closest-side, #000 62%, transparent 100%)',
                  }}
                />
              ) : (
                <img
                  src={HERO_MEDIA}
                  alt="Smartphone showing an Inwebz website on a glass podium"
                  className="block w-full h-[320px] sm:h-[380px] lg:h-[430px] object-contain mix-blend-multiply"
                  style={{
                    WebkitMaskImage: 'radial-gradient(closest-side, #000 62%, transparent 100%)',
                    maskImage: 'radial-gradient(closest-side, #000 62%, transparent 100%)',
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
