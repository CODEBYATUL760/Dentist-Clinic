import React, { useState, useEffect } from "react";
import { DentalClinicDB } from "../services/db";
import { Treatment, Appointment } from "../types";
import { Calendar as CalendarIcon, Clock, CheckCircle, User, Phone, Mail, AlertCircle, Sparkles, X } from "lucide-react";

interface AppointmentSystemProps {
  onClose?: () => void;
  preselectedTreatmentId?: string;
}

export default function AppointmentSystem({
  onClose,
  preselectedTreatmentId,
}: AppointmentSystemProps) {
  const [treatments, setTreatments] = useState<Treatment[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  // Form States
  const [selectedTreatmentId, setSelectedTreatmentId] = useState(preselectedTreatmentId || "");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [patientName, setPatientName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other" | "">("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  // UI States
  const [submitting, setSubmitting] = useState(false);
  const [successBooking, setSuccessBooking] = useState<Appointment | null>(null);
  const [errorMsg, setErrorMsg] = useState("");

  // Time Slots (9:00 AM - 8:00 PM)
  const timeSlots = [
    "09:30 AM", "10:30 AM", "11:30 AM", "12:30 PM", 
    "02:30 PM", "03:30 PM", "04:30 PM", "05:30 PM", 
    "06:30 PM", "07:30 PM"
  ];

  useEffect(() => {
    async function loadData() {
      const treatmentList = await DentalClinicDB.getTreatments();
      const appointmentList = await DentalClinicDB.getAppointments();
      setTreatments(treatmentList);
      setAppointments(appointmentList);
      
      if (!selectedTreatmentId && treatmentList.length > 0) {
        setSelectedTreatmentId(treatmentList[0].id);
      }
    }
    loadData();
  }, [selectedTreatmentId]);

  // Determine today's date in YYYY-MM-DD for min-date picker
  const getTodayString = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Get max date string (3 months in future)
  const getMaxDateString = () => {
    const max = new Date();
    max.setMonth(max.getMonth() + 3);
    const year = max.getFullYear();
    const month = String(max.getMonth() + 1).padStart(2, "0");
    const day = String(max.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };

  // Check if a specific time slot is already fully booked on the selected date
  const isSlotBooked = (timeStr: string) => {
    if (!selectedDate) return false;
    return appointments.some(
      (apt) => 
        apt.preferredDate === selectedDate && 
        apt.preferredTime === timeStr && 
        apt.status !== "Rejected" && 
        apt.status !== "Cancelled"
    );
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!selectedTreatmentId || !selectedDate || !selectedTime || !patientName || !mobileNumber || !email || !age || !gender) {
      setErrorMsg("Please fill in all required fields marked with an asterisk (*).");
      return;
    }

    const ageNum = parseInt(age);
    if (isNaN(ageNum) || ageNum <= 0 || ageNum > 120) {
      setErrorMsg("Please enter a valid age.");
      return;
    }

    // Format phone: basic validation
    const cleanPhone = mobileNumber.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    setSubmitting(true);

    try {
      const matchingTreatment = treatments.find((t) => t.id === selectedTreatmentId);
      const treatmentName = matchingTreatment ? matchingTreatment.name : "Dental Consultation";

      const newBooking = await DentalClinicDB.createAppointment({
        patientName,
        mobileNumber,
        email,
        age: ageNum,
        gender: gender as "Male" | "Female" | "Other",
        treatmentId: selectedTreatmentId,
        treatmentName,
        preferredDate: selectedDate,
        preferredTime: selectedTime,
        address: address || undefined,
        notes: notes || undefined,
      });

      setSuccessBooking(newBooking);
      
      // Update local appointments list so slots refresh
      const refreshedList = await DentalClinicDB.getAppointments();
      setAppointments(refreshedList);
    } catch (err) {
      console.error(err);
      setErrorMsg("Failed to book appointment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  // SUCCESS SCREEN
  if (successBooking) {
    return (
      <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-6 sm:p-10 rounded-2xl text-center shadow-xl max-w-2xl mx-auto border border-blue-50 dark:border-slate-800 transition-colors duration-300">
        <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-emerald-600 dark:text-emerald-400" />
        </div>
        
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
          Appointment Confirmed!
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto mb-8 leading-relaxed">
          Your appointment request has been securely registered in our system. A SMS and WhatsApp confirmation will be triggered on approval.
        </p>

        {/* Booking Summary Box */}
        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-5 text-left mb-8 border border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex justify-between items-center pb-3.5 border-b border-slate-200/60 dark:border-slate-700/60">
            <div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">APPOINTMENT ID</p>
              <p className="text-sm font-mono font-bold text-blue-600 dark:text-blue-400">{successBooking.id}</p>
            </div>
            <span className="px-3 py-1 bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 font-semibold text-xs rounded-full border border-amber-100 dark:border-amber-900/30">
              {successBooking.status} Approval
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <p className="text-slate-400 font-medium">Patient Name</p>
              <p className="text-slate-900 dark:text-white font-bold text-sm mt-0.5">{successBooking.patientName}</p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">Treatment Requested</p>
              <p className="text-slate-900 dark:text-white font-bold text-sm mt-0.5">{successBooking.treatmentName}</p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">Scheduled Date</p>
              <p className="text-slate-900 dark:text-white font-bold text-sm mt-0.5 flex items-center gap-1.5 mt-0.5">
                <CalendarIcon className="w-3.5 h-3.5 text-blue-500" />
                {new Date(successBooking.preferredDate).toLocaleDateString("en-US", {
                  weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
                })}
              </p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">Time Slot</p>
              <p className="text-slate-900 dark:text-white font-bold text-sm mt-0.5 flex items-center gap-1.5 mt-0.5">
                <Clock className="w-3.5 h-3.5 text-blue-500" />
                {successBooking.preferredTime}
              </p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">Contact Phone</p>
              <p className="text-slate-900 dark:text-white font-bold mt-0.5">{successBooking.mobileNumber}</p>
            </div>
            <div>
              <p className="text-slate-400 font-medium">Patient Age & Gender</p>
              <p className="text-slate-900 dark:text-white font-bold mt-0.5">{successBooking.age} Years, {successBooking.gender}</p>
            </div>
          </div>
        </div>

        {/* Integration Architecture Indicators */}
        <div className="border-t border-slate-100 dark:border-slate-800 pt-6 mb-8 text-left space-y-3">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">SmileCare Integrated Actions:</p>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5 bg-emerald-50/50 dark:bg-emerald-950/20 px-2 py-1.5 rounded-lg text-emerald-700 dark:text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              WhatsApp Reminder ready
            </div>
            <div className="flex items-center gap-1.5 bg-blue-50/50 dark:bg-blue-950/20 px-2 py-1.5 rounded-lg text-blue-700 dark:text-blue-400">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
              Google Calendar ready
            </div>
            <div className="flex items-center gap-1.5 bg-amber-50/50 dark:bg-amber-950/20 px-2 py-1.5 rounded-lg text-amber-700 dark:text-amber-400">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
              SMS Notification ready
            </div>
            <div className="flex items-center gap-1.5 bg-sky-50/50 dark:bg-sky-950/20 px-2 py-1.5 rounded-lg text-sky-700 dark:text-sky-400">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse"></span>
              Email Confirmation ready
            </div>
          </div>
        </div>

        {/* Close Button */}
        <div className="flex gap-4">
          <button
            onClick={() => {
              setSuccessBooking(null);
              // Reset state
              setSelectedDate("");
              setSelectedTime("");
              setPatientName("");
              setMobileNumber("");
              setEmail("");
              setAge("");
              setGender("");
              setAddress("");
              setNotes("");
              if (onClose) onClose();
            }}
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-md transition-all"
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  // ACTIVE BOOKING FORM
  return (
    <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-white p-5 sm:p-8 rounded-2xl shadow-xl max-w-3xl mx-auto border border-blue-50 dark:border-slate-800 transition-all duration-300">
      
      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <span className="text-xs font-bold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-2.5 py-1 rounded-full uppercase tracking-wider">
            Online Booking System
          </span>
          <h2 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white mt-1.5 flex items-center gap-2">
            Schedule Dental Visit
            <Sparkles className="w-5 h-5 text-amber-400 fill-current" />
          </h2>
          <p className="text-xs text-slate-400 mt-1">Book instantly with Dr. Aryan Mehta. Select date and time below.</p>
        </div>
        {onClose && (
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="mb-5 p-3.5 bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-xs font-semibold rounded-xl border border-red-100 dark:border-red-900/20 flex items-center gap-2">
          <AlertCircle className="w-4.5 h-4.5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleBookingSubmit} className="space-y-6">
        
        {/* Step 1: Select Treatment */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
            1. Dental Treatment *
          </label>
          <select
            value={selectedTreatmentId}
            onChange={(e) => setSelectedTreatmentId(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium"
            required
          >
            <option value="" disabled>Select dental treatment...</option>
            {treatments.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.category} Category) - {t.price}
              </option>
            ))}
          </select>
        </div>

        {/* Step 2: Interactive Date Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <CalendarIcon className="w-4 h-4 text-blue-500" />
              2. Preferred Date *
            </label>
            <input
              type="date"
              value={selectedDate}
              min={getTodayString()}
              max={getMaxDateString()}
              onChange={(e) => {
                setSelectedDate(e.target.value);
                setSelectedTime(""); // Reset selected slot
              }}
              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
              <Clock className="w-4 h-4 text-blue-500" />
              3. Preferred Time Slot *
            </label>
            {!selectedDate ? (
              <div className="w-full h-[46px] border border-dashed border-slate-200 dark:border-slate-800 rounded-xl flex items-center justify-center text-xs text-slate-400 font-semibold">
                Please select a date first
              </div>
            ) : (
              <select
                value={selectedTime}
                onChange={(e) => setSelectedTime(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-medium"
                required
              >
                <option value="">Select available hour slot...</option>
                {timeSlots.map((slot) => {
                  const booked = isSlotBooked(slot);
                  return (
                    <option key={slot} value={slot} disabled={booked}>
                      {slot} {booked ? "(Fully Booked)" : "(Available)"}
                    </option>
                  );
                })}
              </select>
            )}
          </div>
        </div>

        {/* Visual interactive indicator for selected time slots */}
        {selectedDate && (
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Quick Slot Preview:</p>
            <div className="flex flex-wrap gap-1.5">
              {timeSlots.map((slot) => {
                const booked = isSlotBooked(slot);
                const selected = selectedTime === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={booked}
                    onClick={() => setSelectedTime(slot)}
                    className={`px-3 py-2 rounded-lg text-xs font-bold tracking-tight transition-all ${
                      booked
                        ? "bg-slate-100 dark:bg-slate-800/30 text-slate-300 dark:text-slate-600 line-through cursor-not-allowed"
                        : selected
                        ? "bg-blue-600 text-white shadow shadow-blue-200"
                        : "bg-slate-50 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-300 border border-slate-100 dark:border-slate-800"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Step 3: Patient Information Form */}
        <div className="space-y-4 pt-3 border-t border-slate-100 dark:border-slate-800">
          <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
            <User className="w-4 h-4 text-blue-500" />
            4. Patient Details
          </label>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Patient Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400">Full Name *</label>
              <input
                type="text"
                placeholder="Enter patient's full name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* Mobile Number */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400">Mobile Number *</label>
              <input
                type="tel"
                placeholder="10-digit mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-400">Email Address *</label>
              <input
                type="email"
                placeholder="name@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* Age & Gender */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400">Age *</label>
                <input
                  type="number"
                  placeholder="Years"
                  min="1"
                  max="120"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400">Gender *</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500 font-medium"
                  required
                >
                  <option value="">Select...</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Optional Address */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400">Home Address (Optional)</label>
            <input
              type="text"
              placeholder="Your physical location in Indore"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          {/* Additional Notes */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-400">Medical notes or specific dental requests (Optional)</label>
            <textarea
              placeholder="e.g. History of diabetes, latex allergy, bleeding issues, teeth grinding..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              className="w-full bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={submitting}
            className="w-full h-12 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 disabled:from-blue-400 disabled:to-sky-400 text-white font-bold text-sm rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-md shadow-blue-100 dark:shadow-none"
          >
            {submitting ? "Processing Reservation..." : "Submit Secure Appointment Booking"}
          </button>
        </div>

      </form>
    </div>
  );
}
