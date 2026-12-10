"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { format } from "date-fns";
import { ArrowRight, Search, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { type Blog } from "@/lib/api";
import { motion, Variants } from "framer-motion";
import { Button } from "@/components/ui/button";
import dynamic from "next/dynamic";
import { getDynamicCategories } from "@/lib/blog-categories";

const SchedulerModal = dynamic(() => import("@/components/CTA/SchedulerModal"));

interface SearchableBlogsProps {
  initialBlogs: Blog[];
}

const fadeUpVariant: Variants = {
  hidden: { opacity: 0.9, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const PAGE_SIZE = 9;

export default function SearchableBlogs({ initialBlogs }: SearchableBlogsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isSchedulerOpen, setIsSchedulerOpen] = useState(false);

  // Dynamically extract categories from all blogs
  const categories = getDynamicCategories(initialBlogs);

  // Filter all blogs based on search query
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

  // Recent articles section will show the first 2 blogs when on page 1 and no search is active
  const recentBlogs = useMemo(() => {
    if (searchQuery || currentPage > 1) return [];
    return initialBlogs.slice(0, 2);
  }, [searchQuery, currentPage, initialBlogs]);

  // Blogs pool for "All Articles"
  const allArticlesPool = useMemo(() => {
    if (searchQuery) return filteredAll;
    // When no search, exclude the 2 recent blogs only from page 1's view
    return initialBlogs.slice(2);
  }, [searchQuery, filteredAll, initialBlogs]);

  const totalPages = Math.ceil(allArticlesPool.length / PAGE_SIZE);

  // Slice for current page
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
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="landing-polish blog-theme min-h-screen bg-white relative selection:bg-[#1C2BFF]/50 flex flex-col pt-32 pb-24 overflow-hidden">
      {/* Background Image with Mask matching Home Page theme */}
      <div className="absolute inset-0 top-64 max-sm:top-52 -z-10 opacity-30 pointer-events-none">
        <div className="mask-[linear-gradient(to_bottom,transparent,white_30%,white_60%,transparent)] mask-mode:luminance relative w-full h-full">
          <div
            aria-hidden="true"
            // Decorative only: a CSS background, not an <img>, so search engines
            // never pick it as the page's thumbnail (they did, in Google results).
            className="site-bg absolute inset-0 bg-cover bg-center"
          />
        </div>
      </div>

      <div className="grow flex flex-col items-center">
        {/* Header Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center text-center mb-16 px-6 max-w-3xl"
        >
          <motion.div
            variants={fadeUpVariant}
            className="mb-8 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-gray-200 bg-[#F2F5FC] backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#1C2BFF] animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-[#1C2BFF] uppercase font-sans">
              Rhinon Labs Insights
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUpVariant}
            className="font-display text-[42px] sm:text-5xl md:text-7xl font-extrabold leading-[1.06] tracking-[-0.04em] text-transparent bg-clip-text bg-linear-to-b from-[#0B0F19] to-[#4A5670] mb-6 py-2"
          >
            The <span className="font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Founder's</span> Journal
          </motion.h1>
          <motion.p
            variants={fadeUpVariant}
            className="text-[#4A5670] sm:text-lg max-w-2xl mx-auto mb-8 px-4"
          >
            Deep dives into MVP development, AI engineering, and growth strategies for modern founders.
          </motion.p>
          <motion.div variants={fadeUpVariant} className="flex flex-col items-center">
            <Button
              onClick={() => setIsSchedulerOpen(true)}
              size="lg"
              className="rounded-2xl max-sm:py-5 px-8 bg-[#1C2BFF] hover:bg-[#1522D9] text-white max-sm:text-sm font-medium mb-8"
            >
              Book a Free Discovery Call
            </Button>

            {/* Dynamic Category Filter Pills */}
            <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
              <span className="px-4 py-2 rounded-full text-xs font-semibold bg-white text-black">
                All ({initialBlogs.length})
              </span>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/blogs/category/${cat.slug}`}
                  className="px-4 py-2 rounded-full text-xs font-medium border border-gray-200 bg-[#F2F5FC] text-[#4A5670] hover:text-[#0B0F19] hover:bg-gray-100 transition-colors"
                >
                  {cat.name} ({cat.count})
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Recent Articles Section (Only visible when no search query is active) */}
        {!searchQuery && recentBlogs.length > 0 && (
          <div className="w-full max-w-[1200px] mx-auto px-6 mb-20 relative z-10">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0F19] mb-8 border-b border-gray-200 pb-4">
              Recent Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {recentBlogs.map((blog, idx) => (
                <Link
                  key={blog.id}
                  href={`/blogs/${blog.slug}`}
                  className="group flex flex-col rounded-[20px] border border-gray-200 bg-white/50 backdrop-blur-md overflow-hidden shadow-[inset_0_2px_1px_rgba(207,231,255,0.15)] hover:border-gray-300 transition-all duration-300"
                >
                  <div className="aspect-[21/9] overflow-hidden relative bg-[#F2F5FC]">
                    <Image
                      src={blog.coverImage || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"}
                      alt={blog.title}
                      fill
                      priority
                      fetchPriority="high"
                      loading="eager"
                      sizes="(max-width: 768px) 100vw, 600px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
                    {blog.category && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-2.5 py-1 rounded-lg bg-gray-100 backdrop-blur-md border border-gray-200 text-[9px] font-black uppercase tracking-widest text-[#0B0F19]/90">
                          {blog.category}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-4 text-[#4A5670] text-[10px] font-bold uppercase tracking-widest mb-3">
                      <span>
                        {format(new Date(blog.publishedAt), "MMM d, yyyy")}
                      </span>
                      <div className="h-1 w-1 rounded-full bg-white/20" />
                      <span>{blog.readTime}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-semibold text-[#0B0F19] mb-2 group-hover:text-[#0B0F19] transition-colors leading-tight">
                      {blog.title}
                    </h3>
                    <p className="text-[#4A5670] text-sm line-clamp-2 mb-4 leading-relaxed">
                      {blog.excerpt}
                    </p>

                    <div className="mt-auto pt-4 border-t border-gray-200 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Image
                          src={blog.authorAvatar || "https://github.com/prabhatpk.png"}
                          alt={blog.authorName}
                          width={32}
                          height={32}
                          className="w-8 h-8 rounded-full border border-gray-200 object-cover"
                        />
                        <div>
                          <p className="text-[10px] font-bold text-[#0B0F19] uppercase tracking-wider">{blog.authorName}</p>
                          <p className="text-[9px] text-[#4A5670] uppercase tracking-wider">{blog.authorRole || "Author"}</p>
                        </div>
                      </div>
                      <div className="w-9 h-9 rounded-full bg-[#F2F5FC] flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* All Articles Section */}
        <div id="all-articles-section" className="w-full max-w-[1200px] mx-auto px-6 relative z-10 scroll-mt-32">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 border-b border-gray-200 pb-6">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0F19]">
              {searchQuery ? `Search Results (${filteredAll.length})` : "All Articles"}
            </h2>

            {/* Search Input */}
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A5670]" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-[#0B0F19] placeholder:text-[#4A5670] focus:outline-none focus:border-gray-300 transition-colors bg-[#F2F5FC]"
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
                    className="group flex flex-col rounded-[16px] border border-gray-200 bg-white/30 overflow-hidden shadow-[inset_0_2px_1px_rgba(207,231,255,0.1)] hover:border-gray-300 transition-all duration-300"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative bg-[#F2F5FC]">
                      <Image
                        src={blog.coverImage || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"}
                        alt={blog.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                        loading={idx < 9 ? "eager" : "lazy"}
                        priority={idx < 9}
                        fetchPriority={idx < 6 ? "high" : "auto"}
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      {blog.category && (
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A5670] mb-2">
                          {blog.category}
                        </span>
                      )}
                      <h3 className="text-lg font-semibold text-[#0B0F19] mb-2 group-hover:text-[#0B0F19] transition-colors leading-tight">
                        {blog.title}
                      </h3>
                      <p className="text-sm text-[#6B7891] line-clamp-2 mb-4 leading-relaxed">{blog.excerpt}</p>

                      <div className="mt-auto pt-4 border-t border-gray-200 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Image
                            src={blog.authorAvatar || "https://github.com/prabhatpk.png"}
                            alt={blog.authorName}
                            width={24}
                            height={24}
                            className="w-6 h-6 rounded-full border border-gray-200 object-cover"
                          />
                          <span className="text-[10px] font-bold text-[#4A5670] uppercase tracking-wider">{blog.authorName}</span>
                        </div>
                        <span className="text-[10px] text-[#4A5670]">{format(new Date(blog.publishedAt), "MMM d, yyyy")}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  <button
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-medium border border-gray-200 bg-[#F2F5FC] hover:bg-gray-100 text-[#0B0F19] disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={16} />
                    <span>Previous</span>
                  </button>

                  <div className="flex items-center gap-1.5 px-2">
                    {Array.from({ length: totalPages }).map((_, i) => {
                      const pageNum = i + 1;
                      const isActive = pageNum === currentPage;
                      return (
                        <button
                          key={pageNum}
                          onClick={() => handlePageChange(pageNum)}
                          className={`w-9 h-9 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                            isActive
                              ? "bg-white text-black font-bold shadow-sm"
                              : "border border-gray-200 bg-[#F2F5FC] hover:bg-gray-100 text-[#4A5670] hover:text-[#0B0F19]"
                          }`}
                        >
                          {pageNum}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-medium border border-gray-200 bg-[#F2F5FC] hover:bg-gray-100 text-[#0B0F19] disabled:opacity-30 disabled:pointer-events-none transition-all cursor-pointer"
                    aria-label="Next page"
                  >
                    <span>Next</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="py-20 text-center border border-dashed border-gray-200 rounded-2xl">
              <p className="text-[#4A5670]">No articles found matching "{searchQuery}".</p>
            </div>
          )}
        </div>
      </div>

      {/* Decorative Bottom Glow Elements matching the overall website design */}
      <div
        className="absolute bottom-0 left-0 right-0 mx-auto w-full max-w-[1200px] h-[4px] pointer-events-none"
        style={{
          background: "radial-gradient(50% 50% at 50% 50%, rgba(216, 231, 242, 0.07) 0%, rgba(216, 231, 242, 0) 100%)",
        }}
      />
      <div
        className="absolute -bottom-[249px] left-0 right-0 mx-auto w-[793px] h-[499px] opacity-10 pointer-events-none -rotate-13 rounded-[10px]"
        style={{
          background: "radial-gradient(50% 50% at 50% 50%, rgba(213, 219, 230, 0.7) 0%, rgba(213, 219, 230, 0) 100%)",
          zIndex: 1,
        }}
      />
      <SchedulerModal isOpen={isSchedulerOpen} onClose={() => setIsSchedulerOpen(false)} />
    </div>
  );
}
