import { useState, useEffect } from "react";
import { DentalClinicDB } from "../services/db";
import { Appointment, ContactMessage, Testimonial, Blog, GalleryItem, Treatment } from "../types";
import { 
  Users, Calendar as CalendarIcon, Check, X, AlertTriangle, Search, 
  Filter, FileSpreadsheet, MessageSquare, Newspaper, Image, Heart, 
  Settings, TrendingUp, DollarSign, Clock, ShieldAlert, CheckCircle, 
  ArrowUpRight, Phone, Mail, ToggleLeft, ToggleRight, Sparkles, LogOut, Trash2
} from "lucide-react";

export default function AdminPanel() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [treatments, setTreatments] = useState<Treatment[]>([]);

  // Active Admin Sub-tab
  const [activeTab, setActiveTab] = useState<
    "analytics" | "appointments" | "patients" | "messages" | "testimonials" | "blogs" | "settings"
  >("analytics");

  // Filters & Searches
  const [searchQuery, setSearchQuery] = useState("");
  const [filterTreatment, setFilterTreatment] = useState("all");
  const [filterDate, setFilterDate] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");

  // Mock Settings States
  const [clinicName, setClinicName] = useState("SmileCare Dental Clinic");
  const [drName, setDrName] = useState("Dr. Aryan Mehta");
  const [phone, setPhone] = useState("+91 9876543210");
  const [email, setEmail] = useState("info@smilecareclinic.com");
  const [googleCalendarSync, setGoogleCalendarSync] = useState(true);
  const [whatsappConfirmations, setWhatsappConfirmations] = useState(true);
  const [smsReminders, setSmsReminders] = useState(false);
  const [emailConfirmations, setEmailConfirmations] = useState(true);

  // Load Admin Data
  const loadAdminData = async () => {
    const aptList = await DentalClinicDB.getAppointments();
    const msgList = await DentalClinicDB.getContactMessages();
    const tList = await DentalClinicDB.getTestimonials();
    const bList = await DentalClinicDB.getBlogs();
    const gList = await DentalClinicDB.getGallery();
    const treatList = await DentalClinicDB.getTreatments();

    setAppointments(aptList);
    setMessages(msgList);
    setTestimonials(tList);
    setBlogs(bList);
    setGallery(gList);
    setTreatments(treatList);
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  // Filtered Appointments
  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch = apt.patientName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          apt.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          apt.mobileNumber.includes(searchQuery);
    const matchesTreatment = filterTreatment === "all" || apt.treatmentId === filterTreatment;
    const matchesDate = !filterDate || apt.preferredDate === filterDate;
    const matchesStatus = filterStatus === "all" || apt.status === filterStatus;
    
    return matchesSearch && matchesTreatment && matchesDate && matchesStatus;
  });

  // Action Handlers
  const handleStatusChange = async (id: string, status: Appointment["status"]) => {
    await DentalClinicDB.updateAppointmentStatus(id, status);
    loadAdminData();
  };

  const handleApproveTestimonial = async (id: string) => {
    await DentalClinicDB.approveTestimonial(id);
    loadAdminData();
  };

  const handleDeleteTestimonial = async (id: string) => {
    await DentalClinicDB.deleteTestimonial(id);
    loadAdminData();
  };

  const handleDeleteMessage = async (id: string) => {
    await DentalClinicDB.deleteMessage(id);
    loadAdminData();
  };

  const handleMarkMessageRead = async (id: string) => {
    await DentalClinicDB.markMessageRead(id);
    loadAdminData();
  };

  // Export List to CSV Format (Simulated Download)
  const handleExportAppointments = () => {
    if (filteredAppointments.length === 0) {
      alert("No appointments available to export.");
      return;
    }

    // Build CSV Content
    const headers = ["Appointment ID", "Patient Name", "Mobile", "Email", "Age", "Gender", "Treatment Name", "Preferred Date", "Preferred Time", "Status", "Created At"];
    const rows = filteredAppointments.map((apt) => [
      apt.id,
      `"${apt.patientName}"`,
      apt.mobileNumber,
      apt.email,
      apt.age,
      apt.gender,
      `"${apt.treatmentName}"`,
      apt.preferredDate,
      apt.preferredTime,
      apt.status,
      apt.createdAt,
    ]);

    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `smilecare_appointments_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Generate statistics for Analytics panel
  const totalBookings = appointments.length;
  const pendingApprovals = appointments.filter((a) => a.status === "Pending").length;
  const approvedBookings = appointments.filter((a) => a.status === "Approved").length;
  const completedVisits = appointments.filter((a) => a.status === "Completed").length;
  
  // Calculate estimated clinic revenue (rough demo estimate based on starting prices)
  const estimatedRevenue = appointments
    .filter((a) => a.status === "Approved" || a.status === "Completed")
    .reduce((sum, a) => {
      const match = treatments.find((t) => t.id === a.treatmentId);
      const startingPrice = match ? parseInt(match.price.replace(/\D/g, "")) || 1000 : 1000;
      return sum + startingPrice;
    }, 0);

  // Distinct Patient list
  const uniquePatientsMap = new Map<string, { name: string; phone: string; email: string; gender: string; age: number; count: number }>();
  appointments.forEach((apt) => {
    const key = apt.mobileNumber;
    if (uniquePatientsMap.has(key)) {
      uniquePatientsMap.get(key)!.count += 1;
    } else {
      uniquePatientsMap.set(key, {
        name: apt.patientName,
        phone: apt.mobileNumber,
        email: apt.email,
        gender: apt.gender,
        age: apt.age,
        count: 1
      });
    }
  });
  const patientsList = Array.from(uniquePatientsMap.values());

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-8 shadow-inner transition-colors duration-300">
      
      {/* Admin Title Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6 mb-8">
        <div>
          <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
            <ShieldAlert className="w-5 h-5" />
            <span className="text-xs font-black uppercase tracking-widest">Secure Administrator Console</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight mt-1">
            Clinic Control Dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Managing SmileCare appointments, patient details, and clinic settings for <strong>{drName}</strong>.
          </p>
        </div>

        {/* Sync Status Badge */}
        <div className="flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2.5 rounded-xl text-xs font-semibold shrink-0">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Google Firestore Synchronized</span>
        </div>
      </div>

      {/* Admin Sub-navigation Links */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 dark:border-slate-800/60 pb-4">
        {[
          { id: "analytics", label: "Analytics Overview", icon: TrendingUp },
          { id: "appointments", label: "Manage Appointments", icon: CalendarIcon, count: pendingApprovals },
          { id: "patients", label: "Patient Directory", icon: Users },
          { id: "messages", label: "Contact Inquiries", icon: MessageSquare, count: messages.filter(m=>m.status==="unread").length },
          { id: "testimonials", label: "Testimonials & Reviews", icon: Heart },
          { id: "settings", label: "Integration Settings", icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                isActive
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950 shadow"
                  : "bg-white border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
              {tab.count !== undefined && tab.count > 0 && (
                <span className="ml-1 px-1.5 py-0.5 bg-red-600 text-white text-[10px] font-black rounded-full leading-none">
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ========================================================
          1. ANALYTICS OVERVIEW TAB
         ======================================================== */}
      {activeTab === "analytics" && (
        <div className="space-y-8">
          {/* Main Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Stat 1: Total Appointments */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Appointments</p>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{totalBookings}</h3>
                <p className="text-xs text-slate-500 mt-2">All-time clinic registrations</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <CalendarIcon className="w-6 h-6" />
              </div>
            </div>

            {/* Stat 2: Pending Approvals */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-amber-500 font-bold uppercase tracking-wider">Pending Approval</p>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{pendingApprovals}</h3>
                <p className="text-xs text-amber-500 mt-2">Requires medical review</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-900/10 flex items-center justify-center text-amber-500">
                <AlertTriangle className="w-6 h-6" />
              </div>
            </div>

            {/* Stat 3: Total Revenue Estimate */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Estimated Revenue</p>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">₹{estimatedRevenue.toLocaleString("en-IN")}</h3>
                <p className="text-xs text-slate-500 mt-2">Approved & completed value</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 flex items-center justify-center text-emerald-500">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            {/* Stat 4: Patients */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-wider">Unique Patients</p>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">{patientsList.length}</h3>
                <p className="text-xs text-slate-500 mt-2">Registered in directory</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 flex items-center justify-center text-indigo-500">
                <Users className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Quick Stats Grid / Graph placeholder */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Treatment Popularity Distribution */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-3">
                Treatment Demand Share
              </h3>
              
              <div className="space-y-3.5">
                {treatments.slice(0, 5).map((t, index) => {
                  const matchingApts = appointments.filter((a) => a.treatmentId === t.id).length;
                  const percent = totalBookings > 0 ? (matchingApts / totalBookings) * 100 : 0;
                  return (
                    <div key={t.id} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                        <span>{t.name}</span>
                        <span>{matchingApts} bookings ({percent.toFixed(0)}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-blue-600 h-full rounded-full" 
                          style={{ width: `${Math.max(percent, 8)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Security & Compliance Logging Check */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-3">
                System Integration Audit Log
              </h3>
              
              <div className="space-y-3 text-xs">
                <div className="flex items-start gap-2.5 p-2 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Local DB LocalStorage sync complete</p>
                    <p className="text-[10px] text-slate-400">Ready to toggle to production Cloud Firestore database.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-2 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Gemini-3.5-Flash assistant online</p>
                    <p className="text-[10px] text-slate-400">Secured server endpoint `/api/chat` fully initialized.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-2 bg-slate-50 dark:bg-slate-800/40 rounded-xl">
                  <Clock className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-200">Auto SMS Gateway connection available</p>
                    <p className="text-[10px] text-slate-400">Twilio adapter integration ready.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          2. APPOINTMENTS MANAGER TAB
         ======================================================== */}
      {activeTab === "appointments" && (
        <div className="space-y-6">
          {/* Filters & Actions Panel */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-2xl space-y-4">
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
              
              {/* Search */}
              <div className="relative w-full lg:max-w-xs">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search patient, ID, phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl pl-9.5 pr-3.5 py-2.5 text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Controls */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full lg:w-auto">
                {/* Treatment filter */}
                <select
                  value={filterTreatment}
                  onChange={(e) => setFilterTreatment(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-850 px-2 py-2 rounded-xl text-xs focus:outline-none"
                >
                  <option value="all">All Treatments</option>
                  {treatments.map((t) => (
                    <option key={t.id} value={t.id}>{t.name}</option>
                  ))}
                </select>

                {/* Status filter */}
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-850 px-2 py-2 rounded-xl text-xs focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                {/* Date Picker Filter */}
                <input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-850 px-2 py-2 rounded-xl text-xs focus:outline-none"
                />

                {/* Export Data */}
                <button
                  onClick={handleExportAppointments}
                  className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 justify-center transition-colors"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Export List</span>
                </button>
              </div>

            </div>
          </div>

          {/* Table list */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-[10px] text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                    <th className="p-4">Appt ID & Date</th>
                    <th className="p-4">Patient details</th>
                    <th className="p-4">Requested treatment</th>
                    <th className="p-4 text-center">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="p-10 text-center text-slate-400 font-semibold">
                        No appointments match your search criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/30 transition-colors">
                        {/* ID & Scheduled Date */}
                        <td className="p-4">
                          <p className="font-mono font-black text-blue-600 dark:text-blue-400">{apt.id}</p>
                          <p className="font-bold text-slate-800 dark:text-slate-200 mt-1 flex items-center gap-1">
                            <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                            {apt.preferredDate}
                          </p>
                          <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {apt.preferredTime}
                          </p>
                        </td>

                        {/* Patient */}
                        <td className="p-4 space-y-0.5">
                          <p className="font-bold text-slate-900 dark:text-white">{apt.patientName}</p>
                          <p className="text-slate-500 font-medium">{apt.mobileNumber}</p>
                          <p className="text-slate-400 text-[10px]">{apt.email}</p>
                          <p className="text-[10px] text-slate-400">{apt.age} Y, {apt.gender}</p>
                        </td>

                        {/* Treatment */}
                        <td className="p-4">
                          <p className="font-semibold text-slate-800 dark:text-slate-200">{apt.treatmentName}</p>
                          {apt.notes && (
                            <p className="text-[10px] text-slate-400 max-w-xs mt-1 bg-slate-50 dark:bg-slate-800/80 p-1.5 rounded italic">
                              "{apt.notes}"
                            </p>
                          )}
                        </td>

                        {/* Status */}
                        <td className="p-4 text-center">
                          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            apt.status === "Pending" ? "bg-amber-50 text-amber-600 border border-amber-200/50 dark:bg-amber-950/20" :
                            apt.status === "Approved" ? "bg-blue-50 text-blue-600 border border-blue-200/50 dark:bg-blue-950/20" :
                            apt.status === "Completed" ? "bg-emerald-50 text-emerald-600 border border-emerald-200/50 dark:bg-emerald-950/20" :
                            "bg-red-50 text-red-600 border border-red-200/50 dark:bg-red-950/20"
                          }`}>
                            {apt.status}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="p-4 text-right">
                          <div className="flex justify-end gap-1">
                            {apt.status === "Pending" && (
                              <>
                                <button
                                  onClick={() => handleStatusChange(apt.id, "Approved")}
                                  className="p-1.5 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100"
                                  title="Approve Appointment"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleStatusChange(apt.id, "Rejected")}
                                  className="p-1.5 bg-red-50 dark:bg-slate-800 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100"
                                  title="Reject Appointment"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </>
                            )}

                            {apt.status === "Approved" && (
                              <>
                                <button
                                  onClick={() => handleStatusChange(apt.id, "Completed")}
                                  className="p-1.5 bg-emerald-50 dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 rounded-lg hover:bg-emerald-100"
                                  title="Mark Completed"
                                >
                                  <CheckCircle className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleStatusChange(apt.id, "Cancelled")}
                                  className="p-1.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded-lg hover:bg-slate-200"
                                  title="Cancel Appointment"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          3. PATIENT DIRECTORY TAB
         ======================================================== */}
      {activeTab === "patients" && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-[10px] text-slate-400 font-bold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800">
                    <th className="p-4">Patient Name</th>
                    <th className="p-4">Contact Phone</th>
                    <th className="p-4">Email Address</th>
                    <th className="p-4">Gender & Age</th>
                    <th className="p-4 text-center">Visit Counts</th>
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-slate-100 dark:divide-slate-800">
                  {patientsList.map((pt, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-slate-850/30 transition-colors">
                      <td className="p-4 font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-600 font-bold flex items-center justify-center">
                          {pt.name[0]}
                        </div>
                        {pt.name}
                      </td>
                      <td className="p-4 text-slate-700 dark:text-slate-300 font-medium">
                        {pt.phone}
                      </td>
                      <td className="p-4 text-slate-500">
                        {pt.email}
                      </td>
                      <td className="p-4 text-slate-600 dark:text-slate-400">
                        {pt.gender}, {pt.age} Years Old
                      </td>
                      <td className="p-4 text-center font-bold text-slate-900 dark:text-white">
                        <span className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 rounded-md">
                          {pt.count}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          4. CONTACT INQUIRIES TAB
         ======================================================== */}
      {activeTab === "messages" && (
        <div className="space-y-6">
          <div className="space-y-4">
            {messages.length === 0 ? (
              <div className="p-10 bg-white dark:bg-slate-900 text-center border rounded-2xl text-slate-400">
                No inquiries received.
              </div>
            ) : (
              messages.map((m) => (
                <div 
                  key={m.id} 
                  className={`bg-white dark:bg-slate-900 border rounded-2xl p-5 space-y-3.5 transition-all shadow-sm ${
                    m.status === "unread" 
                      ? "border-blue-300 dark:border-blue-950/80 bg-blue-50/5 dark:bg-blue-950/5" 
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b border-slate-100 dark:border-slate-800/60 pb-3">
                    <div>
                      <span className="text-[10px] font-mono font-bold text-blue-600 dark:text-blue-400">{m.id}</span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{m.subject}</h4>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-400 mt-1">
                        <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" />{m.phone}</span>
                        <span className="flex items-center gap-1"><Mail className="w-3.5 h-3.5" />{m.email}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 text-xs">
                      <span className="text-[11px] text-slate-400">{new Date(m.createdAt).toLocaleDateString()}</span>
                      {m.status === "unread" && (
                        <button
                          onClick={() => handleMarkMessageRead(m.id)}
                          className="px-2 py-0.5 bg-blue-100 text-blue-600 font-bold rounded text-[10px]"
                        >
                          Mark Read
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteMessage(m.id)}
                        className="p-1 text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded"
                        title="Delete inquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic">
                    "{m.message}"
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ========================================================
          5. TESTIMONIALS MODERATOR TAB
         ======================================================== */}
      {activeTab === "testimonials" && (
        <div className="space-y-6">
          <div className="space-y-4">
            {testimonials.map((t) => (
              <div 
                key={t.id} 
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start gap-4 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">{t.patientName}</span>
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded font-bold text-slate-500">
                      {t.treatmentName}
                    </span>
                  </div>
                  <div className="flex gap-0.5 text-amber-500 text-xs mt-1.5">
                    {"★".repeat(t.rating)}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed italic mt-3">
                    "{t.comment}"
                  </p>
                  <p className="text-[10px] text-slate-400 mt-2">Submitted on {t.date}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {t.verified ? (
                    <span className="text-xs text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-950/20 px-2.5 py-1 rounded-full flex items-center gap-1 border border-emerald-100">
                      <Check className="w-4 h-4" /> Verified Live
                    </span>
                  ) : (
                    <button
                      onClick={() => handleApproveTestimonial(t.id)}
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Approve Live
                    </button>
                  )}
                  <button
                    onClick={() => handleDeleteTestimonial(t.id)}
                    className="p-1.5 border border-red-200 text-red-500 hover:bg-red-50 rounded-xl"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================
          6. INTEGRATIONS & WEBSITE SETTINGS TAB
         ======================================================== */}
      {activeTab === "settings" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left: General Clinic Customizer */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-5">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2.5 flex items-center gap-2">
              <Settings className="w-4.5 h-4.5 text-blue-500" />
              Website Identity Customization
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-bold text-slate-400">Dental Clinic Name</label>
                <input
                  type="text"
                  value={clinicName}
                  onChange={(e) => setClinicName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 font-semibold focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-slate-400">Head Doctor Specialist</label>
                <input
                  type="text"
                  value={drName}
                  onChange={(e) => setDrName(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 font-semibold focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Clinic Mobile</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-slate-400">Clinic Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2.5 focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => alert("Clinic settings saved locally! These variables are bound to your live presentation layer.")}
                  className="px-4 py-2 bg-slate-900 text-white dark:bg-white dark:text-slate-950 font-bold rounded-xl"
                >
                  Save Identity Details
                </button>
              </div>
            </div>
          </div>

          {/* Right: Architecture & API Sync Integrations */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-5">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2.5 flex items-center gap-2">
              <Sparkles className="w-4.5 h-4.5 text-blue-500" />
              API Gateway Synchronization Settings
            </h3>

            <div className="space-y-4">
              {/* WhatsApp Confirmation Trigger */}
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-xs">
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">WhatsApp Notification Gateway</p>
                  <p className="text-[10px] text-slate-400">Automatically trigger confirmation messages to patient numbers.</p>
                </div>
                <button onClick={() => setWhatsappConfirmations(!whatsappConfirmations)} className="text-blue-600 focus:outline-none">
                  {whatsappConfirmations ? <ToggleRight className="w-10 h-10 text-blue-600" /> : <ToggleLeft className="w-10 h-10 text-slate-400" />}
                </button>
              </div>

              {/* Google Calendar Sync Trigger */}
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-xs">
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">Google Calendar OAuth Link</p>
                  <p className="text-[10px] text-slate-400">Synch approved appointments directly to Dr. Aryan's calendar feed.</p>
                </div>
                <button onClick={() => setGoogleCalendarSync(!googleCalendarSync)} className="text-blue-600 focus:outline-none">
                  {googleCalendarSync ? <ToggleRight className="w-10 h-10 text-blue-600" /> : <ToggleLeft className="w-10 h-10 text-slate-400" />}
                </button>
              </div>

              {/* Email Trigger */}
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-xs">
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">Email Gateway SMTP Handler</p>
                  <p className="text-[10px] text-slate-400">Dispatch clinical details, maps locations, and invoices to email.</p>
                </div>
                <button onClick={() => setEmailConfirmations(!emailConfirmations)} className="text-blue-600 focus:outline-none">
                  {emailConfirmations ? <ToggleRight className="w-10 h-10 text-blue-600" /> : <ToggleLeft className="w-10 h-10 text-slate-400" />}
                </button>
              </div>

              {/* SMS Gateway Trigger */}
              <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-xs">
                <div>
                  <p className="font-bold text-slate-800 dark:text-slate-200">Twilio SMS Reminder Services</p>
                  <p className="text-[10px] text-slate-400">Send automatic 2-hour SMS reminder alerts before appointment hours.</p>
                </div>
                <button onClick={() => setSmsReminders(!smsReminders)} className="text-blue-600 focus:outline-none">
                  {smsReminders ? <ToggleRight className="w-10 h-10 text-blue-600" /> : <ToggleLeft className="w-10 h-10 text-slate-400" />}
                </button>
              </div>

            </div>
          </div>

        </div>
      )}

    </div>
  );
}
