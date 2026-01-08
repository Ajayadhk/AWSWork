'use client';

import { Mail, Linkedin, Twitter, Github, Instagram } from 'lucide-react';

export default function ContactSection() {
  return (
    <section
      id='contact'
      className='py-24 md:py-32 px-6 bg-[#0a0a0a] text-white flex flex-col items-center justify-center text-center'
    >
      <div className='max-w-4xl mx-auto'>
        <h2 className='text-[10px] md:text-xs font-black tracking-[0.4em] uppercase text-slate-500 mb-12'>
          Connect with me
        </h2>

        <h3 className='text-4xl md:text-7xl font-black mb-16 tracking-tighter uppercase italic'>
          Let's work together
        </h3>

        <div className='flex flex-wrap justify-center gap-8 md:gap-12 mb-20'>
          {[
            { icon: Mail, label: 'Email', href: 'mailto:ajay.adhikari.c6@gmail.com' },
            {
              icon: Linkedin,
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/ajay-adhikari-041726152/',
            },
            { icon: Twitter, label: 'Twitter', href: '#' },
            { icon: Instagram, label: 'Instagram', href: '#' },
          ].map((social, idx) => (
            <a
              key={idx}
              href={social.href}
              target='_blank'
              rel='noopener noreferrer'
              className='flex flex-col items-center gap-4 group'
            >
              <div className='w-16 h-16 rounded-full border border-slate-800 flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:text-black group-hover:border-white'>
                <social.icon className='w-6 h-6' />
              </div>
              <span className='text-[10px] font-bold tracking-widest uppercase text-slate-500 group-hover:text-white transition-colors'>
                {social.label}
              </span>
            </a>
          ))}
        </div>

        <div className='inline-block px-10 py-5 border border-slate-800 rounded-full text-sm font-black tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-300 cursor-pointer'>
          Download Resume
        </div>
      </div>
    </section>
  );
}
