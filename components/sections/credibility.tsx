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
      <div className='max-w-4xl mx-auto text-center' ref={sectionRef}>
        <h2 className='text-[10px] md:text-xs font-black tracking-[0.4em] uppercase text-slate-400 mb-12'>
          The professional side of me
        </h2>

        <p className='text-xl md:text-2xl lg:text-3xl font-medium leading-relaxed text-slate-800 mb-20'>
          I am a{' '}
          <span className='text-black font-bold'>Product Manager with 5+ years of experience</span>.
          I have a passion for creating products that are both functional and beautiful. I have
          worked with a variety of clients from startups to large corporations, helping them
          transform their ideas into successful digital products.
        </p>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 text-left'>
          {[
            {
              value: '5+ YEARS',
              label: 'Product Management',
              description:
                'I use design tools to clarify ideas, align vision, and deliver results through collaboration.',
            },
            {
              value: '4+ YEARS',
              label: 'UI/UX Design',
              description:
                'I turn user insights into clear direction, shared vision, and strategic advantage.',
            },
            {
              value: '8+ YEARS',
              label: 'Graphics Design',
              description:
                'I foster collaboration and empower teams to reach their full potential.',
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
      </div>
    </section>
  );
}
