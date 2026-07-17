import React, { useState, useEffect } from "react";
import { Testimonial, Treatment } from "../types";
import { DentalClinicDB } from "../services/db";
import { Sparkles, MessageSquare, Star, CheckCircle, PlusCircle, AlertCircle } from "lucide-react";

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);

  // Review Form States
  const [patientName, setPatientName] = useState("");
  const [treatmentId, setTreatmentId] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  
  // UI States
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const loadReviews = async () => {
    const list = await DentalClinicDB.getTestimonials();
    const treats = await DentalClinicDB.getTreatments();
    // Only display approved reviews for public
    setTestimonials(list.filter((t) => t.verified));
    setTreatments(treats);
  };

  useEffect(() => {
    loadReviews();
  }, []);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!patientName || !treatmentId || !comment) {
      setErrorMsg("Please fill in all review fields.");
      return;
    }

    if (comment.length < 15) {
      setErrorMsg("Please write a meaningful review of at least 15 characters about your clinic treatment.");
      return;
    }

    try {
      const match = treatments.find((tr) => tr.id === treatmentId);
      const treatmentName = match ? match.name : "General Checkup";

      await DentalClinicDB.addTestimonial({
        patientName,
        treatmentName,
        rating,
        comment,
      });

      setSubmitted(true);
      setPatientName("");
      setTreatmentId("");
      setRating(5);
      setComment("");
      
      // Reload list
      loadReviews();
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to log review. Try again.");
    }
  };

  return (
    <div className="space-y-12">
      
      {/* 2-Column layout: Left List / Right Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left: Reviews List (8 Columns) */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-lg font-black text-slate-900 dark:text-white tracking-tight">
              Verified SmileCare Patient Reviews
            </h3>
            <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold rounded-full">
              100% Genuine
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {testimonials.map((t) => (
              <div 
                key={t.id}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">{t.patientName}</h4>
                      <p className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-500 font-bold px-1.5 py-0.5 rounded mt-1 inline-block">
                        {t.treatmentName} Patient
                      </p>
                    </div>
                    
                    <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                      <CheckCircle className="w-3.5 h-3.5" /> Verified
                    </span>
                  </div>

                  <div className="flex gap-0.5 text-amber-500 text-xs">
                    {"★".repeat(t.rating)}
                    {"☆".repeat(5 - t.rating)}
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed italic">
                    "{t.comment}"
                  </p>
                </div>

                <p className="text-[9px] text-slate-400 pt-3 border-t border-slate-50 dark:border-slate-800/60">
                  Reviewed: {t.date}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Add Testimonial Form (4 Columns) */}
        <div className="lg:col-span-4">
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="space-y-1">
              <span className="text-[10px] font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
                <PlusCircle className="w-3.5 h-3.5" />
                Patient Feedback
              </span>
              <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
                Submit Your Review
              </h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Experienced treatment under Dr. Aryan Mehta? Share your dental recovery experience with other patients in Indore!
              </p>
            </div>

            {submitted ? (
              <div className="p-5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold rounded-xl border border-emerald-100 text-center space-y-2">
                <CheckCircle className="w-8 h-8 mx-auto text-emerald-600" />
                <p className="font-bold text-sm text-slate-800 dark:text-white">Review Registered!</p>
                <p className="text-[11px] font-medium leading-relaxed text-slate-500 dark:text-slate-400">
                  Your feedback has been securely logged. It will show live on our database once vetted by our medical clinic administrator.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-3 text-xs text-blue-600 font-bold hover:underline"
                >
                  Submit another review
                </button>
              </div>
            ) : (
              <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs font-medium">
                {errorMsg && (
                  <div className="p-2.5 bg-red-50 text-red-600 rounded-xl flex items-center gap-1.5 font-semibold">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Name */}
                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priyanshu Sharma"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Treatment Category selector */}
                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Select Dental Treatment *</label>
                  <select
                    required
                    value={treatmentId}
                    onChange={(e) => setTreatmentId(e.target.value)}
                    className="w-full bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-blue-500"
                  >
                    <option value="">Select Treatment...</option>
                    {treatments.map((tr) => (
                      <option key={tr.id} value={tr.id}>{tr.name}</option>
                    ))}
                  </select>
                </div>

                {/* Star rating selector */}
                <div className="space-y-1">
                  <label className="text-slate-400 font-bold block mb-1">Your Clinical Rating *</label>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="text-lg focus:outline-none"
                      >
                        <span className={star <= rating ? "text-amber-400" : "text-slate-300"}>★</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Commentary */}
                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Transformation Experience *</label>
                  <textarea
                    required
                    placeholder="Briefly describe your pain-free process under Dr. Aryan Mehta..."
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows={3}
                    className="w-full bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2 resize-none focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full h-10 bg-slate-900 hover:bg-slate-850 dark:bg-white dark:text-slate-950 font-bold text-xs rounded-xl shadow-sm transition-all"
                >
                  Submit Verification Review
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
