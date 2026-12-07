import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';
import Button from '../common/Button';
import FadeIn from '../common/FadeIn';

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

export default function Contact() {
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
      className="relative py-20 sm:py-28 overflow-hidden bg-[#f8f9fc] w-full border-t border-slate-200/60"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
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
