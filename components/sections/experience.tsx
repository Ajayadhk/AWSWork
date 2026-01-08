'use client';

import { useEffect, useRef, useState } from 'react';

const experiences = [
  {
    company: 'Adex International Ltd.',
    role: 'Project Manager',
    period: '2024 - Present',
    location: 'Lalitpur, Nepal',
  },
  {
    company: 'General Technology Pvt. Ltd.',
    role: 'Project Manager',
    period: '2020 – 2024',
    location: 'Kathmandu, Nepal',
  },
  {
    company: 'Laba Pvt. Ltd.',
    role: 'Business Dev Officer',
    period: '2017 - 2020',
    location: 'Kathmandu, Nepal',
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id='experience'
      className='py-24 md:py-40 px-6 bg-[#0a0a0a] text-white'
      ref={sectionRef}
    >
      <div className='max-w-7xl mx-auto'>
        <h2 className='text-[10px] md:text-xs font-black tracking-[0.4em] uppercase text-slate-500 mb-20 text-center'>
          Professional Journey
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-px bg-slate-800/50 border border-slate-800/50'>
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`bg-[#0a0a0a] p-12 md:p-16 flex flex-col items-center justify-center transition-all duration-700 hover:bg-slate-900/50 group ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className='text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-6 group-hover:text-slate-500 transition-colors'>
                {exp.period}
              </div>
              <div className='text-2xl md:text-3xl lg:text-4xl font-black mb-6 tracking-tighter uppercase italic group-hover:text-accent transition-colors text-center leading-none'>
                {exp.company}
              </div>
              <div className='text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-2 group-hover:text-white transition-colors'>
                {exp.role}
              </div>
              <div className='text-[10px] font-bold tracking-[0.1em] uppercase text-slate-400 group-hover:text-slate-600 transition-colors'>
                {exp.location}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
