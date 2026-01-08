'use client';

import { useEffect, useRef, useState } from 'react';

const skillCategories = [
  {
    category: 'Product Management',
    skills: [
      'Product Roadmap',
      'Stakeholder Management',
      'Agile/Scrum',
      'User Research',
      'MVP Definition',
    ],
  },
  {
    category: 'Product Design',
    skills: [
      'User Experience (UX)',
      'User Interface (UI)',
      'Prototyping',
      'Design Systems',
      'Logo & Branding',
    ],
  },
  {
    category: 'Digital Strategy',
    skills: [
      'Market Analysis',
      'Growth Hacking',
      'Digital Transformation',
      'Brand Strategy',
      'Data Analytics',
    ],
  },
  {
    category: 'Design Thinking',
    skills: ['Empathize', 'Define', 'Ideate', 'Prototype', 'Test'],
  },
];

export default function SkillsSection() {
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
    <section id='skills' className='py-24 md:py-32 px-6 bg-white' ref={sectionRef}>
      <div className='max-w-4xl mx-auto'>
        <h2 className='text-[10px] md:text-xs font-black tracking-[0.4em] uppercase text-slate-400 mb-20 text-center'>
          What I do best
        </h2>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24'>
          {skillCategories.map((group, idx) => (
            <div
              key={idx}
              className={`transition-all duration-700 transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <h3 className='text-2xl md:text-3xl font-black mb-6 tracking-tight uppercase italic border-b-2 border-slate-900 pb-2 inline-block'>
                {group.category}
              </h3>
              <ul className='space-y-4 mt-4'>
                {group.skills.map((skill, i) => (
                  <li
                    key={i}
                    className='text-slate-500 font-bold text-xs md:text-sm tracking-widest uppercase flex items-center gap-3'
                  >
                    <span className='w-1.5 h-1.5 bg-accent rounded-full' />
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
