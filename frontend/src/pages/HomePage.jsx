import React from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Highlights from '../components/sections/Highlights';
import Services from '../components/sections/Services';
import Process from '../components/sections/Process';
import Projects from '../components/sections/Projects';
import Expertise from '../components/sections/Expertise';
import Testimonials from '../components/sections/Testimonials';
import Contact from '../components/sections/Contact';

export default function HomePage({ onOpenContact }) {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    else if (onOpenContact) onOpenContact();
  };

  return (
    <div className="flex flex-col w-full">
      {/* 02. HERO SECTION */}
      <Hero onBuildTogether={scrollToContact} />

      {/* 04. ABOUT US */}
      <About onDiscoverStory={scrollToContact} />

      {/* 03. OUR IMPACT IN NUMBERS */}
      <Highlights />

      {/* 05. OUR SERVICES */}
      <Services onSelectService={scrollToContact} />

      {/* 06. OUR PROCESS */}
      <Process />

      {/* 07. OUR PROJECTS */}
      <Projects />

      {/* 08. TECHNOLOGIES & EXPERTISE */}
      <Expertise />

      {/* 11. TESTIMONIALS */}
      <Testimonials />

      {/* 12. CONTACT SECTION */}
      <Contact />
    </div>
  );
}
