'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import type { Blog } from '@/lib/api';
import dynamic from 'next/dynamic';
import { getDynamicCategories } from '@/lib/blog-categories';
import { ScrollRevealText } from '@/components/motion/ScrollRevealText';
import { EyebrowPill } from '@/components/ui/eyebrow-pill';

const SchedulerModal = dynamic(() => import('@/components/CTA/SchedulerModal'));

const FALLBACK_COVER = '/images/photos/b_ai.jpg';
const FALLBACK_AVATAR = '/images/photos/founder.jfif';
const PAGE_SIZE = 9;

interface SearchableBlogsProps {
  initialBlogs: Blog[];
}

export default function SearchableBlogs({ initialBlogs }: SearchableBlogsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);

  const categories = getDynamicCategories(initialBlogs);

  const filteredAll = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return initialBlogs;
    return initialBlogs.filter((blog) => {
      return (
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        (blog.category && blog.category.toLowerCase().includes(query)) ||
        blog.tags?.some((tag) => tag.toLowerCase().includes(query))
      );
    });
  }, [searchQuery, initialBlogs]);

  const recentBlogs = useMemo(() => {
    if (searchQuery || currentPage > 1) return [];
    return initialBlogs.slice(0, 2);
  }, [searchQuery, currentPage, initialBlogs]);

  const allArticlesPool = useMemo(() => {
    if (searchQuery) return filteredAll;
    return initialBlogs.slice(2);
  }, [searchQuery, filteredAll, initialBlogs]);

  const totalPages = Math.ceil(allArticlesPool.length / PAGE_SIZE);

  const displayedAllBlogs = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return allArticlesPool.slice(start, start + PAGE_SIZE);
  }, [allArticlesPool, currentPage]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen text-[#0B0F19] relative flex flex-col overflow-x-clip">
      {/* Header Section */}
      <section className="pt-14 sm:pt-20 pb-14 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto flex flex-col items-center text-center">
          <div className="mb-7">
            <EyebrowPill>Rhinon Labs Insights</EyebrowPill>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-extrabold leading-[1.05] tracking-[-0.04em] text-[#0B0F19] mb-6">
            The <span className="serif-accent text-[1.08em]">Founder&apos;s</span> Journal
          </h1>
          <p className="text-[#4A5670] text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Deep dives into MVP development, AI engineering, and growth strategies for modern founders.
          </p>

          <button
            type="button"
            onClick={() => setIsSchedulerOpen(true)}
            className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1C2BFF] hover:bg-[#1522D9] text-white text-sm font-semibold transition-colors shadow-[0_14px_30px_-14px_rgba(28,43,255,0.6)] cursor-pointer mb-8"
          >
            <span>Book a Free Discovery Call</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Dynamic Category Filter Pills */}
          {categories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
              <span className="px-4 py-2 rounded-full text-xs font-semibold bg-[#1C2BFF] text-white tabular-nums">
                All ({initialBlogs.length})
              </span>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/blogs/category/${cat.slug}`}
                  className="px-4 py-2 rounded-full text-xs font-semibold border border-gray-200/90 bg-white/90 text-[#4A5670] hover:text-[#1C2BFF] hover:border-[#1C2BFF]/40 transition-colors tabular-nums"
                >
                  {cat.name} ({cat.count})
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recent Articles */}
      {!searchQuery && recentBlogs.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#F2F5FC]/70 border-y border-gray-200/70 px-5 sm:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8 pb-4 border-b border-gray-200/80">
              <ScrollRevealText
                text="Recent Articles"
                className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentBlogs.map((blog) => (
                <Link
                  key={blog.id}
                  href={`/blogs/${blog.slug}`}
                  className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white overflow-hidden hover:border-[#1C2BFF]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.3)] transition-all duration-300"
                >
                  <div className="aspect-[21/9] overflow-hidden relative bg-[#F2F5FC]">
                    <Image
                      src={blog.coverImage || FALLBACK_COVER}
                      alt={blog.title}
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {blog.category && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-gray-200/80 font-label text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1C2BFF]">
                          {blog.category}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-7 flex flex-col flex-grow">
                    <div className="flex items-center gap-3 text-[#6B7891] font-label text-[11px] font-semibold uppercase tracking-wider mb-3">
                      <span>{format(new Date(blog.publishedAt), 'MMM d, yyyy')}</span>
                      <span>·</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-extrabold text-[#0B0F19] mb-2 group-hover:text-[#1C2BFF] transition-colors leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-[#4A5670] text-sm line-clamp-2 mb-5 leading-relaxed">
                      {blog.excerpt}
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <Image
                          src={blog.authorAvatar || FALLBACK_AVATAR}
                          alt={blog.authorName}
                          width={32}
                          height={32}
                          className="w-8 h-8 rounded-full border border-gray-200 object-cover"
                        />
                        <div>
                          <p className="text-xs font-semibold text-[#0B0F19]">{blog.authorName}</p>
                          <p className="text-[11px] text-[#6B7891]">{blog.authorRole || 'Author'}</p>
                        </div>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-[#F2F5FC] text-[#1C2BFF] flex items-center justify-center group-hover:bg-[#1C2BFF] group-hover:text-white transition-all">
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Articles */}
      <section id="all-articles-section" className="py-16 sm:py-24 px-5 sm:px-8 scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 pb-6 border-b border-gray-200/80">
            <ScrollRevealText
              text={searchQuery ? `Search Results (${filteredAll.length})` : 'All Articles'}
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]"
            />

            <div className="relative w-full max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7891]" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-full text-sm text-[#0B0F19] placeholder:text-[#6B7891] focus:outline-none focus:border-[#1C2BFF] bg-white/95 transition-colors"
              />
            </div>
          </div>

          {displayedAllBlogs.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedAllBlogs.map((blog, idx) => (
                  <Link
                    key={blog.id}
                    href={`/blogs/${blog.slug}`}
                    className="group flex flex-col rounded-3xl border border-gray-200/80 bg-white overflow-hidden hover:border-[#1C2BFF]/60 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(28,43,255,0.28)] transition-all duration-300"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative bg-[#F2F5FC]">
                      <Image
                        src={blog.coverImage || FALLBACK_COVER}
                        alt={blog.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                        loading={idx < 6 ? 'eager' : 'lazy'}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      {blog.category && (
                        <span className="font-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1C2BFF] mb-2">
                          {blog.category}
                        </span>
                      )}
                      <h3 className="font-display text-lg font-extrabold text-[#0B0F19] group-hover:text-[#1C2BFF] transition-colors mb-2 leading-snug">
                        {blog.title}
                      </h3>
                      <p className="text-sm text-[#4A5670] line-clamp-2 mb-5 leading-relaxed">
                        {blog.excerpt}
                      </p>

                      <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-[#6B7891]">
                        <div className="flex items-center gap-2">
                          <Image
                            src={blog.authorAvatar || FALLBACK_AVATAR}
                            alt={blog.authorName}
                            width={24}
                            height={24}
                            className="w-6 h-6 rounded-full border border-gray-200 object-cover"
                          />
                          <span className="font-semibold text-[#0B0F19]">{blog.authorName}</span>
                        </div>
                        <span className="tabular-nums">
                          {format(new Date(blog.publishedAt), 'MMM d, yyyy')}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full text-xs font-semibold border border-gray-200 bg-white hover:border-[#1C2BFF] text-[#0B0F19] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center gap-1.5 px-2">
                    {Array.from({ length: totalPages }).map((_, i) => {
                      const pageNum = i + 1;
                      const isActive = pageNum === currentPage;
                      return (
                        <button
                          key={pageNum}
                          type="button"
                          onClick={() => handlePageChange(pageNum)}
                          className={`w-9 h-9 rounded-full text-xs font-semibold transition-colors cursor-pointer tabular-nums ${
                            isActive
                              ? 'bg-[#1C2BFF] text-white'
                              : 'border border-gray-200 bg-white text-[#4A5670] hover:text-[#1C2BFF] hover:border-[#1C2BFF]/40'
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full text-xs font-semibold border border-gray-200 bg-white hover:border-[#1C2BFF] text-[#0B0F19] disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
                    aria-label="Next page"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="py-16 text-center border border-dashed border-gray-300 rounded-3xl bg-white/90">
              <p className="text-[#4A5670] text-sm">
                No articles found matching &ldquo;{searchQuery}&rdquo;.
              </p>
            </div>
          )}
        </div>
      </section>

      <SchedulerModal isOpen={isSchedulerOpen} onClose={() => setIsSchedulerOpen(false)} />
    </div>
  );
}
