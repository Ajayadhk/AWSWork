'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('fade-in');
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
      id='hero'
      ref={sectionRef}
      className='min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center relative overflow-hidden'
      style={{
        background: 'radial-gradient(circle at center, #1e293b 0%, #020617 70%)',
        color: '#f8fafc',
      }}
    >
      <div className='max-w-4xl mx-auto flex flex-col items-center text-center'>
        <div className='relative w-40 h-40 md:w-56 md:h-56 mb-12 rounded-full overflow-hidden border-4 border-slate-700/50 shadow-2xl'>
          <Image
            src='/home/anupgiri/.gemini/antigravity/brain/45396059-39b8-47ac-991b-4c7e0bac4fe2/profile_photo_1767860115475.png'
            alt='Ajay Adhikari'
            fill
            className='object-cover'
            priority
          />
        </div>

        <h1 className='text-4xl md:text-6xl lg:text-8xl font-black mb-4 tracking-tighter uppercase'>
          Ajay Adhikari
        </h1>

        <p className='text-xs md:text-sm font-bold tracking-[0.3em] text-slate-400 uppercase max-w-2xl leading-loose'>
          Product Manager | Product Designer | Strategist | Design Thinker
        </p>

        <div className='absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce'>
          <ChevronDown className='w-8 h-8 text-slate-500' />
        </div>
      </div>
    </section>
  );
}
