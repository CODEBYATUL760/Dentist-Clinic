import { useState, useEffect } from "react";
import { Treatment } from "../types";
import { DentalClinicDB } from "../services/db";
import { Clock, HeartPulse, Sparkles, AlertCircle, Calendar, ShieldCheck, ChevronRight } from "lucide-react";

interface TreatmentDetailProps {
  treatmentId: string;
  onSelectTreatment: (id: string) => void;
  openBookingWithTreatment: (id: string) => void;
}

export default function TreatmentDetail({
  treatmentId,
  onSelectTreatment,
  openBookingWithTreatment,
}: TreatmentDetailProps) {
  const [treatment, setTreatment] = useState<Treatment | null>(null);
  const [allTreatments, setAllTreatments] = useState<Treatment[]>([]);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  useEffect(() => {
    async function load() {
      const t = await DentalClinicDB.getTreatmentById(treatmentId);
      const list = await DentalClinicDB.getTreatments();
      setTreatment(t || null);
      setAllTreatments(list);
      setOpenFaqIndex(null); // Reset FAQ accordion
    }
    load();
  }, [treatmentId]);

  if (!treatment) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-500 font-bold">Treatment not found.</p>
        <button 
          onClick={() => onSelectTreatment("general-checkup")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          View General Checkup
        </button>
      </div>
    );
  }

  // Find related treatments (in same category, excluding itself)
  const related = allTreatments
    .filter((t) => t.category === treatment.category && t.id !== treatment.id)
    .slice(0, 3);

  // If no related in category, find general ones
  if (related.length === 0) {
    related.push(...allTreatments.filter((t) => t.id !== treatment.id).slice(0, 3));
  }

  return (
    <div className="bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
      
      {/* 2-Column Main Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Image, Quick Specs, Symptoms, Related */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Main Treatment Image */}
          <div className="relative aspect-video sm:aspect-square rounded-2xl overflow-hidden border border-slate-100 dark:border-slate-800 shadow-sm">
            <img 
              src={treatment.image} 
              alt={treatment.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute top-4 left-4 bg-blue-600/90 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-sm">
              {treatment.category} Service
            </div>
          </div>

          {/* Key Specs Card */}
          <div className="bg-slate-50 dark:bg-slate-900 rounded-2xl p-5 border border-slate-100 dark:border-slate-800/60 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2.5">
              Treatment Specifications
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="flex gap-2.5 items-start">
                <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Duration</p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{treatment.duration}</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start">
                <HeartPulse className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Recovery Time</p>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{treatment.recoveryTime}</p>
                </div>
              </div>

              <div className="flex gap-2.5 items-start col-span-2">
                <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Estimated Price (Demo)</p>
                  <p className="text-sm font-extrabold text-blue-600 dark:text-blue-400">
                    {treatment.price}
                    <span className="text-[10px] font-medium text-slate-400 ml-1.5">(*Includes doctor consultation)</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Symptoms Indicators */}
          <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100/60 dark:border-blue-900/20 rounded-2xl p-5">
            <h3 className="text-sm font-bold text-blue-800 dark:text-blue-400 uppercase tracking-wider flex items-center gap-1.5 mb-3.5">
              <AlertCircle className="w-4.5 h-4.5" />
              Symptom Indicators
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-3">You might benefit from this treatment if you experience:</p>
            <ul className="space-y-2">
              {treatment.symptoms.map((symptom, i) => (
                <li key={i} className="flex gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                  <span className="text-blue-500 text-xs mt-0.5">●</span>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Right Column: Overview, Benefits, Procedure, FAQs, Booking CTA */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Header & Overview */}
          <div className="space-y-4">
            <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
              {treatment.name}
            </h1>
            <p className="text-base text-slate-500 dark:text-slate-400 leading-relaxed">
              {treatment.overview}
            </p>
          </div>

          {/* Benefits Section */}
          <div className="space-y-3.5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              Clinical Benefits
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {treatment.benefits.map((b, i) => (
                <div 
                  key={i} 
                  className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800/40 flex gap-2.5 items-start"
                >
                  <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 leading-tight">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Step-by-Step Procedure Timeline */}
          <div className="space-y-4">
            <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              Clinical Treatment Procedure
            </h3>
            
            <div className="relative border-l border-blue-100 dark:border-slate-800 ml-3.5 space-y-6">
              {treatment.procedure.map((p, i) => (
                <div key={i} className="relative pl-7">
                  <div className="absolute -left-3.5 top-0.5 w-7 h-7 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center border-4 border-white dark:border-slate-950">
                    {i + 1}
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-1">
                    Step {i + 1}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{p}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Treatment FAQ Accordion */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">
              Frequently Asked Questions
            </h3>
            
            <div className="space-y-2.5">
              {treatment.faqs.map((faq, i) => {
                const isOpen = openFaqIndex === i;
                return (
                  <div 
                    key={i} 
                    className="border border-slate-100 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-50/50 dark:bg-slate-900/30"
                  >
                    <button
                      onClick={() => setOpenFaqIndex(isOpen ? null : i)}
                      className="w-full text-left p-4 flex justify-between items-center hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                    >
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{faq.q}</span>
                      <span className="text-blue-500 text-lg font-bold">{isOpen ? "−" : "+"}</span>
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 bg-white dark:bg-slate-900">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Action Bar / Booking CTA */}
          <div className="p-6 bg-gradient-to-r from-blue-600 to-sky-500 rounded-2xl text-white shadow-md shadow-blue-200/40 dark:shadow-none flex flex-col sm:flex-row gap-5 items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider opacity-85">Ready for healthy gums & teeth?</p>
              <h4 className="text-lg font-black tracking-tight mt-0.5">Book {treatment.name} Now</h4>
            </div>
            <button
              onClick={() => openBookingWithTreatment(treatment.id)}
              className="px-6 py-3 bg-white text-blue-600 font-bold text-sm rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2 shadow shrink-0"
            >
              <Calendar className="w-4.5 h-4.5" />
              Book Treatment
            </button>
          </div>

        </div>

      </div>

      {/* Related Treatments Slider/Row */}
      <div className="mt-16 pt-12 border-t border-slate-100 dark:border-slate-900 space-y-6">
        <h3 className="text-lg font-black tracking-tight text-slate-900 dark:text-white">
          Other Related Treatments
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {related.map((t) => (
            <div 
              key={t.id}
              onClick={() => {
                onSelectTreatment(t.id);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="group cursor-pointer bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800/40 overflow-hidden hover:shadow-md hover:border-blue-200 transition-all duration-200"
            >
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src={t.image} 
                  alt={t.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </div>
              <div className="p-4 space-y-1.5">
                <span className="text-[9px] font-bold uppercase tracking-widest text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 px-2 py-0.5 rounded">
                  {t.category}
                </span>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white tracking-tight group-hover:text-blue-600 transition-colors">
                  {t.name}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{t.shortDesc}</p>
                <div className="pt-2.5 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400 border-t border-slate-100 dark:border-slate-800/80">
                  <span>{t.price}</span>
                  <span className="flex items-center gap-0.5 text-[10px] uppercase font-extrabold tracking-wider group-hover:translate-x-1 transition-transform">
                    Explore <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
