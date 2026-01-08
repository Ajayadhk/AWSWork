'use client';

import { useState, useEffect } from 'react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-background/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className='max-w-7xl mx-auto px-6 h-16 flex items-center justify-center'>
        <div className='flex gap-6 md:gap-10'>
          {[
            { label: 'Home', id: 'hero' },
            { label: 'Skills', id: 'skills' },
            { label: 'Experience', id: 'experience' },
            { label: 'Portfolio', id: 'portfolio' },
            { label: 'Case Study', id: 'case-study' },
            { label: 'Contact', id: 'contact' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className='text-[10px] md:text-xs font-bold tracking-widest uppercase hover:text-accent transition-colors text-white mix-blend-difference'
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
