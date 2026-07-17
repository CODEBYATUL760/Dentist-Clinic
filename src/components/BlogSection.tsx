import { useState, useEffect } from "react";
import { Blog } from "../types";
import { DentalClinicDB } from "../services/db";
import { Calendar, User, Clock, ArrowLeft, BookOpen, Sparkles } from "lucide-react";

export default function BlogSection() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  useEffect(() => {
    async function load() {
      const data = await DentalClinicDB.getBlogs();
      setBlogs(data);
    }
    load();
  }, []);

  if (selectedBlog) {
    return (
      <div className="max-w-3xl mx-auto py-6 space-y-8 animate-fade-in">
        {/* Back Button */}
        <button
          onClick={() => {
            setSelectedBlog(null);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </button>

        {/* Hero Details */}
        <div className="space-y-4">
          <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-md uppercase tracking-wider">
            {selectedBlog.category}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            {selectedBlog.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400 font-medium pt-1.5 border-b border-slate-100 dark:border-slate-800 pb-5">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-blue-500" />
              By {selectedBlog.author} (Gold Medal MDS)
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-500" />
              Published {selectedBlog.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-500" />
              {selectedBlog.readTime}
            </span>
          </div>
        </div>

        {/* Article Image */}
        <div className="aspect-[21/9] rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800">
          <img 
            src={selectedBlog.image} 
            alt={selectedBlog.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Main Content Body */}
        <article className="prose prose-slate dark:prose-invert max-w-none text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-6">
          {selectedBlog.content.split("\n\n").map((block, i) => {
            if (block.startsWith("### ")) {
              return (
                <h3 key={i} className="text-xl font-bold text-slate-900 dark:text-white tracking-tight pt-3">
                  {block.replace("### ", "")}
                </h3>
              );
            }
            if (block.startsWith("#### ")) {
              return (
                <h4 key={i} className="text-base font-bold text-slate-800 dark:text-slate-200 tracking-tight pt-2">
                  {block.replace("#### ", "")}
                </h4>
              );
            }
            if (block.startsWith("|")) {
              // Simulated markdown table formatter
              const rows = block.split("\n").filter(Boolean);
              return (
                <div key={i} className="overflow-x-auto my-6 border border-slate-100 dark:border-slate-800 rounded-xl">
                  <table className="w-full border-collapse text-xs text-left">
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {rows.map((row, rowIdx) => {
                        const cols = row.split("|").map(c => c.trim()).filter(Boolean);
                        const isHeader = rowIdx === 0 || row.includes("---");
                        if (row.includes("---")) return null;
                        return (
                          <tr key={rowIdx} className={isHeader ? "bg-slate-50 dark:bg-slate-900 font-bold" : ""}>
                            {cols.map((col, colIdx) => (
                              <td key={colIdx} className="p-3 font-semibold">{col}</td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              );
            }
            return (
              <p key={i}>
                {block.split("\n").map((line, lineIdx) => {
                  if (line.startsWith("1. ") || line.startsWith("2. ") || line.startsWith("3. ") || line.startsWith("4. ")) {
                    return (
                      <span key={lineIdx} className="block pl-4 py-1 font-semibold text-slate-800 dark:text-slate-200">
                        {line}
                      </span>
                    );
                  }
                  return <span key={lineIdx}>{line}<br /></span>;
                })}
              </p>
            );
          })}
        </article>

        {/* Footer Author Bio Banner */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-5 rounded-2xl flex flex-col sm:flex-row gap-4 items-center">
          <img 
            src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=200" 
            alt="Dr. Aryan Mehta"
            className="w-16 h-16 rounded-full object-cover border-2 border-blue-500 shrink-0"
            referrerPolicy="no-referrer"
          />
          <div className="text-center sm:text-left space-y-0.5">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Written by Dr. Aryan Mehta</h4>
            <p className="text-[11px] text-slate-400">Head Dentist at SmileCare Indore. Certified prosthodontist specializing in painless implants and alignment.</p>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Blog Listing Header */}
      <div className="text-center max-w-xl mx-auto space-y-1">
        <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
          <BookOpen className="w-3.5 h-3.5" />
          SmileCare Dental Blog
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          Clinical Oral Care Guides
        </h2>
        <p className="text-xs text-slate-400">
          Stay informed with scientific, reliable articles written directly by Dr. Aryan Mehta for healthy teeth and gums.
        </p>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogs.map((blog) => (
          <div 
            key={blog.id}
            onClick={() => {
              setSelectedBlog(blog);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="group cursor-pointer bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-md hover:border-blue-200 dark:hover:border-slate-700 transition-all duration-200 flex flex-col h-full"
          >
            {/* Thumbnail */}
            <div className="aspect-[16/10] relative overflow-hidden bg-slate-100">
              <img 
                src={blog.image} 
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-blue-600/90 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md backdrop-blur-sm">
                {blog.category}
              </div>
            </div>

            {/* Content */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-blue-500" />{blog.date}</span>
                  <span>•</span>
                  <span>{blog.readTime}</span>
                </div>
                
                <h3 className="text-sm font-black text-slate-800 dark:text-white tracking-tight leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  {blog.title}
                </h3>
                
                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {blog.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                <span className="flex items-center gap-1 font-bold text-[10px] uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                  Read Article ➔
                </span>
                <span className="text-[10px] text-slate-400 font-bold">By Dr. Aryan</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
