'use client';

import { useEffect, useRef, useState } from 'react';

export default function CredibilitySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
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
    <section id='about' className='py-24 md:py-32 px-6 bg-slate-50'>
      <aside className='max-w-4xl mx-auto text-center' ref={sectionRef}>
        <h2 className='text-[10px] md:text-xs font-black tracking-[0.4em] uppercase text-slate-400 mb-12'>
          The professional side of me
        </h2>

        <p className='text-lg md:text-xl lg:text-2xl font-medium leading-relaxed text-slate-800 mb-20'>
          A coordinated{' '}
          <span className='text-black font-bold'>Project Manager with 5+ years of experience</span>{' '}
          in all aspects of the SDLC. Experienced in gathering business requirements, developing
          project scopes, and communicating with stakeholders to ensure predictable, consistent, and
          successful delivery aligned with business goals.
        </p>
      </aside>
      {/* Stats */}
      <aside className='max-w-5xl mx-auto text-center'>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 text-left'>
          {[
            {
              value: '5+ YEARS',
              label: 'Project Management',
              description:
                'Leading cross-functional teams and managing full project lifecycles using Agile and Scrum methodologies.',
            },
            {
              value: 'DELIVERY',
              label: 'Consistent Results',
              description:
                'Successfully delivering complex solutions on-time and within budget with high customer satisfaction.',
            },
            {
              value: 'STRATEGY',
              label: 'Stakeholder MGMT',
              description:
                'Coordinating with C-suite executives and senior stakeholders to define goals and adjust plans effectively.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`bg-slate-100/50 p-10 md:p-12 rounded-[2rem] transition-all duration-700 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className='text-3xl font-black mb-1 tracking-tight text-slate-900'>
                {item.value}
              </div>
              <div className='text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-6'>
                {item.label}
              </div>
              <div className='text-sm md:text-base leading-relaxed text-slate-600 font-medium'>
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}
