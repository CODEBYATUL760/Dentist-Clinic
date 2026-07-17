import { useState, useEffect } from "react";
import { Treatment } from "../types";
import { DentalClinicDB } from "../services/db";
import { Search, Sparkles, AlertCircle, HelpCircle, ArrowRight } from "lucide-react";

export default function PricingSection({
  onSelectTreatment,
  onBookWithTreatment,
}: {
  onSelectTreatment: (id: string) => void;
  onBookWithTreatment: (id: string) => void;
}) {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<"all" | "General" | "Cosmetic" | "Surgical" | "Pediatric" | "Orthodontic">("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function load() {
      const data = await DentalClinicDB.getTreatments();
      setTreatments(data);
    }
    load();
  }, []);

  const filtered = treatments.filter((t) => {
    const matchesCategory = categoryFilter === "all" || t.category === categoryFilter;
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.shortDesc.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-8">
      
      {/* Search & Categories bar */}
      <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 sm:p-5 rounded-2xl space-y-4">
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          
          {/* Categories */}
          <div className="flex flex-wrap gap-1">
            {[
              { id: "all", label: "All Rates" },
              { id: "General", label: "General" },
              { id: "Cosmetic", label: "Cosmetic" },
              { id: "Surgical", label: "Surgical" },
              { id: "Pediatric", label: "Pediatric" },
              { id: "Orthodontic", label: "Orthodontics" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setCategoryFilter(tab.id as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  categoryFilter === tab.id
                    ? "bg-blue-600 text-white"
                    : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:max-w-xs">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search treatments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-9 pr-3 py-2 text-xs focus:outline-none focus:border-blue-500"
            />
          </div>

        </div>
      </div>

      {/* Grid of Pricing Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((t) => (
          <div 
            key={t.id}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between h-full group hover:-translate-y-0.5"
          >
            <div className="space-y-4">
              <div className="flex justify-between items-start gap-2">
                <span className="text-[9px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded uppercase tracking-wider">
                  {t.category}
                </span>
                <span className="text-[9px] text-slate-400 font-bold">{t.duration}</span>
              </div>

              <div>
                <h4 className="text-sm font-black text-slate-900 dark:text-white tracking-tight line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {t.name}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2 mt-1 leading-relaxed">{t.shortDesc}</p>
              </div>

              {/* Price Display */}
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Estimated Fee</p>
                <p className="text-xl font-extrabold text-blue-600 dark:text-blue-400">{t.price}</p>
                <p className="text-[9px] text-slate-400 mt-0.5">Includes setup & checkup</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="pt-5 flex gap-2 border-t border-slate-50 dark:border-slate-800/60 mt-4 text-xs font-bold">
              <button
                onClick={() => onSelectTreatment(t.id)}
                className="w-1/2 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl text-slate-700 dark:text-slate-300 transition-colors"
              >
                Specs
              </button>
              <button
                onClick={() => onBookWithTreatment(t.id)}
                className="w-1/2 py-2 bg-slate-900 hover:bg-slate-850 text-white dark:bg-white dark:text-slate-950 dark:hover:bg-slate-50 rounded-xl transition-all"
              >
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Notes on Pricing */}
      <div className="bg-blue-50/50 dark:bg-slate-900 border border-blue-100 dark:border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
        <AlertCircle className="w-6 h-6 text-blue-600 shrink-0 mt-0.5 sm:mt-0" />
        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
          <strong>Important Note:</strong> Pricing details displayed are standard clinic estimations for Indore, India. Final procedural fees depend strictly on the complexity of teeth structures, bone scanning scans, lab fabrication (E-Max vs Zirconia), or orthodontic cycles. Complete precise estimates are delivered during clinical diagnostic consultation with Dr. Aryan Mehta.
        </p>
      </div>

    </div>
  );
}
