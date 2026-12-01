import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import FadeIn from '../components/common/FadeIn';

const REVIEWS = [
  {
    quote:
      'Inwebzz delivered beyond our expectations. Their technical rigor, proactive communication and design sophistication helped us launch our platform 4 weeks ahead of schedule.',
    author: 'Priya Sharma',
    role: 'Chief Executive Officer',
    company: 'TechVista Innovations',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=85',
    rating: 5,
  },
  {
    quote:
      'Working with Inwebzz was effortless. They transformed complex operational requirements into an intuitive web application that our entire organization relies on daily.',
    author: 'Marcus Vance',
    role: 'Head of Engineering',
    company: 'CloudSprint Global',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=85',
    rating: 5,
  },
  {
    quote:
      'The attention to detail in their UI/UX and backend engineering is exceptional. Our conversion rate increased by 142% post-launch. Truly an elite software partner.',
    author: 'Julian de Saint-Germain',
    role: 'VP of Digital Commerce',
    company: 'Atelier Maison Group',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=85',
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-white w-full border-t border-slate-100">
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        {/* Centered Section Header */}
        <FadeIn delay={1} className="max-w-3xl mb-14 text-center mx-auto">
          <div className="inline-block mb-4">
            <span className="text-base sm:text-lg font-bold font-heading text-[#090e1a] tracking-tight">
              Client Perspectives
            </span>
            <span className="block h-[2.5px] w-24 bg-[#8B5CF6] rounded-full mt-1.5 mx-auto" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-heading text-[#090e1a] tracking-tight leading-[1.18]">
            Words from{' '}
            <span className="text-[#8B5CF6]">Happy Clients</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed mt-3 max-w-xl mx-auto">
            Strong partnerships create exceptional outcomes. Discover the experiences of those who have collaborated with us.
          </p>
        </FadeIn>

        {/* Split Testimonial Carousel with Side Arrows */}
        <FadeIn delay={2}>
          <div
            className="relative max-w-5xl mx-auto flex items-center justify-center gap-4 sm:gap-8"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Left Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="hidden sm:flex h-11 w-11 rounded-full bg-white border border-slate-200 text-slate-500 hover:border-[#8B5CF6] hover:text-[#8B5CF6] shadow-sm items-center justify-center shrink-0 transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Main Split Card with Smooth Horizontal Auto-Scroll Track */}
            <div className="w-full max-w-4xl bg-slate-50/70 rounded-3xl border border-slate-200/75 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.1)] overflow-hidden">
              <div
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${activeIndex * 100}%)` }}
              >
                {REVIEWS.map((rev, idx) => (
                  <div
                    key={idx}
                    className="w-full shrink-0 grid grid-cols-1 md:grid-cols-12 items-center"
                  >
                    {/* Left Portrait Image */}
                    <div className="md:col-span-5 h-64 sm:h-72 md:h-80 overflow-hidden bg-slate-200">
                      <img
                        src={rev.avatar}
                        alt={rev.author}
                        className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      />
                    </div>

                    {/* Right Quote & Author */}
                    <div className="md:col-span-7 p-7 sm:p-10 text-left space-y-5">
                      <div className="flex items-center justify-between">
                        <Quote className="h-8 w-8 text-violet-300" />
                        <div className="flex items-center gap-1 text-[#8B5CF6]">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-[#8B5CF6] stroke-none" />
                          ))}
                        </div>
                      </div>

                      <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
                        &ldquo;{rev.quote}&rdquo;
                      </p>

                      <div className="pt-2">
                        <div className="text-base font-bold font-heading text-[#090e1a]">
                          {rev.author}
                        </div>
                        <div className="text-xs sm:text-sm text-slate-500 font-medium mt-0.5">
                          {rev.role} • <span className="text-[#8B5CF6] font-semibold">{rev.company}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="hidden sm:flex h-11 w-11 rounded-full bg-white border border-slate-200 text-slate-500 hover:border-[#8B5CF6] hover:text-[#8B5CF6] shadow-sm items-center justify-center shrink-0 transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Mobile Arrows + Pagination Dots */}
          <div className="flex items-center justify-center gap-3 mt-7">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="sm:hidden h-9 w-9 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {REVIEWS.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? 'w-6 bg-[#8B5CF6]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="sm:hidden h-9 w-9 rounded-full bg-white border border-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
