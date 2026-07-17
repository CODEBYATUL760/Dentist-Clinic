import { Mail, Phone, MapPin, Clock, Calendar, ShieldAlert } from "lucide-react";

interface FooterProps {
  setTab: (tab: string) => void;
  openBooking: () => void;
}

export default function Footer({ setTab, openBooking }: FooterProps) {
  const handleNavClick = (tabId: string) => {
    setTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-24 lg:pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white font-bold">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5.67-1.5 1.5-1.5 1.5.67 1.5 1.5zm-.5-4.5c-.83 0-1.5-.67-1.5-1.5v-3c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v3c0 .83-.67 1.5-1.5 1.5z" />
              </svg>
            </div>
            <span className="text-lg font-bold text-white tracking-wide">SmileCare Dental Clinic</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            Delivering international-grade dental services with pain-free precision. SmileCare Indore specializes in advanced implants, invisible orthodontics, and dynamic smile designs.
          </p>
          <div className="pt-2">
            <span className="text-xs font-semibold px-2.5 py-1 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20 flex items-center gap-1.5 w-fit">
              <ShieldAlert className="w-3.5 h-3.5" />
              Demo Portfolio Website
            </span>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Quick Navigation</h3>
          <ul className="space-y-2.5 text-sm">
            {[
              { id: "home", label: "Home Page" },
              { id: "treatments", label: "Treatments & Services" },
              { id: "gallery", label: "Smile Gallery" },
              { id: "pricing", label: "Treatment Pricing" },
              { id: "doctor", label: "Meet Dr. Aryan Mehta" },
              { id: "blog", label: "Oral Health Blog" },
              { id: "faq", label: "Frequently Asked Questions" },
            ].map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className="hover:text-blue-400 transition-colors duration-150 flex items-center gap-1.5 text-left"
                >
                  <span className="text-blue-500 text-xs">➔</span>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="space-y-4">
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-1">Clinic Information</h3>
          <ul className="space-y-3.5 text-sm text-slate-400">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <span>123 Wellness Road, Indore, Madhya Pradesh, India</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-5 h-5 text-blue-500 shrink-0" />
              <a href="tel:+919876543210" className="hover:text-white transition-colors">+91 9876543210</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-blue-500 shrink-0" />
              <a href="mailto:info@smilecareclinic.com" className="hover:text-white transition-colors">info@smilecareclinic.com</a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-slate-300">Mon – Sat: 9:00 AM – 8:00 PM</p>
                <p className="text-xs text-slate-500">Sundays: Emergency Cases Only</p>
              </div>
            </li>
          </ul>
        </div>

        {/* Newsletter & Booking Call to Action */}
        <div className="space-y-5">
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-1">Newsletter</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Subscribe to receive premium dental hygiene tips, orthodontic care guides, and exclusive clinic updates from Dr. Aryan Mehta.
          </p>
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for subscribing! We will send you our dental care newsletter shortly.");
              (e.target as HTMLFormElement).reset();
            }}
            className="flex gap-2"
          >
            <input
              type="email"
              placeholder="Your email address"
              required
              className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-blue-500 w-full"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Join
            </button>
          </form>
          <div className="pt-1">
            <button
              onClick={openBooking}
              className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-700 hover:to-sky-600 text-white font-semibold text-xs rounded-lg transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              <Calendar className="w-4 h-4" />
              Book Online Appointment
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800/80 text-center space-y-4">
        {/* Medical Disclaimer */}
        <p className="text-slate-500 text-[11px] leading-relaxed max-w-4xl mx-auto">
          <strong>Medical Disclaimer:</strong> This website is a demo portfolio presentation for the fictional clinic <em>SmileCare Dental Clinic</em>. Fictional characters (Dr. Aryan Mehta) and clinical details are for illustration purposes only. None of the reviews, prices, or diagnoses constitute real medical advice. Always seek the advice of your qualified healthcare provider with any questions regarding a medical or dental condition.
        </p>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs text-slate-500 font-medium">
          <button onClick={() => handleNavClick("privacy")} className="hover:text-slate-400">Privacy Policy</button>
          <span>•</span>
          <button onClick={() => handleNavClick("terms")} className="hover:text-slate-400">Terms & Conditions</button>
          <span>•</span>
          <button onClick={() => handleNavClick("admin")} className="hover:text-slate-400 text-blue-500">Doctor Admin Login</button>
        </div>

        <p className="text-slate-600 text-[11px] pt-2">
          &copy; {new Date().getFullYear()} SmileCare Dental Clinic Indore. Crafted with love. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
