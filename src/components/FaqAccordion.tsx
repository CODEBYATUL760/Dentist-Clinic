import { useState } from "react";
import { HelpCircle, Sparkles, ChevronDown, ChevronUp } from "lucide-react";

export default function FaqAccordion() {
  const [activeCategory, setActiveCategory] = useState<"all" | "general" | "implants" | "orthodontics" | "billing">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: "general",
      q: "How often should I visit SmileCare Dental Clinic for a checkup?",
      a: "We recommend visiting Dr. Aryan Mehta every 6 months for a comprehensive clinical cleaning, scaling, and general checkup. Routine visits help diagnose issues like cavities or gingivitis before they require advanced root canal or surgical treatment."
    },
    {
      category: "implants",
      q: "Is the dental implant procedure painful?",
      a: "No. Dr. Aryan Mehta specializes in painless laser-assisted implant placement. Local anesthesia is administered to keep the site entirely numb. Post-operative discomfort is comparable to a minor extraction and is manageable with basic painkillers for 2 to 3 days."
    },
    {
      category: "orthodontics",
      q: "How do Clear Aligners compare to traditional metal braces?",
      a: "Clear Aligners (invisible braces) are removable, comfortable, and virtually invisible. They allow you to eat whatever food you want and brush/floss with ease. However, they must be worn for at least 22 hours daily to maintain therapeutic movement. Metal braces remain highly effective for extreme skeletal malocclusions."
    },
    {
      category: "billing",
      q: "Does SmileCare Clinic accept medical insurance or EMI facilities?",
      a: "While basic dental checkups are rarely covered by general health insurance, we offer interest-free (0% EMI) payment schemes for advanced orthodontic aligner cycles and full-arch implant restorations. We partner with Bajaj Finserv and major credit cards."
    },
    {
      category: "general",
      q: "What should I do during a dental emergency in Indore?",
      a: "If you experience severe toothaches, a knocked-out tooth, or gum hemorrhages, call our emergency hotline at **+91 9876543210** immediately. We accommodate same-day emergency walk-ins to relieve acute nerve pain."
    },
    {
      category: "implants",
      q: "How long does a full dental implant treatment take from start to finish?",
      a: "A typical implant cycle takes 3 to 6 months. Step 1 involves placing the titanium post in the jawbone. Then, we wait for osseointegration (bone fusion) for 3-4 months. Step 2 involves loading the custom aesthetic ceramic crown. (We also offer 'Same-Day Implants' for qualified bone profiles)."
    }
  ];

  const filtered = faqs.filter(
    (faq) => activeCategory === "all" || faq.category === activeCategory
  );

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      
      {/* Categories Bar */}
      <div className="flex flex-wrap gap-1.5 justify-center border-b border-slate-100 dark:border-slate-800 pb-5">
        {[
          { id: "all", label: "All Questions" },
          { id: "general", label: "General Care" },
          { id: "implants", label: "Implants & Restorations" },
          { id: "orthodontics", label: "Aligners & Braces" },
          { id: "billing", label: "Pricing & Billing" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveCategory(tab.id as any);
              setOpenIndex(null); // Reset
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeCategory === tab.id
                ? "bg-blue-600 text-white"
                : "bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Accordion drawers list */}
      <div className="space-y-3.5">
        {filtered.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index}
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm transition-all"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full text-left p-4 sm:p-5 flex justify-between items-center hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 text-blue-500 shrink-0" />
                  {faq.q}
                </span>
                {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 bg-slate-50/20 dark:bg-slate-950/20">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
}
