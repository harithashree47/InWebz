import React from 'react';
import {
  Globe,
  Smartphone,
  PenTool,
  ShoppingCart,
  Cpu,
  Layers,
  Rocket,
  ArrowRight,
} from 'lucide-react';
import FadeIn from '../common/FadeIn';

const SERVICES = [
  {
    id: 'web-dev',
    title: 'Web Development',
    description: 'High-performance websites with modern design and scalable architecture.',
    icon: Globe,
    iconColor: 'text-[#8B5CF6]',
  },
  {
    id: 'mobile-app',
    title: 'Mobile App Development',
    description: 'Intuitive iOS and Android apps built for everyday experiences.',
    icon: Smartphone,
    iconColor: 'text-sky-500',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    description: 'Elegant interfaces and effortless user journeys crafted with precision.',
    icon: PenTool,
    iconColor: 'text-pink-500',
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Development',
    description: 'High-converting online stores that strengthen your brand.',
    icon: ShoppingCart,
    iconColor: 'text-emerald-500',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    description: 'Tailored software engineered around your business workflows.',
    icon: Cpu,
    iconColor: 'text-indigo-500',
  },
  {
    id: 'web-apps',
    title: 'Web Application Development',
    description: 'Intelligent, scalable web apps that accelerate business growth.',
    icon: Layers,
    iconColor: 'text-amber-500',
  },
  {
    id: 'digital-solutions',
    title: 'Digital Solutions',
    description: 'Technology-driven solutions to innovate and thrive digitally.',
    icon: Rocket,
    iconColor: 'text-rose-500',
  },
];

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="relative pt-24 sm:pt-32 pb-24 sm:pb-32 overflow-hidden bg-[#f4f1ea] w-full">
      {/* Crumpled Paper Background Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[url('/hero-crumpled-bg.jpg')] bg-cover bg-center bg-no-repeat opacity-75"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#faf8f4]/55 via-white/35 to-[#faf8f4]/60"
      />

      {/* Torn Paper Top Edge Divider */}
      <div className="pointer-events-none absolute -top-px left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 block drop-shadow-[0_3px_4px_rgba(15,23,42,0.08)]"
          aria-hidden="true"
        >
          <path
            d="M0,0 L1440,0 L1440,22 L1412,28 L1388,16 L1360,26 L1335,14 L1304,29 L1278,18 L1250,27 L1222,13 L1194,25 L1168,15 L1138,30 L1110,17 L1082,26 L1054,12 L1026,28 L998,16 L970,25 L942,14 L912,29 L884,18 L856,27 L828,13 L800,24 L772,15 L744,29 L716,16 L688,26 L660,12 L632,27 L604,17 L576,25 L548,14 L520,28 L492,16 L464,26 L436,13 L408,29 L380,17 L352,25 L324,14 L296,27 L268,16 L240,28 L212,13 L184,26 L156,15 L128,29 L100,17 L72,25 L44,14 L18,24 L0,18 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      <div className="relative z-10 w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header (centered) */}
        <FadeIn variant="fade-up" className="max-w-3xl mb-14 text-center mx-auto">
          <div className="inline-block mb-4">
            <span className="text-base sm:text-lg font-bold font-heading text-[#090e1a] tracking-tight">
              What We Do Best
            </span>
            <span className="block h-[2.5px] w-24 bg-[#8B5CF6] rounded-full mt-1.5 mx-auto" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-heading text-[#090e1a] tracking-tight leading-[1.18]">
            Engineering Ideas.{' '}
            <span className="block mt-1 text-[#8B5CF6]">
              Elevating Businesses.
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed mt-4 max-w-xl mx-auto">
            We combine creative thinking with technical expertise to deliver digital solutions that solve real challenges and unlock new opportunities.
          </p>
        </FadeIn>

        {/* 7 Services Grid with Staggered AOS Card Reveals */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <FadeIn key={srv.id} variant="zoom-in" delayMs={idx * 80} className="h-full">
                <div
                  onClick={() => onSelectService && onSelectService(srv)}
                  className="h-full bg-white rounded-3xl p-7 border border-white shadow-[0_18px_24px_-10px_rgba(15,23,42,0.22),0_4px_10px_-4px_rgba(15,23,42,0.06)] hover:-translate-y-1.5 hover:shadow-[0_24px_32px_-10px_rgba(139,92,246,0.28),0_8px_16px_-4px_rgba(15,23,42,0.08)] transition-all duration-300 flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <Icon className={`h-8 w-8 stroke-[1.6] mb-4 group-hover:scale-110 transition-transform duration-300 ${srv.iconColor}`} />

                    <h3 className="text-lg sm:text-xl font-bold font-heading text-[#090e1a] group-hover:text-[#8B5CF6] transition-colors mb-2">
                      {srv.title}
                    </h3>

                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
                      {srv.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#8B5CF6] group-hover:translate-x-1 transition-transform">
                    <span>Learn More</span>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>

      {/* Torn Paper Bottom Edge Divider */}
      <div className="pointer-events-none absolute -bottom-px left-0 w-full overflow-hidden leading-none z-10">
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          className="w-full h-9 sm:h-12 block drop-shadow-[0_-3px_4px_rgba(15,23,42,0.06)]"
          aria-hidden="true"
        >
          <path
            d="M0,48 L1440,48 L1440,26 L1410,18 L1382,30 L1354,19 L1326,31 L1298,17 L1270,29 L1242,20 L1214,32 L1186,18 L1158,28 L1130,19 L1102,31 L1074,17 L1046,29 L1018,20 L990,33 L962,18 L934,28 L906,19 L878,31 L850,17 L822,29 L794,20 L766,32 L738,18 L710,28 L682,19 L654,31 L626,17 L598,29 L570,20 L542,32 L514,18 L486,28 L458,19 L430,31 L402,17 L374,29 L346,20 L318,32 L290,18 L262,28 L234,19 L206,31 L178,17 L150,29 L122,20 L94,32 L66,18 L38,28 L14,21 L0,27 Z"
            fill="#f8f9fc"
          />
        </svg>
      </div>
    </section>
  );
}
