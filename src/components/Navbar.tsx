import { useState } from "react";
import { Menu, X, Phone, Moon, Sun, MessageSquareCode, ShieldCheck, UserCheck } from "lucide-react";

interface NavbarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  openBooking: () => void;
}

export default function Navbar({
  currentTab,
  setTab,
  darkMode,
  setDarkMode,
  openBooking,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "treatments", label: "Treatments" },
    { id: "gallery", label: "Smile Gallery" },
    { id: "pricing", label: "Pricing" },
    { id: "doctor", label: "Dr. Aryan" },
    { id: "testimonials", label: "Testimonials" },
    { id: "blog", label: "Oral Health Blog" },
    { id: "faq", label: "FAQs" },
    { id: "contact", label: "Contact Us" },
    { id: "admin", label: "Admin Console", icon: UserCheck },
  ];

  const handleNavClick = (tabId: string) => {
    setTab(tabId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Top Banner for Urgent Emergency Info */}
      <div className="bg-red-600 text-white text-xs py-2 px-4 text-center font-medium tracking-wide flex justify-center items-center gap-2">
        <span className="animate-pulse inline-block w-2 h-2 rounded-full bg-white"></span>
        <span>24/7 Dental Emergency Care Indore: Call <strong>+91 9876543210</strong></span>
      </div>

      {/* Main Glassmorphic Sticky Header */}
      <header className="sticky top-0 z-40 w-full border-b border-blue-100/50 dark:border-slate-800/50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo / Brand */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white shadow-md shadow-blue-200 dark:shadow-none group-hover:scale-105 transition-transform duration-300">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-6 h-6"
              >
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5zm-.5-4.5c-.83 0-1.5-.67-1.5-1.5v-3c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v3c0 .83-.67 1.5-1.5 1.5z" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                SmileCare
                <span className="text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded border border-blue-100 dark:border-blue-800/30">CLINIC</span>
              </h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 tracking-wider uppercase font-medium">International standards</p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  currentTab === item.id
                    ? "text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-slate-800"
                    : "text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                }`}
              >
                {item.icon && <item.icon className="w-4 h-4" />}
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action Buttons: Dark Mode, Phone Call, Book CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all duration-200"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Fictional Call Info */}
            <a 
              href="tel:+919876543210"
              className="flex items-center gap-2 text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors duration-200"
            >
              <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Phone className="w-4 h-4" />
              </div>
              <div className="text-left">
                <p className="text-[10px] text-slate-400 font-medium">CALL CLINIC</p>
                <p className="text-xs font-semibold">+91 9876543210</p>
              </div>
            </a>

            {/* Quick Appointment Action */}
            <button
              onClick={openBooking}
              className="h-11 px-5 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-semibold text-sm rounded-xl shadow-md shadow-blue-200 dark:shadow-none hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Right Bar: Dark Mode + Hamburger Menu */}
          <div className="flex items-center gap-2.5 lg:hidden">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all duration-200"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Navigation Dropdown Menu with Slide Down */}
        {isOpen && (
          <div className="lg:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 absolute top-full left-0 w-full shadow-xl transition-all duration-300">
            <nav className="p-4 grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 p-3 rounded-lg text-sm font-semibold transition-colors duration-200 ${
                    currentTab === item.id
                      ? "text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-slate-800/80"
                      : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/30"
                  }`}
                >
                  {item.icon && <item.icon className="w-4 h-4" />}
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="p-4 bg-slate-50 dark:bg-slate-800/50 flex flex-col gap-2.5 border-t border-slate-100 dark:border-slate-800">
              <a 
                href="tel:+919876543210" 
                className="w-full h-11 border border-blue-200 dark:border-slate-700 rounded-xl flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400 font-bold text-sm bg-white dark:bg-slate-900"
              >
                <Phone className="w-4 h-4" />
                Call +91 9876543210
              </a>
              <button
                onClick={() => {
                  setIsOpen(false);
                  openBooking();
                }}
                className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl flex items-center justify-center"
              >
                Book Instant Appointment
              </button>
            </div>
          </div>
        )}
      </header>

      {/* =======================================================
          STICKY MOBILE BOTTOM BAR (Optimized for conversions)
         ======================================================= */}
      <div className="lg:hidden fixed bottom-0 left-0 z-40 w-full h-16 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 divide-x divide-slate-100 dark:divide-slate-800 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
        {/* Call Now */}
        <a 
          href="tel:+919876543210"
          className="flex flex-col items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
        >
          <Phone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">Call Clinic</span>
        </a>

        {/* WhatsApp */}
        <a 
          href="https://wa.me/919876543210?text=Hello%20SmileCare,%20I%20would%20like%20to%20book%20a%20dental%20appointment."
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center text-emerald-600 dark:text-emerald-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.963C16.588 2.021 14.111 1 11.624 1.002 6.187 1.002 1.763 5.371 1.759 10.8c-.001 1.724.46 3.411 1.336 4.9l-.982 3.58 3.684-.966z" />
          </svg>
          <span className="text-[10px] font-bold mt-1 uppercase tracking-wider">WhatsApp</span>
        </a>

        {/* Book Appointment */}
        <button 
          onClick={openBooking}
          className="flex flex-col items-center justify-center text-blue-600 dark:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-900 font-bold transition-colors"
        >
          <div className="w-6 h-6 rounded-full bg-blue-600 dark:bg-blue-500 text-white flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <span className="text-[10px] mt-1 uppercase tracking-wider">Book Now</span>
        </button>
      </div>

      {/* FLOATING WHATSAPP BUTTON ON DESKTOP */}
      <a 
        href="https://wa.me/919876543210?text=Hello%20SmileCare,%20I%20would%20like%20to%20book%20a%20dental%20appointment."
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white w-14 h-14 rounded-full shadow-lg hover:shadow-emerald-200/50 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 scale-100 hover:scale-105"
        title="WhatsApp Support"
      >
        <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.703 1.455h.008c6.56 0 11.894-5.33 11.898-11.888a11.754 11.754 0 00-3.48-8.413z" />
        </svg>
      </a>
    </>
  );
}
