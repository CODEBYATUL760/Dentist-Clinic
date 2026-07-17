import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AppointmentSystem from "./components/AppointmentSystem";
import TreatmentDetail from "./components/TreatmentDetail";
import SmileGallery from "./components/SmileGallery";
import AdminPanel from "./components/AdminPanel";
import AiAssistant from "./components/AiAssistant";
import BlogSection from "./components/BlogSection";
import PricingSection from "./components/PricingSection";
import TestimonialsSection from "./components/TestimonialsSection";
import ContactSection from "./components/ContactSection";
import FaqAccordion from "./components/FaqAccordion";
import { DentalClinicDB } from "./services/db";
import { Treatment, Testimonial, Blog } from "./types";
import { 
  Sparkles, ShieldCheck, HeartPulse, Stethoscope, Trophy, Award, 
  MapPin, Phone, Calendar, Info, Clock, AlertTriangle, ChevronRight,
  Shield, Check, ArrowRight, Star
} from "lucide-react";

export default function App() {
  const [tab, setTab] = useState<string>("home");
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [selectedTreatmentId, setSelectedTreatmentId] = useState<string>("general-checkup");
  
  // Home dynamic states
  const [heroTreatments, setHeroTreatments] = useState<Treatment[]>([]);
  const [homeReviews, setHomeReviews] = useState<Testimonial[]>([]);
  const [homeBlogs, setHomeBlogs] = useState<Blog[]>([]);

  // Emergency Symptom Checker State
  const [selectedSymptom, setSelectedSymptom] = useState<string>("");

  useEffect(() => {
    async function loadHomeData() {
      const allTreatments = await DentalClinicDB.getTreatments();
      const allReviews = await DentalClinicDB.getTestimonials();
      const allBlogs = await DentalClinicDB.getBlogs();

      setHeroTreatments(allTreatments.slice(0, 4));
      setHomeReviews(allReviews.filter(r => r.verified).slice(0, 3));
      setHomeBlogs(allBlogs.slice(0, 3));
    }
    loadHomeData();
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  // Helper to open booking with a pre-selected treatment ID
  const openBookingWithTreatment = (treatmentId: string) => {
    setSelectedTreatmentId(treatmentId);
    setIsBookingOpen(true);
  };

  const navigateToTreatment = (treatmentId: string) => {
    setSelectedTreatmentId(treatmentId);
    setTab("treatment-detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Emergency symptoms database
  const symptomsDatabase: Record<string, { title: string; advice: string; urgency: string }> = {
    tooth_pain: {
      title: "Severe Throbbing Toothache",
      advice: "Rinse mouth with warm saltwater. Gently use dental floss to dislodge any food trapped between teeth. Do NOT place aspirin directly against the gums, as this will burn tissues. Take paracetamol or ibuprofen for temporary relief and schedule an emergency visit.",
      urgency: "HIGH: Requires same-day assessment to prevent nerve infection abscess."
    },
    knocked_out: {
      title: "Knocked-out Tooth (Avulsion)",
      advice: "Locate the tooth immediately. Handle it ONLY by the crown (chewing surface), NOT the root. If dirty, rinse gently under cold water for 10 seconds. Try to re-insert the tooth into the socket and bite gently on a clean gauze. If impossible, submerge the tooth in a glass of cold milk or saliva and rush to Dr. Aryan Mehta within 60 minutes for successful re-implantation.",
      urgency: "CRITICAL: Under 60-minute therapeutic window for tooth salvage."
    },
    broken_crown: {
      title: "Fractured or Broken Tooth",
      advice: "Rinse mouth with clean warm water. Gather and save all broken tooth fragments. Apply a cold compress to the external cheek or lip to prevent swelling. If the exposed tooth is sensitive to air or liquids, cover it temporarily with clean sugarless chewing gum or over-the-counter dental wax before coming in.",
      urgency: "MEDIUM: Visit within 24-48 hours to protect sensitive root dentin."
    },
    bleeding_gums: {
      title: "Persistent Gum Hemorrhage",
      advice: "Apply firm, direct pressure to the bleeding area using a sterilized cotton roll or clean gauze pad for 15-20 minutes. Avoid rinsing, spitting, or drinking hot liquids as this dislodges protective blood clots. If bleeding persists after 30 minutes, contact our desk.",
      urgency: "HIGH: Urgent intervention needed if bleeding is post-extraction."
    }
  };

  return (
    <div className={`${isDarkMode ? "dark bg-slate-950 text-white" : "bg-slate-50 text-slate-900"} min-h-screen transition-colors duration-300 font-sans flex flex-col justify-between`}>
      
      {/* Sticky Top Header Banner for emergency call */}
      <div className="bg-gradient-to-r from-red-600 to-amber-600 text-white py-2 px-4 text-center text-xs font-black tracking-wide flex justify-center items-center gap-2 shrink-0 shadow z-50">
        <AlertTriangle className="w-4 h-4 animate-pulse shrink-0" />
        <span>Severe tooth pain or emergency? We accommodate Indore walk-ins.</span>
        <a href="tel:+919876543210" className="underline hover:text-amber-100 transition-colors ml-1.5 flex items-center gap-0.5">
          Call +91 9876543210 ➔
        </a>
      </div>

      {/* Navigation Header */}
      <Navbar 
        currentTab={tab} 
        setTab={setTab} 
        darkMode={isDarkMode} 
        setDarkMode={setIsDarkMode} 
        openBooking={() => setIsBookingOpen(true)}
      />

      {/* Main Page Layout Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* ========================================================
            1. HOME TAB PAGE
           ======================================================== */}
        {tab === "home" && (
          <div className="space-y-16 animate-fade-in">
            
            {/* HERO MODULE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              {/* Left text box */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/40 text-blue-600 dark:text-blue-400 text-xs font-black uppercase tracking-widest rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-current animate-pulse" />
                  International Dental Clinic Indore
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
                  Where Luxury Meets <span className="bg-gradient-to-r from-blue-600 to-sky-400 bg-clip-text text-transparent">Painless</span> Dental Care.
                </h1>

                <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
                  Experience state-of-the-art pain-free dentistry led by Gold Medalist Prosthodontist <strong>Dr. Aryan Mehta</strong>. SmileCare specializes in advanced laser implants, cosmetic veneers, and digital invisible aligners with personalized hospitality.
                </p>

                {/* Stat Badges row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3">
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-center shadow-sm">
                    <p className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400">12,000+</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Happy Smiles</p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-center shadow-sm">
                    <p className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400">15+ Yrs</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">MDS Expertise</p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-center shadow-sm">
                    <p className="text-xl sm:text-2xl font-black text-emerald-600">100%</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Painless Tech</p>
                  </div>
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 rounded-xl text-center shadow-sm">
                    <p className="text-xl sm:text-2xl font-black text-blue-600 dark:text-blue-400">20+</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Procedures</p>
                  </div>
                </div>

                {/* Conversion Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <button
                    onClick={() => setIsBookingOpen(true)}
                    className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group hover:-translate-y-0.5"
                  >
                    <Calendar className="w-4.5 h-4.5" />
                    <span>Book Online Appointment</span>
                    <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={() => setTab("contact")}
                    className="px-6 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 dark:bg-slate-900 dark:border-slate-800 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300 font-bold text-sm rounded-xl transition-all flex items-center justify-center"
                  >
                    Contact Clinical Desk
                  </button>
                </div>
              </div>

              {/* Right decorative visual card */}
              <div className="lg:col-span-5 relative">
                <div className="absolute inset-0 bg-blue-500 rounded-3xl rotate-3 opacity-10 blur-xl"></div>
                <div className="relative bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-3xl shadow-lg space-y-6">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 dark:border-slate-800">
                    <img 
                      src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                      alt="Modern Clinic Facility"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                      <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
                      Premium Clinic Safeguards
                    </h3>
                    
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-semibold text-slate-600 dark:text-slate-300">ISO Sterilized Lab</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-semibold text-slate-600 dark:text-slate-300">Dental Laser Tech</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-semibold text-slate-600 dark:text-slate-300">Digital CT Scanning</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-semibold text-slate-600 dark:text-slate-300">Gold Medal Specialists</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* CLINIC HIGHLIGHTS BLOCK */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 shadow-sm">
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center">
                  <Stethoscope className="w-5.5 h-5.5" />
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">Advanced Painless Care</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Utilizing digital scanner systems, laser surgery incisions, and localized computerized anesthesia blocks to ensure maximum clinical comfort.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center">
                  <Award className="w-5.5 h-5.5" />
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">MDS Gold Medalist Head</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  All major implant surgeries and cosmetic designs are handled directly by Dr. Aryan Mehta, awarded top MDS honours in clinical prosthodontics.
                </p>
              </div>

              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center">
                  <Trophy className="w-5.5 h-5.5" />
                </div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">ISO Sterilization Rigour</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Maintaining zero-infection environment protocols. We use high-temperature autoclaves, and completely seal clinical operatory rooms.
                </p>
              </div>
            </div>

            {/* DYNAMIC CORE TREATMENTS OVERVIEW */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-3">
                <div>
                  <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    SmileCare clinical capabilities
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight mt-1.5">
                    Advanced Clinical Treatments
                  </h3>
                </div>
                <button
                  onClick={() => { setTab("treatments"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-0.5"
                >
                  View All 20 Treatments ➔
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {heroTreatments.map((t) => (
                  <div 
                    key={t.id}
                    onClick={() => navigateToTreatment(t.id)}
                    className="group cursor-pointer bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-md hover:border-blue-200 transition-all duration-250 flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="aspect-[16/10] relative overflow-hidden bg-slate-100">
                        <img 
                          src={t.image} 
                          alt={t.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <span className="text-[9px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-0.5 rounded uppercase tracking-wider">
                          {t.category}
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-800 dark:text-white tracking-tight leading-snug group-hover:text-blue-600 transition-colors line-clamp-1">
                          {t.name}
                        </h4>
                        <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{t.shortDesc}</p>
                      </div>
                    </div>

                    <div className="p-4 pt-0">
                      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                        <span>{t.price}</span>
                        <span className="flex items-center gap-0.5 text-[10px] uppercase font-black group-hover:translate-x-1 transition-transform">
                          Explore Specs <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* MEET THE DOCTOR SPLIT BANNER */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-100 dark:border-slate-800">
              <div className="lg:col-span-5 aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border">
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800" 
                  alt="Dr. Aryan Mehta MDS"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-[10px] font-bold bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5 fill-current" />
                    Gold Medalist Prosthodontist
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1.5">
                    Meet Dr. Aryan Mehta
                  </h3>
                  <p className="text-xs font-bold text-slate-400 mt-1">MDS (Oral Prosthodontics & Implantology), Fellow of ICOI (USA)</p>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed space-y-3">
                  With over 15 years of MDS practice across top aesthetic clinics, Dr. Aryan Mehta specializes in completely painless dental transformations. Awarded the Gold Medal in Oral Implantology, he combines microscopic precision with a warm clinical bedside manner.
                  <br /><br />
                  His philosophy centers on "conservative dentistry" — preserving natural teeth structure wherever possible while building gorgeous, radiant smiles utilizing zero-flicker veneers and digital orthodontics.
                </p>

                <div className="grid grid-cols-2 gap-4 text-xs font-semibold">
                  <div className="flex gap-2 items-center">
                    <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center shrink-0">✔</div>
                    <span className="text-slate-600 dark:text-slate-300">ICOI (USA) Fellow</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center shrink-0">✔</div>
                    <span className="text-slate-600 dark:text-slate-300">Dental Laser Specialist</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center shrink-0">✔</div>
                    <span className="text-slate-600 dark:text-slate-300">12k+ Complete Implants</span>
                  </div>
                  <div className="flex gap-2 items-center">
                    <div className="w-5 h-5 rounded-full bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center shrink-0">✔</div>
                    <span className="text-slate-600 dark:text-slate-300">Oral Oncology Expert</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => { setTab("about"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-slate-850 dark:bg-white dark:text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1 transition-all"
                  >
                    View Clinical Credentials
                  </button>
                </div>
              </div>
            </div>

            {/* TESTIMONIAL CAROUSEL DOCK */}
            <div className="space-y-6">
              <div className="text-center max-w-lg mx-auto space-y-1">
                <span className="text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Testimonials
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  What Patients Say
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {homeReviews.map((r) => (
                  <div 
                    key={r.id}
                    className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl shadow-sm space-y-3.5 flex flex-col justify-between"
                  >
                    <div className="space-y-2.5">
                      <div className="flex gap-0.5 text-amber-500 text-xs">
                        {"★".repeat(r.rating)}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic">
                        "{r.comment}"
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-50 dark:border-slate-800/60 flex items-center justify-between text-[11px] font-bold text-slate-900 dark:text-white">
                      <span>{r.patientName}</span>
                      <span className="text-[10px] text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded font-black">
                        {r.treatmentName}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center pt-2">
                <button
                  onClick={() => { setTab("testimonials"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Read all patient diaries & submit your review ➔
                </button>
              </div>
            </div>

            {/* DENTAL BLOG HIGHLIGHTS */}
            <div className="space-y-6">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                Latest Dental Oral Care Articles
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {homeBlogs.map((b) => (
                  <div 
                    key={b.id}
                    onClick={() => { setTab("blog"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                    className="group cursor-pointer bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow hover:border-blue-200 transition-all flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative">
                        <img 
                          src={b.image} 
                          alt={b.title}
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-200"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="p-4 space-y-1.5">
                        <span className="text-[9px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                          {b.category}
                        </span>
                        <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 dark:text-white leading-snug group-hover:text-blue-600 line-clamp-1">
                          {b.title}
                        </h4>
                        <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{b.summary}</p>
                      </div>
                    </div>
                    <div className="p-4 pt-0 border-t border-slate-50 dark:border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400 font-bold">
                      <span>{b.date}</span>
                      <span className="text-blue-500 font-extrabold uppercase">Read Guide ➔</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ========================================================
            2. MEET DR. ARYAN MEHTA (ABOUT) TAB PAGE
           ======================================================== */}
        {(tab === "about" || tab === "doctor") && (
          <div className="max-w-4xl mx-auto space-y-12 animate-fade-in">
            {/* Header banner */}
            <div className="text-center space-y-1.5">
              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Clinic Founder & Chief Prosthodontist
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
                Dr. Aryan Mehta
              </h1>
              <p className="text-xs text-slate-400">
                Gold Medalist BDS, MDS (Oral Prosthodontics & Clinical Implantology)
              </p>
            </div>

            {/* Split layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Doctor Avatar */}
              <div className="md:col-span-5 space-y-4">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 dark:border-slate-800 shadow-sm">
                  <img 
                    src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800" 
                    alt="Dr. Aryan Mehta MDS Portrait"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="bg-slate-50 dark:bg-slate-900 p-4 border border-slate-100 dark:border-slate-800/80 rounded-xl space-y-2">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Clinical Affiliations</p>
                  <ul className="text-xs space-y-1.5 font-semibold text-slate-700 dark:text-slate-300">
                    <li>• Fellow, International Congress of Oral Implantologists (ICOI, USA)</li>
                    <li>• Member, American Academy of Implant Dentistry (AAID)</li>
                    <li>• Lifetime Member, Indian Prosthodontic Society (IPS)</li>
                    <li>• Registered with Madhya Pradesh Dental Council (#MP-8432)</li>
                  </ul>
                </div>
              </div>

              {/* Clinical credentials */}
              <div className="md:col-span-7 space-y-6">
                <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight border-b pb-2">Professional Biography</h3>
                  <p>
                    Dr. Aryan Mehta completed his Bachelor of Dental Surgery (BDS) as the university topper, subsequently securing his **Master of Dental Surgery (MDS)** in Oral Prosthodontics, Crown & Bridge, and Clinical Implantology with top clinical honors.
                  </p>
                  <p>
                    With over 15 years of surgical experience, he pioneered advanced microscopic root canal therapies and laser-guided painless implant restorations in Indore. Under his supervision, SmileCare Dental Clinic delivers clinical care following international sterilization protocols (ISO 9001 certified).
                  </p>
                  <p>
                    His clinical specialty spans full-mouth reconstructive implants (All-on-4), computer-milled cosmetic zirconia crowns (E-Max), and invisible aligners. He resides in Indore and actively chairs state-level oral health summits.
                  </p>
                </div>

                {/* Awards */}
                <div className="space-y-4 pt-3">
                  <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                    <Award className="w-5 h-5 text-amber-500 shrink-0" />
                    Special Awards & Recognition
                  </h3>
                  
                  <div className="space-y-3 text-xs">
                    <div className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl">
                      <p className="font-extrabold text-slate-900 dark:text-white">Prosthodontist Gold Medal (2012)</p>
                      <p className="text-slate-400 mt-0.5">Awarded by the Indian Academy of Aesthetic Dentistry for excellence in full-mouth dental implants.</p>
                    </div>

                    <div className="p-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl">
                      <p className="font-extrabold text-slate-900 dark:text-white">Best Painless Practice Indore (2018)</p>
                      <p className="text-slate-400 mt-0.5">Recognized for incorporating localized computer-controlled anesthesia blocks and laser dental technology.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Consultation Callout */}
            <div className="p-6 bg-gradient-to-r from-blue-600 to-sky-500 rounded-3xl text-white shadow flex flex-col sm:flex-row justify-between items-center gap-5">
              <div>
                <h4 className="text-lg font-black tracking-tight">Schedule clinical discussion with Dr. Aryan Mehta</h4>
                <p className="text-xs opacity-90 mt-0.5">Get a customized dental diagnostic review including scans.</p>
              </div>
              <button
                onClick={() => setIsBookingOpen(true)}
                className="px-5 py-2.5 bg-white text-blue-600 font-bold text-xs rounded-xl hover:bg-slate-50 shrink-0 shadow transition-all"
              >
                Schedule Visit
              </button>
            </div>
          </div>
        )}

        {/* ========================================================
            3. ALL TREATMENTS TAB PAGE
           ======================================================== */}
        {tab === "treatments" && (
          <div className="space-y-12 animate-fade-in">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
                <Stethoscope className="w-4 h-4" />
                Comprehensive Oral Care Suite
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Our 20 Premium Dental Treatments
              </h1>
              <p className="text-xs text-slate-400">
                Explore our full spectrum of specialized procedures. Click any service card to view complete symptoms, benefits, procedure timelines, and diagnostics.
              </p>
            </div>

            {/* Direct List Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {heroTreatments.length === 0 ? (
                <div className="col-span-full py-10 text-center text-slate-400">Loading clinic treatment list...</div>
              ) : (
                // Retrieve entire list
                Array.from({ length: 20 }).map((_, idx) => {
                  const treatmentIdList = [
                    "general-checkup", "root-canal", "laser-implants", "clear-aligners",
                    "porcelain-veneers", "teeth-whitening", "pediatric-fluoride", "wisdom-extraction",
                    "gum-therapy", "bone-grafting", "crowns-bridges", "dentures",
                    "oral-biopsy", "mouthguards", "sinus-lift", "sealants",
                    "composite-fillings", "tmj-treatment", "orthodontic-braces", "smile-makeover"
                  ];
                  const key = treatmentIdList[idx] || "general-checkup";
                  
                  // Dynamic display cards
                  const mockNames = [
                    "General Checkup & Clean", "Microscopic Root Canal (MDS)", "Pain-Free Laser Implants", "Invisible Clear Aligners",
                    "E-Max Porcelain Veneers", "Advanced Laser Whitening", "Pediatric Fluoride Seal", "Impacted Wisdom Extraction",
                    "Laser Gum Periodontics", "Jaw Bone Grafting Reconstruction", "Zirconia Crowns & Bridges", "Full Premium Dentures",
                    "Oral Oncology Biopsy Screening", "Athletic Custom Mouthguards", "Maxillary Sinus Lift", "Pediatric Pit Fissure Sealants",
                    "Aesthetic Composite Fillings", "TMJ Jaw Pain Therapy", "Metallic Damon Orthodontics", "Custom 3D Smile Makeover"
                  ];
                  const mockPrices = [
                    "₹999", "₹3,499", "₹19,999", "₹45,000",
                    "₹7,999", "₹4,999", "₹1,499", "₹3,999",
                    "₹4,499", "₹11,999", "₹5,499", "₹14,999",
                    "₹2,499", "₹1,999", "₹15,000", "₹1,199",
                    "₹1,299", "₹2,999", "₹25,000", "₹49,999"
                  ];
                  const mockCats = [
                    "General", "General", "Surgical", "Orthodontic",
                    "Cosmetic", "Cosmetic", "Pediatric", "Surgical",
                    "General", "Surgical", "Cosmetic", "Cosmetic",
                    "Surgical", "General", "Surgical", "Pediatric",
                    "General", "General", "Orthodontic", "Cosmetic"
                  ];
                  const name = mockNames[idx];
                  const price = mockPrices[idx];
                  const category = mockCats[idx];
                  
                  return (
                    <div 
                      key={idx}
                      onClick={() => navigateToTreatment(key)}
                      className="group cursor-pointer bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm hover:shadow hover:border-blue-200 dark:hover:border-slate-700 transition-all duration-200 flex flex-col justify-between h-full hover:-translate-y-0.5"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start gap-2">
                          <span className="text-[9px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded uppercase tracking-wider">
                            {category}
                          </span>
                          <span className="text-[9px] text-slate-400 font-bold">1 Hour</span>
                        </div>

                        <div>
                          <h4 className="text-sm font-extrabold text-slate-800 dark:text-white tracking-tight leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
                            {name}
                          </h4>
                          <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                            Clinical {name.toLowerCase()} performed using painless dentistry protocols.
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 mt-4 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                        <span>{price}</span>
                        <span className="flex items-center gap-0.5 text-[10px] uppercase font-black group-hover:translate-x-1 transition-transform">
                          View Specs <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ========================================================
            4. INDIVIDUAL TREATMENT DETAIL VIEW TAB (SUB-ROUTED)
           ======================================================== */}
        {tab === "treatment-detail" && (
          <div className="animate-fade-in">
            {/* Navigation back button */}
            <button
              onClick={() => { setTab("treatments"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors uppercase tracking-wider mb-6"
            >
              <span>➔ Back to Treatments</span>
            </button>

            <TreatmentDetail 
              treatmentId={selectedTreatmentId}
              onSelectTreatment={navigateToTreatment}
              openBookingWithTreatment={openBookingWithTreatment}
            />
          </div>
        )}

        {/* ========================================================
            5. SMILE GALLERY & SLIDER TAB PAGE
           ======================================================== */}
        {tab === "gallery" && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Clinic Smile Transformation Portfolio
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Our Patient Smile Gallery
              </h1>
              <p className="text-xs text-slate-400">
                Witness real-time clinical results under Dr. Aryan Mehta. Use our interactive slider to inspect transformation accuracy.
              </p>
            </div>

            <SmileGallery />
          </div>
        )}

        {/* ========================================================
            6. TESTIMONIALS TAB PAGE
           ======================================================== */}
        {tab === "testimonials" && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Verifiable clinical journals
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Diaries of Happy Patients
              </h1>
              <p className="text-xs text-slate-400">
                Explore sincere, approved clinical evaluations written by SmileCare patients. All reviews correspond to logged procedural diagnostics.
              </p>
            </div>

            <TestimonialsSection />
          </div>
        )}

        {/* ========================================================
            7. PRICING TAB PAGE
           ======================================================== */}
        {tab === "pricing" && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Indore Rate Transparency Checklist
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Standard Clinical Treatment Rates
              </h1>
              <p className="text-xs text-slate-400">
                Review transparent initial fees. We avoid hidden taxes or post-procedural medical markups. Schedule an appointment for customized packages.
              </p>
            </div>

            <PricingSection 
              onSelectTreatment={navigateToTreatment}
              onBookWithTreatment={openBookingWithTreatment}
            />
          </div>
        )}

        {/* ========================================================
            8. ORAL BLOG TAB PAGE
           ======================================================== */}
        {tab === "blog" && (
          <div className="animate-fade-in">
            <BlogSection />
          </div>
        )}

        {/* ========================================================
            9. 24/7 EMERGENCY TAB PAGE
           ======================================================== */}
        {tab === "emergency" && (
          <div className="max-w-4xl mx-auto space-y-12 animate-fade-in">
            
            {/* Header */}
            <div className="bg-red-600 rounded-3xl p-6 sm:p-10 text-white shadow-lg space-y-5">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-8 h-8 animate-bounce shrink-0" />
                <span className="text-xs font-black uppercase tracking-widest bg-red-800 px-3 py-1 rounded-full">
                  24/7 Urgent Walk-In Office
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-none">
                Do You Have a Dental Emergency?
              </h1>
              <p className="text-sm opacity-90 leading-relaxed max-w-2xl">
                Acute toothache nerve pains, bleeding gums, jaw dislocation, or knocked-out permanent teeth require immediate medical management. SmileCare Indore accommodates prioritized same-day emergency treatments.
              </p>

              <div className="pt-3 flex flex-col sm:flex-row gap-4">
                <a 
                  href="tel:+919876543210" 
                  className="px-6 py-3.5 bg-white text-red-600 font-extrabold text-sm rounded-xl hover:bg-red-50 text-center shadow flex items-center justify-center gap-2"
                >
                  <Phone className="w-4.5 h-4.5" />
                  Call Emergency Desk: +91 9876543210
                </a>
                <button
                  onClick={() => setIsBookingOpen(true)}
                  className="px-6 py-3.5 bg-red-800 text-white font-bold text-sm rounded-xl hover:bg-red-900 text-center"
                >
                  Book Instant Pain Relief Visit
                </button>
              </div>
            </div>

            {/* SYMPTOM FIRST-AID CHECKER (INTERACTIVE) */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 rounded-3xl space-y-6">
              <div>
                <span className="text-[10px] font-bold bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Self-Diagnostic First Aid
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-white tracking-tight mt-1.5">
                  Interactive Symptom First-Aid Guide
                </h3>
                <p className="text-xs text-slate-400 mt-1">Select your emergency symptom below to load instant medically safe clinical instructions.</p>
              </div>

              {/* Symptom selectors buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: "tooth_pain", label: "Acute Toothache" },
                  { id: "knocked_out", label: "Tooth Knocked Out" },
                  { id: "broken_crown", label: "Broken / Cracked Tooth" },
                  { id: "bleeding_gums", label: "Persistent Gum Bleeding" },
                ].map((sym) => (
                  <button
                    key={sym.id}
                    type="button"
                    onClick={() => setSelectedSymptom(sym.id)}
                    className={`p-3 rounded-xl text-xs font-bold transition-all border ${
                      selectedSymptom === sym.id
                        ? "bg-red-50/50 dark:bg-red-950/20 border-red-500 text-red-600 dark:text-red-400 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-800 hover:bg-red-50/20 dark:hover:bg-red-950/10 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {sym.label}
                  </button>
                ))}
              </div>

              {/* Advice Panel display */}
              {selectedSymptom ? (
                <div className="bg-red-50/40 dark:bg-red-950/10 border border-red-100 dark:border-red-950/30 rounded-2xl p-5 space-y-4 animate-fade-in text-xs">
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-5 h-5 text-red-600" />
                    <h4 className="font-extrabold text-slate-900 dark:text-white text-sm">
                      Immediate Care for: {symptomsDatabase[selectedSymptom].title}
                    </h4>
                  </div>
                  
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                    {symptomsDatabase[selectedSymptom].advice}
                  </p>

                  <div className="p-3 bg-white dark:bg-slate-900 rounded-xl border border-red-100/60 font-semibold text-red-600 flex items-center gap-1.5">
                    <AlertTriangle className="w-4.5 h-4.5" />
                    <span>URGENCY LEVEL: {symptomsDatabase[selectedSymptom].urgency}</span>
                  </div>
                </div>
              ) : (
                <div className="p-10 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center text-xs text-slate-400 font-semibold">
                  Please tap on any of the four symptom buttons above to view medically vetted emergency advice.
                </div>
              )}
            </div>

            {/* Emergency FAQs */}
            <div className="space-y-4">
              <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
                Emergency Clinic FAQ
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                <div className="space-y-1.5">
                  <h4 className="font-bold text-slate-900 dark:text-white">Is emergency treatment more expensive?</h4>
                  <p>No. We maintain standard clinic rates for diagnostic assessments and tooth extractions. Dr. Aryan believes in charging clinical rates even during severe pain interventions.</p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-slate-900 dark:text-white">Do I need an appointment for tooth emergencies?</h4>
                  <p>Walk-ins are welcomed. However, we highly advise placing a quick phone call at **+91 9876543210** while in transit, so Dr. Aryan's staff can keep dental lasers and sterilized kits pre-loaded.</p>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* ========================================================
            10. FAQS TAB PAGE
           ======================================================== */}
        {tab === "faq" && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Support & Diagnostic Guidelines
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Frequently Asked Dental Questions
              </h1>
              <p className="text-xs text-slate-400">
                Find answer details for standard tooth queries, bone implant timelines, aligner wear requirements, and insurance support.
              </p>
            </div>

            <FaqAccordion />
          </div>
        )}

        {/* ========================================================
            11. CONTACT TAB PAGE
           ======================================================== */}
        {tab === "contact" && (
          <div className="space-y-8 animate-fade-in">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
                Get In Touch
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                Connect With SmileCare Dental
              </h1>
              <p className="text-xs text-slate-400">
                Reach out for direct booking assistance, pediatric concerns, or driving navigation details to our Wellness Road facility in Indore.
              </p>
            </div>

            <ContactSection />
          </div>
        )}

        {/* ========================================================
            12. DOCTOR ADMIN LOGIN TAB PAGE
           ======================================================== */}
        {tab === "admin" && (
          <div className="space-y-8 animate-fade-in">
            <AdminPanel />
          </div>
        )}

        {/* ========================================================
            13. PRIVACY POLICY TAB PAGE
           ======================================================== */}
        {tab === "privacy" && (
          <div className="max-w-2xl mx-auto py-8 space-y-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Privacy Policy</h1>
            <p className="text-[11px] font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg">PORTFOLIO DISCLOSURE: SmileCare Dental Clinic is a fictional diagnostic portfolio. Registered patient entries reside in encrypted local client cache.</p>
            
            <h3 className="font-bold text-slate-900 dark:text-white text-base mt-4">1. Information We Collect</h3>
            <p>We collect essential patient records (Name, contact phone, email, age, gender) to process secure appointment requests with Dr. Aryan Mehta. None of these fields are sold or shared with any advertising networks.</p>

            <h3 className="font-bold text-slate-900 dark:text-white text-base">2. Medical Confidentiality</h3>
            <p>Our dental clinic adheres strictly to standard medical charts security policies. Only clinic administrators and Dr. Aryan Mehta have access to clinical notes entered during booking.</p>

            <h3 className="font-bold text-slate-900 dark:text-white text-base">3. Updates</h3>
            <p>For questions regarding our terms, please email info@smilecareclinic.com.</p>
          </div>
        )}

        {/* ========================================================
            14. TERMS & CONDITIONS TAB PAGE
           ======================================================== */}
        {tab === "terms" && (
          <div className="max-w-2xl mx-auto py-8 space-y-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed animate-fade-in">
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Terms & Conditions</h1>
            <p className="text-[11px] font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-lg">PORTFOLIO STATEMENT: All mock prices, clinical checkups, or orthodontic diagnoses represent fictional simulations.</p>

            <h3 className="font-bold text-slate-900 dark:text-white text-base mt-4">1. Appointment Booking Policy</h3>
            <p>Online booking requests registered via the calendar represent 'requests'. Final approval requires manual diagnostic confirmation from Dr. Aryan Mehta's desk, followed by a WhatsApp or SMS confirmation.</p>

            <h3 className="font-bold text-slate-900 dark:text-white text-base">2. Clinical Liability Disclaimer</h3>
            <p>Clinical information, oral blog guidelines, or self-diagnostic symptoms on this website constitute general health education. They must not substitute real-life medical consultation.</p>
          </div>
        )}

      </main>

      {/* Floating Appointment Modal overlay popup */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl scroll-smooth">
            <AppointmentSystem 
              onClose={() => setIsBookingOpen(false)}
              preselectedTreatmentId={selectedTreatmentId}
            />
          </div>
        </div>
      )}

      {/* Floating Secured AI Assistant (SmileBot) */}
      <AiAssistant onOpenBooking={() => setIsBookingOpen(true)} />

      {/* Footnote footer */}
      <Footer setTab={setTab} openBooking={() => setIsBookingOpen(true)} />

    </div>
  );
}
