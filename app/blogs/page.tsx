import Link from 'next/link';
import { getAllBlogs } from '@/lib/blog-utils';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { Calendar, ArrowRight } from 'lucide-react';

export default function BlogsPage() {
  const blogs = getAllBlogs();

  return (
    <div className='min-h-screen bg-[#0a0a0a] text-white'>
      <Navigation />

      <main className='pt-32 pb-20 px-6'>
        <div className='max-w-7xl mx-auto'>
          <header className='mb-20 text-center'>
            <h1 className='text-5xl md:text-8xl font-black mb-6 tracking-tighter uppercase italic'>
              Insights & <br className='hidden md:block' /> Perspectives
            </h1>
            <p className='text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-medium leading-relaxed'>
              Sharing my thoughts on project management, leadership, and the ever-evolving landscape
              of technology.
            </p>
          </header>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {blogs.map((blog) => (
              <Link
                key={blog.slug}
                href={`/blogs/${blog.slug}`}
                className='group bg-[#111] border border-slate-800/50 rounded-3xl overflow-hidden hover:border-accent transition-all duration-500 flex flex-col p-8 md:p-10'
              >
                <div className='flex flex-col flex-1'>
                  <div className='flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-slate-600 mb-6 group-hover:text-slate-400 transition-colors'>
                    <Calendar className='w-3 h-3' />
                    {new Date(blog.date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                  <h2 className='text-3xl font-black mb-6 tracking-tighter uppercase italic leading-tight group-hover:text-accent transition-colors'>
                    {blog.title}
                  </h2>
                  <p className='text-slate-500 text-base leading-relaxed mb-10 flex-1'>
                    {blog.summary}
                  </p>
                  <div className='inline-flex items-center gap-2 text-[10px] font-black tracking-widest uppercase border-b-2 border-transparent group-hover:border-accent group-hover:text-accent transition-all pb-1 self-start'>
                    Read Full Post <ArrowRight className='w-3 h-3' />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {blogs.length === 0 && (
            <div className='text-center py-40 border border-dashed border-slate-800 rounded-3xl'>
              <p className='text-slate-500 font-bold uppercase tracking-widest'>
                More insights coming soon.
              </p>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
