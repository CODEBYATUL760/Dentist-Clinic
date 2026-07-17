import React, { useState, useEffect, useRef } from "react";
import { GalleryItem } from "../types";
import { DentalClinicDB } from "../services/db";
import { Camera, Image as ImageIcon, Eye, Info, Sparkles } from "lucide-react";

export default function SmileGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [filter, setFilter] = useState<"all" | "clinic" | "equipment" | "before_after">("all");
  
  // Before/After interactive slider state (percentage from left)
  const [sliderPos, setSliderPos] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      const data = await DentalClinicDB.getGallery();
      setItems(data);
    }
    load();
  }, []);

  const filteredItems = items.filter(
    (item) => filter === "all" || item.category === filter
  );

  // Before/After comparison logic
  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (e.buttons === 1 || isDragging.current) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
      
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-1.5 justify-center mb-10 border-b border-slate-100 dark:border-slate-800 pb-5">
        {[
          { id: "all", label: "All Photos" },
          { id: "clinic", label: "Clinic Interiors" },
          { id: "equipment", label: "Modern Equipment" },
          { id: "before_after", label: "Before & After Makeovers" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id as any)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filter === tab.id
                ? "bg-blue-600 text-white shadow shadow-blue-100 dark:shadow-none"
                : "bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* BEFORE / AFTER HIGHLIGHT SECTION (Always display at top for interactive wow factor if showing all or before_after) */}
      {(filter === "all" || filter === "before_after") && (
        <div className="max-w-4xl mx-auto mb-16 space-y-6">
          <div className="text-center space-y-1">
            <span className="text-[10px] font-bold bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-current" />
              Interactive Transformation Slider
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Dr. Aryan Mehta's Smile Restorations
            </h3>
            <p className="text-xs text-slate-400 max-w-lg mx-auto">
              Drag the blue slider bar left and right to inspect the seamless veneer and whitening transformations. (Demo Case)
            </p>
          </div>

          {/* Interactive Slider Container */}
          <div 
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => { isDragging.current = true; }}
            onMouseUp={() => { isDragging.current = false; }}
            onMouseLeave={() => { isDragging.current = false; }}
            className="relative aspect-[4/3] max-h-[480px] rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 select-none shadow-lg cursor-ew-resize mx-auto w-full max-w-2xl bg-slate-900"
          >
            {/* AFTER IMAGE (Background) */}
            <img 
              src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800" 
              alt="After Dental Treatment"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              referrerPolicy="no-referrer"
            />
            <div className="absolute right-4 bottom-4 bg-emerald-600/90 text-white font-extrabold text-[10px] tracking-widest px-3 py-1 rounded shadow backdrop-blur-sm pointer-events-none uppercase">
              AFTER TREATMENT
            </div>

            {/* BEFORE IMAGE (Foreground, clipped based on slider pos) */}
            <div 
              className="absolute inset-y-0 left-0 overflow-hidden pointer-events-none"
              style={{ width: `${sliderPos}%` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&q=80&w=800" 
                alt="Before Dental Treatment"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none max-w-none"
                style={{ width: containerRef.current?.getBoundingClientRect().width || "600px" }}
                referrerPolicy="no-referrer"
              />
              <div className="absolute left-4 bottom-4 bg-slate-800/90 text-white font-extrabold text-[10px] tracking-widest px-3 py-1 rounded shadow backdrop-blur-sm pointer-events-none uppercase">
                BEFORE TREATMENT
              </div>
            </div>

            {/* SLIDER HANDLE / SEPARATOR BAR */}
            <div 
              className="absolute inset-y-0 w-1 bg-blue-500 cursor-ew-resize flex items-center justify-center pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center border-2 border-white -translate-x-3.5 shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 15L12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9" />
                </svg>
              </div>
            </div>
          </div>

          <div className="p-3 bg-amber-500/5 text-amber-500/90 rounded-xl text-center text-[10px] font-bold border border-amber-500/10 flex items-center justify-center gap-1.5 max-w-xl mx-auto">
            <Info className="w-4 h-4 shrink-0" />
            <span>PORTFOLIO NOTICE: All clinical cases are pre-vetted mock dental portfolios for clinical demo presentation.</span>
          </div>
        </div>
      )}

      {/* Grid of Other Gallery Photos */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div 
            key={item.id}
            className="group bg-slate-50 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800/60 hover:shadow-lg transition-all duration-300"
          >
            {/* Gallery Image */}
            <div className="aspect-[4/3] relative overflow-hidden bg-slate-100">
              <img 
                src={item.image} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-slate-900/85 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded backdrop-blur-sm">
                {item.category.replace("_", " ")}
              </div>
            </div>

            {/* Caption */}
            <div className="p-4 space-y-1">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white tracking-tight">
                {item.title}
              </h4>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
