import React from 'react';
import { Sparkles, Zap, Gift, Tag } from 'lucide-react';

const OFFERS = [
  {
    icon: Sparkles,
    badge: 'LIMITED OFFER',
    text: 'Get 20% OFF on Custom Web & Mobile App Launches this month',
  },
  {
    icon: Gift,
    badge: 'FREE AUDIT',
    text: 'Free UI/UX & Performance Consultation for Startups',
  },
  {
    icon: Zap,
    badge: 'FAST TRACK',
    text: 'Launch Your SaaS MVP in 4 Weeks with 15% Early-Bird Discount',
  },
  {
    icon: Tag,
    badge: 'BONUS',
    text: '3 Months Free Cloud Maintenance on All Annual Packages',
  },
];

export default function OfferTopBar({ onOpenContact }) {
  const repeatedOffers = [...OFFERS, ...OFFERS];

  return (
    <div className="relative w-full h-9 bg-gradient-to-r from-[#090e1a] via-[#1e1b4b] to-[#090e1a] text-white overflow-hidden border-b border-white/10 select-none">
      {/* Subtle edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-[#090e1a] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-[#090e1a] to-transparent z-10" />

      <div className="flex h-full items-center w-max animate-marquee-ltr">
        {repeatedOffers.map((offer, idx) => {
          const IconComponent = offer.icon;
          return (
            <button
              key={`${offer.badge}-${idx}`}
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2.5 px-6 sm:px-8 text-xs sm:text-[13px] font-medium text-slate-200 hover:text-white transition-colors whitespace-nowrap cursor-pointer focus:outline-none"
            >
              <span className="inline-flex items-center gap-1 rounded-full bg-[#8B5CF6]/25 border border-[#8B5CF6]/40 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase text-[#c4b5fd]">
                <IconComponent className="h-3 w-3 text-[#a78bfa]" />
                {offer.badge}
              </span>
              <span>{offer.text}</span>
              <span className="ml-3 h-1 w-1 rounded-full bg-[#8B5CF6]/70" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
