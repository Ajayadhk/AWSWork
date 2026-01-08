'use client';

import { useEffect, useRef, useState } from 'react';

const companies = [
  { name: 'Hamro Patro', role: 'Product Manager' },
  { name: 'Sparrow SMS', role: 'Product Manager' },
  { name: 'Hajiri', role: 'Product Designer' },
  { name: 'Sajilo', role: 'Lead Product Designer' },
  { name: 'Smart Palika', role: 'Product Manager' },
  { name: 'Sajiloo Solution', role: 'Product Manager' },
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
      className='py-24 md:py-32 px-6 bg-[#0a0a0a] text-white'
      ref={sectionRef}
    >
      <div className='max-w-4xl mx-auto text-center'>
        <h2 className='text-[10px] md:text-xs font-black tracking-[0.4em] uppercase text-slate-500 mb-16'>
          I am proud to have worked for
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-px bg-slate-800/50'>
          {companies.map((company, idx) => (
            <div
              key={idx}
              className={`bg-[#0a0a0a] p-12 flex flex-col items-center justify-center border border-slate-800 transition-all duration-700 ${
                isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className='text-3xl md:text-4xl font-black mb-4 tracking-tighter uppercase italic'>
                {company.name}
              </div>
              <div className='text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500'>
                {company.role}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
