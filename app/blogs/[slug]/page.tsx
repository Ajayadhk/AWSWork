import { getBlogBySlug } from '@/lib/blog-utils';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { Calendar, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const components = {
  h1: (props: any) => (
    <h1
      className='text-4xl md:text-6xl font-black mb-8 tracking-tighter uppercase italic'
      {...props}
    />
  ),
  h2: (props: any) => (
    <h2
      className='text-2xl md:text-4xl font-black mt-16 mb-6 tracking-tight uppercase italic'
      {...props}
    />
  ),
  h3: (props: any) => (
    <h3
      className='text-xl md:text-2xl font-black mt-12 mb-4 tracking-tight uppercase italic'
      {...props}
    />
  ),
  p: (props: any) => (
    <p className='text-slate-400 text-lg md:text-xl leading-relaxed mb-6' {...props} />
  ),
  ul: (props: any) => <ul className='space-y-4 mb-8 list-none' {...props} />,
  li: (props: any) => (
    <li className='flex gap-4' {...props}>
      <span className='w-1.5 h-1.5 mt-3 rounded-full bg-accent shrink-0' />
      <span className='text-slate-400 text-lg md:text-xl leading-relaxed'>{props.children}</span>
    </li>
  ),
  strong: (props: any) => <strong className='text-white font-bold' {...props} />,
};

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <div className='min-h-screen bg-[#0a0a0a] text-white'>
      <Navigation />

      <main className='pt-32 pb-20 px-6'>
        <article className='max-w-4xl mx-auto'>
          <Link
            href='/blogs'
            className='inline-flex items-center gap-2 text-[10px] font-black tracking-widest uppercase text-slate-500 hover:text-white transition-colors mb-12'
          >
            <ChevronLeft className='w-3 h-3' /> Back to Blogs
          </Link>

          <header className='mb-16'>
            <div className='flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] uppercase text-slate-500 mb-6'>
              <Calendar className='w-3 h-3' />
              {new Date(blog.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </div>
            <h1 className='text-4xl md:text-7xl font-black mb-8 tracking-tighter uppercase italic leading-none'>
              {blog.title}
            </h1>
            <p className='text-slate-400 text-xl md:text-2xl font-medium leading-relaxed italic'>
              {blog.summary}
            </p>
          </header>
          <div className='prose prose-invert prose-slate max-w-none'>
            <MDXRemote source={blog.content} components={components} />
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
