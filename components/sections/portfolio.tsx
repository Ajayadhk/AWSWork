'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const showcases = [
  {
    title: 'Market Risk System',
    role: 'Project Manager',
    description:
      'A specialized system for the banking sector to track, manage, and analyze market risks, ensuring regulatory compliance and data-driven risk assessment.',
    image:
      '/home/anupgiri/.gemini/antigravity/brain/45396059-39b8-47ac-991b-4c7e0bac4fe2/hamro_patro_mockup_1767860253973.png',
    color: 'bg-slate-50',
  },
  {
    title: 'Document Management System',
    role: 'Project Manager',
    description:
      'Digitizing organizational paperwork with advanced features like OCR, redaction, and powerful indexing for secure and efficient document storage.',
    image:
      '/home/anupgiri/.gemini/antigravity/brain/45396059-39b8-47ac-991b-4c7e0bac4fe2/sparrow_sms_mockup_1767860271621.png',
    color: 'bg-slate-50',
  },
  {
    title: 'Risk Management System',
    role: 'Project Manager',
    description:
      'A comprehensive platform managing operational, market, credit, and liquidity risk events, providing a 360-degree view of institutional risk exposure.',
    image:
      '/home/anupgiri/.gemini/antigravity/brain/45396059-39b8-47ac-991b-4c7e0bac4fe2/hajiri_mockup_1767860287098.png',
    color: 'bg-slate-50',
  },
  {
    title: 'Business Process Automation',
    role: 'Product Owner & Scrum Master',
    description:
      'Automating manual bookkeeping and complex workflow processes to drive organizational efficiency and reduce operational overhead.',
    image:
      '/home/anupgiri/.gemini/antigravity/brain/45396059-39b8-47ac-991b-4c7e0bac4fe2/sajilo_mockup_1767860321493.png',
    color: 'bg-slate-50',
  },
  {
    title: 'Card Management System',
    role: 'Business Analyst',
    description:
      'Designing documentation and implementing a hybrid methodology for a robust Card Management System focused on transaction integrity and user accessibility.',
    image:
      '/home/anupgiri/.gemini/antigravity/brain/45396059-39b8-47ac-991b-4c7e0bac4fe2/smart_palika_mockup_1767860340830.png',
    color: 'bg-slate-50',
  },
];

export default function PortfolioSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setVisibleItems((prev) => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.2 }
    );

    refs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id='portfolio' className='py-24 md:py-32 bg-white overflow-hidden'>
      <div className='max-w-6xl mx-auto px-6'>
        <h2 className='text-[10px] md:text-xs font-black tracking-[0.4em] uppercase text-slate-400 mb-32 text-center'>
          Selected Projects / Case Studies
        </h2>

        <div className='space-y-40 md:space-y-64'>
          {showcases.map((item, idx) => (
            <div
              key={idx}
              data-index={idx}
              ref={(el) => {
                refs.current[idx] = el;
              }}
              className={`flex flex-col items-center text-center transition-all duration-1000 transform ${
                visibleItems.includes(idx)
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-24 opacity-0'
              }`}
            >
              <div
                className={`relative w-full max-w-2xl aspect-[4/3] mb-16 rounded-3xl overflow-hidden shadow-2xl ${item.color} group`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className='object-contain p-8 md:p-12 transition-transform duration-700 group-hover:scale-105'
                />
              </div>

              <div className='max-w-2xl px-4'>
                <h3 className='text-4xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tighter uppercase italic'>
                  {item.title}
                </h3>
                <p className='text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase text-accent mb-8'>
                  {item.role}
                </p>
                <p className='text-slate-500 text-lg md:text-xl leading-relaxed mb-10'>
                  {item.description}
                </p>
                <div className='inline-flex items-center gap-2 text-xs font-black tracking-widest uppercase border-b-2 border-black pb-1 hover:text-accent hover:border-accent transition-colors cursor-pointer'>
                  Case Study coming soon
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
