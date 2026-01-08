'use client';

import Navigation from '@/components/navigation';
import HeroSection from '@/components/sections/hero';
import CredibilitySection from '@/components/sections/credibility';
import ExperienceSection from '@/components/sections/experience';
import SkillsSection from '@/components/sections/skills';
import PortfolioSection from '@/components/sections/portfolio';
import ContactSection from '@/components/sections/contact';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <div className='min-h-screen bg-white'>
      <Navigation />
      <main>
        <HeroSection />
        <CredibilitySection />
        <ExperienceSection />
        <SkillsSection />
        <PortfolioSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
