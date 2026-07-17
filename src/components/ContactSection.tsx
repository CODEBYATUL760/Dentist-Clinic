import React, { useState } from "react";
import { DentalClinicDB } from "../services/db";
import { Phone, Mail, MapPin, Clock, ShieldCheck, CheckCircle, Send, AlertCircle } from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!name || !phone || !email || !subject || !message) {
      setErrorMsg("Please fill in all requested fields.");
      return;
    }

    setSubmitting(true);
    try {
      await DentalClinicDB.createContactMessage({
        name,
        phone,
        email,
        subject,
        message,
      });

      setSuccess(true);
      setName("");
      setPhone("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to dispatch your inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-12 bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300">
      
      {/* 3-Column Quick Contact Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Phone */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Call Doctor Directly</h4>
            <a href="tel:+919876543210" className="text-sm font-extrabold text-slate-900 dark:text-white mt-1 block hover:text-blue-600 transition-colors">
              +91 9876543210
            </a>
            <p className="text-[11px] text-slate-400 mt-1">Mon – Sat: 9:00 AM – 8:00 PM</p>
          </div>
        </div>

        {/* Card 2: Email */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Dental Office</h4>
            <a href="mailto:info@smilecareclinic.com" className="text-sm font-extrabold text-slate-900 dark:text-white mt-1 block hover:text-blue-600 transition-colors">
              info@smilecareclinic.com
            </a>
            <p className="text-[11px] text-slate-400 mt-1">Expect clinical reply within 24 hours.</p>
          </div>
        </div>

        {/* Card 3: Address */}
        <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-slate-800 text-blue-600 flex items-center justify-center shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clinic Location</h4>
            <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">
              123 Wellness Road, Indore, India
            </p>
            <p className="text-[11px] text-slate-400 mt-1">Madhya Pradesh - 452001</p>
          </div>
        </div>
      </div>

      {/* 2-Column Details: Left Form / Right Map & Details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Form: Inquiry Form (7 Columns) */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-8 rounded-2xl shadow-sm space-y-6">
          <div>
            <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
              Inquire About Treatments & Bookings
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Have clinical questions or custom requests? Dispatch them directly to Dr. Aryan Mehta's desk.
            </p>
          </div>

          {success ? (
            <div className="p-6 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold rounded-xl border border-emerald-100 text-center space-y-3">
              <CheckCircle className="w-10 h-10 mx-auto text-emerald-600" />
              <h4 className="font-bold text-base text-slate-800 dark:text-white">Message Dispatched!</h4>
              <p className="text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                Thank you for contacting SmileCare Dental Clinic. A clinical representative will review your inquiry and follow up shortly via email or phone.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="text-xs text-blue-600 font-bold hover:underline"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="space-y-4 text-xs font-medium">
              {errorMsg && (
                <div className="p-3 bg-red-50 text-red-600 rounded-xl flex items-center gap-1.5 font-semibold">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Priyanshu Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Your Contact Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765-43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Your Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="name@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-blue-500"
                  />
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <label className="text-slate-400 font-bold">Message Subject *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Invisible Aligner Pricing query"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1">
                <label className="text-slate-400 font-bold">Message Body *</label>
                <textarea
                  required
                  placeholder="Type your medical/procedural queries or schedule requests..."
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 resize-none focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 shadow"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? "Sending Inquiry..." : "Send Clinical Message"}</span>
              </button>
            </form>
          )}
        </div>

        {/* Right Details: Fictional Location Map & Hours (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Schedule Column */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-500" />
              Hours of Clinical Operation
            </h3>
            
            <div className="text-xs space-y-2.5 font-medium text-slate-600 dark:text-slate-300">
              <div className="flex justify-between">
                <span>Monday – Friday</span>
                <span className="font-bold text-slate-950 dark:text-white">9:00 AM – 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Saturdays</span>
                <span className="font-bold text-slate-950 dark:text-white">9:00 AM – 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sundays</span>
                <span className="font-bold text-amber-500">Emergency Appointments Only</span>
              </div>
            </div>
          </div>

          {/* Map Vector/Mock Illustration */}
          <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-2xl space-y-4">
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-500" />
              Indore Clinic Directions Map
            </h3>

            {/* Custom Graphic map mockup */}
            <div className="aspect-[16/10] bg-slate-200 dark:bg-slate-850 rounded-xl relative overflow-hidden flex flex-col items-center justify-center p-4 text-center border border-slate-300 dark:border-slate-800">
              {/* Fake roads visual lines */}
              <div className="absolute top-1/2 left-0 right-0 h-4 bg-white/40 dark:bg-slate-800/40"></div>
              <div className="absolute left-1/3 top-0 bottom-0 w-4 bg-white/40 dark:bg-slate-800/40"></div>
              
              <div className="relative z-10 space-y-2">
                <div className="w-10 h-10 rounded-full bg-blue-600 border-2 border-white text-white flex items-center justify-center mx-auto shadow-md">
                  <MapPin className="w-5 h-5 fill-current" />
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">SmileCare Dental Clinic</h4>
                <p className="text-[10px] text-slate-400 max-w-[180px] mx-auto">123 Wellness Road, Opp. Central Park, Indore, India</p>
              </div>

              {/* Action Button */}
              <button
                onClick={() => alert("Redirecting to Google Maps directions link for Wellness Road, Indore.")}
                className="absolute bottom-3 right-3 bg-white dark:bg-slate-850 text-blue-600 dark:text-blue-400 px-3 py-1.5 rounded-lg font-bold text-[10px] shadow border border-slate-100 dark:border-slate-800"
              >
                Get Directions ➔
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
