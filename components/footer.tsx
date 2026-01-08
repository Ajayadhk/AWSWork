'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='py-12 bg-[#0a0a0a] text-white border-t border-slate-900 px-6'>
      <div className='max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6'>
        <div className='text-[10px] font-black tracking-[0.4em] uppercase text-slate-500'>
          © {currentYear} Ajay Adhikari. All rights reserved.
        </div>
        <div className='text-[10px] font-black tracking-[0.4em] uppercase text-slate-500'>
          Designed & Built with Care
        </div>
      </div>
    </footer>
  );
}
