import { 
  Treatment, 
  Appointment, 
  Doctor, 
  ContactMessage, 
  Blog, 
  Testimonial, 
  GalleryItem 
} from "../types";

// ==========================================
// PRE-SEEDED DENTAL TREATMENTS (All 20)
// ==========================================
const SEEDED_TREATMENTS: Treatment[] = [
  {
    id: "general-checkup",
    name: "General Checkup",
    category: "General",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Comprehensive clinical examination of your teeth, gums, and oral cavity, complete with modern diagnostic tools.",
    overview: "A regular comprehensive dental checkup is the cornerstone of preventative oral healthcare. Our team performs a thorough visual examination, screens for oral cancer, assesses your bite, and checks existing restorations to catch problems early before they cause pain.",
    symptoms: [
      "No active symptoms (recommended every 6 months)",
      "Mild or localized tooth sensitivity",
      "Minor gum redness or bleeding during brushing",
      "Bad breath that persists"
    ],
    benefits: [
      "Early detection of decay, gum disease, and oral cancer",
      "Prevents expensive future treatments",
      "Maintains optimal oral hygiene and fresh breath",
      "Customized preventative dental advice"
    ],
    procedure: [
      "Visual clinical examination of teeth and gums",
      "Bite assessment and jaw joint (TMJ) evaluation",
      "Digital intraoral X-rays (if required, low radiation)",
      "Comprehensive consultation and personalized treatment planning"
    ],
    duration: "30 - 45 Minutes",
    recoveryTime: "Immediate (Zero Downtime)",
    price: "₹300 - ₹500",
    faqs: [
      { q: "How often should I get a general dental checkup?", a: "We recommend a comprehensive clinical exam every 6 months to maintain absolute oral wellness." },
      { q: "Will I need X-rays during a general checkup?", a: "Only if required to examine between teeth or check root health. We use highly safe, digital low-radiation X-rays." }
    ]
  },
  {
    id: "scaling-polishing",
    name: "Scaling & Polishing",
    category: "General",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Advanced professional dental cleaning to eliminate hardened plaque (calculus) and surface stains.",
    overview: "Even with meticulous brushing, plaque can harden into stubborn tartar (calculus) which cannot be removed at home. Our professional scaling utilizes ultrasonic instruments to safely lift calculus off teeth, followed by polishing to smooth surface enamel and eliminate staining.",
    symptoms: [
      "Bleeding gums during flossing or brushing",
      "Hard yellow or dark deposits along the gumline",
      "Persistent bad breath (halitosis)",
      "Rough texture on back of teeth"
    ],
    benefits: [
      "Reverses active early-stage gum inflammation (gingivitis)",
      "Removes stains from coffee, tea, and tobacco",
      "Promotes stronger, healthier attachment of gums to teeth",
      "Refreshes breath instantly"
    ],
    procedure: [
      "Ultrasonic scaling to shatter and flush away hard calculus deposits",
      "Hand scaling for precise cleaning in deep, tight gum pockets",
      "Prophy-jet or paste polishing to smooth enamel and remove extrinsic stains",
      "Soothing anti-microbial gum massage and fluoride application"
    ],
    duration: "45 - 60 Minutes",
    recoveryTime: "Immediate (Mild temporary sensitivity for 2-3 hours)",
    price: "₹1,000 - ₹2,000",
    faqs: [
      { q: "Does dental scaling weaken or scrape off the tooth enamel?", a: "Not at all. Ultrasonic scalers use water vibration to break tartar, not enamel. It is highly safe and preserves healthy tooth structure." },
      { q: "How often do I need a scaling session?", a: "Typically twice a year, though patients with advanced gum tendencies may benefit from quarterly visits." }
    ]
  },
  {
    id: "teeth-cleaning",
    name: "Teeth Cleaning",
    category: "General",
    image: "https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Gentle hygiene cleaning designed for maintaining healthy gums and sparkling white teeth.",
    overview: "Teeth cleaning is a preventive routine hygiene procedure focused on removing soft biofilm, food debris, and light stains. It keeps the gum tissue firm, pink, and healthy while offering a clean, sparkling sensation.",
    symptoms: [
      "Slight yellowing or dull appearance of teeth",
      "Mild sticky plaque accumulation",
      "Need for a routine oral refresh"
    ],
    benefits: [
      "Keeps teeth clean, bright, and smooth",
      "Maintains clean gums to prevent gingivitis",
      "Leaves mouth feeling incredibly clean and fresh",
      "Ideal routine upkeep for children and adults alike"
    ],
    procedure: [
      "Oral hygiene assessment",
      "Gentle plaque removal using micro-rotary brushes",
      "Fluoride varnish application to reinforce tooth defense",
      "Proper flossing and brushing training"
    ],
    duration: "30 Minutes",
    recoveryTime: "Immediate",
    price: "₹800 - ₹1,500",
    faqs: [
      { q: "Is teeth cleaning painful?", a: "Not at all. It is a completely non-invasive, comfortable hygiene process that most patients find very relaxing." }
    ]
  },
  {
    id: "root-canal",
    name: "Root Canal Treatment",
    category: "Surgical",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Pain-free micro-endodontic therapy to save severely decayed, infected, or aching teeth.",
    overview: "A root canal is a highly effective, teeth-saving procedure performed when the internal tooth pulp (containing nerves and blood vessels) becomes inflamed or infected due to deep decay or trauma. Under local anesthesia, the infected tissue is carefully sterilized and sealed.",
    symptoms: [
      "Sharp, throbbing, or continuous toothache",
      "Pain when chewing or applying bite pressure",
      "Lingering sensitivity to hot or cold food and drinks",
      "Swelling in nearby gums, or a pimple-like bump on the gum"
    ],
    benefits: [
      "Eliminates severe dental pain instantly",
      "Saves your natural tooth, avoiding the need for extraction",
      "Prevents the spread of infection to surrounding jawbone",
      "Restores normal biting force and speech"
    ],
    procedure: [
      "Administration of local anesthesia for a completely painless session",
      "Creating a tiny access opening in the crown of the tooth",
      "Cleaning, reshaping, and sterilizing the root canals using rotary files",
      "Filling and sealing the canals with biocompatible gutta-percha",
      "Preparing the tooth for a supportive permanent dental crown"
    ],
    duration: "1 - 2 Sessions (60 mins per session)",
    recoveryTime: "1 - 2 Days (Mild soreness easily managed with medication)",
    price: "₹3,500 - ₹6,500",
    faqs: [
      { q: "Is a root canal treatment painful?", a: "With modern local anesthetics, the procedure is no more uncomfortable than getting a standard filling. It actually relieves pain, rather than causing it." },
      { q: "Is a dental crown always necessary after RCT?", a: "Yes, in most cases. RCT removes the internal blood supply, making the tooth brittle. A crown acts as a protective shield to prevent fracture." }
    ]
  },
  {
    id: "dental-filling",
    name: "Dental Filling",
    category: "General",
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Natural-looking composite resin restorations to treat dental decay (cavities) and minor fractures.",
    overview: "We use premium composite resin fillings that match your natural tooth shade perfectly. The decayed portion of the tooth is gently removed, and the tooth-colored composite is layered, shaped, and cured with a specialized light to restore complete integrity.",
    symptoms: [
      "Visible black or brown spots/cavities on teeth",
      "Food catching between teeth",
      "Sharp sensation when eating sweet, hot, or cold foods",
      "Minor chipped edges on a tooth"
    ],
    benefits: [
      "Completely metal-free, matching natural tooth shade",
      "Bonds directly to the tooth, requiring less enamel removal",
      "Restores tooth strength and prevents decay progression",
      "Long-lasting and highly durable"
    ],
    procedure: [
      "Numbing the tooth (if decay is deep) and removing decayed structure",
      "Conditioning the tooth surface to optimize bonding",
      "Layering and shaping the tooth-colored composite resin material",
      "Curing the material with a high-intensity UV blue light",
      "Polishing the filling to blend seamlessly with natural anatomy"
    ],
    duration: "20 - 40 Minutes per tooth",
    recoveryTime: "Immediate (Avoid chewing until local anesthetic wears off)",
    price: "₹1,200 - ₹2,500",
    faqs: [
      { q: "How long do composite tooth-colored fillings last?", a: "With good oral hygiene and regular cleanings, they typically last 7 to 10 years." },
      { q: "Can I replace my old silver amalgam fillings with composite?", a: "Absolutely. We safely remove old silver fillings and replace them with aesthetic, biocompatible composites." }
    ]
  },
  {
    id: "dental-crowns",
    name: "Dental Crowns",
    category: "Cosmetic",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Custom-crafted protective 'caps' to restore the strength, size, and aesthetics of damaged teeth.",
    overview: "A dental crown is a custom-fit cover that encases a damaged or weak tooth. We offer premium materials including Zirconia, E-Max Ceramic, and Porcelain-Fused-to-Metal (PFM) to deliver custom crowns that match natural dental contours and function flawlessly.",
    symptoms: [
      "Weak, cracked, or severely worn down teeth",
      "Following a Root Canal Treatment",
      "Large fillings with minimal remaining tooth structure",
      "Cosmetically misshapen or discolored teeth"
    ],
    benefits: [
      "Fully protects vulnerable teeth from cracking apart",
      "Beautifully blends with your surrounding teeth",
      "Exceptional chewing durability and biological safety",
      "Restores a fully functional, symmetric smile"
    ],
    procedure: [
      "Reshaping the target tooth to accommodate the crown shell",
      "Taking highly accurate digital or physical silicone impressions",
      "Placing an aesthetic temporary crown to protect the tooth",
      "Precision custom fabrication of the crown in our partner lab",
      "Permanent cementing and bite calibration of the custom crown"
    ],
    duration: "2 Sessions (spread over 3-4 days)",
    recoveryTime: "1 Day (Mild gum tenderness around the prepped area)",
    price: "₹5,000 - ₹15,000 per crown",
    faqs: [
      { q: "What is the difference between Zirconia and Ceramic crowns?", a: "Zirconia is virtually indestructible and highly suited for back molars. E-Max Ceramic offers unparalleled lifelike translucency, making it best for front smile zones." }
    ]
  },
  {
    id: "dental-bridges",
    name: "Dental Bridges",
    category: "Cosmetic",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Symmetric restorative bridges to fill gaps left by one or more missing consecutive teeth.",
    overview: "A dental bridge consists of custom artificial teeth (pontics) anchored securely in place by healthy adjacent teeth (abutments) capped on either side. It successfully bridges the gap, preventing adjacent teeth from tilting out of alignment.",
    symptoms: [
      "One or more missing consecutive teeth",
      "Difficulty chewing or speaking due to tooth loss",
      "Sinking of cheeks or changing facial structure"
    ],
    benefits: [
      "Restores natural chewing, biting, and speech clarity",
      "Maintains facial shape and prevents cheek collapse",
      "Locks neighboring teeth in place, keeping your bite stable",
      "Highly stable, non-removable aesthetic solution"
    ],
    procedure: [
      "Preparing adjacent healthy teeth by shaping them for support crowns",
      "Recording detailed impressions for custom laboratory fabrication",
      "Placing a comfortable temporary dental bridge",
      "Permanently bonding the customized, high-strength bridge"
    ],
    duration: "2 Sessions (spread over 4-5 days)",
    recoveryTime: "1 - 2 Days",
    price: "₹12,000 - ₹35,000 (Based on number of units)",
    faqs: [
      { q: "How do I clean underneath a dental bridge?", a: "We teach you to use specialized dental floss threaders or water flossers to clean under the artificial pontics and keep gums healthy." }
    ]
  },
  {
    id: "dental-implants",
    name: "Dental Implants",
    category: "Surgical",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=600",
    shortDesc: "The gold standard for permanent tooth replacement, replicating a natural tooth root and crown.",
    overview: "Dental implants are biologically friendly titanium posts surgically positioned into the jawbone beneath your gums. Once healed, they fuse with your bone (osseointegration) to act as a rock-solid anchor for an aesthetic custom crown, behaving exactly like a real tooth.",
    symptoms: [
      "Single or multiple missing teeth",
      "Loose, uncomfortable, or slipping dentures",
      "Inability to chew properly or speak clearly",
      "Bone loss in the jaw due to long-term tooth loss"
    ],
    benefits: [
      "Lasts a lifetime with proper hygiene and clinical care",
      "Saves healthy adjacent teeth (no bridging or cutting required)",
      "Stimulates jawbone health, preventing facial bone shrinkage",
      "Provides absolute bite stability to eat whatever you want"
    ],
    procedure: [
      "Comprehensive 3D CBCT digital bone scan and surgical planning",
      "Gentle surgical placement of the titanium implant post under local anesthesia",
      "Healing period of 3-4 months for bone fusion (osseointegration)",
      "Placement of a support abutment and taking a crown impression",
      "Fixing the final customized, lifelike ceramic or zirconia crown"
    ],
    duration: "Multiphase (Typically 3 - 6 Months overall)",
    recoveryTime: "3 - 5 Days after surgery (Minimal swelling, manageable comfort)",
    price: "₹25,000 - ₹45,000 per implant",
    faqs: [
      { q: "Are dental implants safe?", a: "Implant titanium is highly biocompatible and has been used in orthopedics and dentistry for decades with over a 95% success rate." },
      { q: "Can I get implants if I have low bone volume?", a: "Yes, we can perform simple bone grafting or sinus lifts prior to or during implant placement to ensure sufficient support." }
    ]
  },
  {
    id: "braces",
    name: "Traditional Braces",
    category: "Orthodontic",
    image: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Time-tested metal and ceramic orthodontic braces to treat teeth alignment, crowding, and bite issues.",
    overview: "Orthodontic braces utilize safe, progressive pressure to guide teeth into perfect alignment. We offer high-quality metal brackets, as well as tooth-colored ceramic brackets that are highly discreet and comfortable for teens and adults.",
    symptoms: [
      "Crooked, rotated, or crowded teeth",
      "Excessive gaps or spacing between teeth",
      "Overbite, underbite, crossbite, or open bite",
      "Difficulty chewing or jaw alignment discomfort"
    ],
    benefits: [
      "Corrects even highly complex jaw alignment issues",
      "Enhances facial aesthetics and symmetry significantly",
      "Improves oral health (aligned teeth are much easier to brush and floss)",
      "Boosts long-term self-confidence"
    ],
    procedure: [
      "Orthodontic records (impressions, facial photos, and lateral cephalometric X-rays)",
      "Thorough tooth preparation and bonding of brackets to the enamel",
      "Inserting and tensioning the archwire using aesthetic bands",
      "Regular adjustments every 4-6 weeks to monitor and advance progress"
    ],
    duration: "12 - 24 Months (Depending on severity)",
    recoveryTime: "2 - 3 Days after adjustments (Mild soreness resolved with soft diet)",
    price: "₹25,000 - ₹50,000 (Metal vs Ceramic)",
    faqs: [
      { q: "Am I too old to get orthodontic braces?", a: "Not at all! Orthodontic teeth movement can be successfully performed at any age as long as your gums and bone support are healthy." }
    ]
  },
  {
    id: "invisible-aligners",
    name: "Invisible Aligners",
    category: "Orthodontic",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Premium clear, removable trays (Invisalign partner) to align teeth with zero metal components.",
    overview: "Invisible aligners are custom-designed, medical-grade clear plastic trays that fit snugly over your teeth. Virtually invisible to others, you wear them for 22 hours a day and remove them easily when eating, brushing, and flossing.",
    symptoms: [
      "Mild to moderate crowding or spacing",
      "Seeking a highly discreet, professional teeth alignment solution",
      "Wanting to eat normal foods without wire food traps"
    ],
    benefits: [
      "100% aesthetic — virtually invisible in photos and meetings",
      "Fully removable for easy eating and impeccable brushing",
      "No painful metal brackets or poking wire emergencies",
      "Advanced 3D digital visualization of your progress before you start"
    ],
    procedure: [
      "3D digital intraoral scanning of your teeth (no messy putty)",
      "Computerized simulation mapping your exact step-by-step teeth movement",
      "Fabrication of a custom series of clear biocompatible aligners",
      "Changing to a new set of aligner trays at home every 10-14 days"
    ],
    duration: "6 - 18 Months",
    recoveryTime: "Immediate (Mild pressure felt for 1 day upon starting a new tray set)",
    price: "₹60,000 - ₹1,500,000",
    faqs: [
      { q: "Can I drink hot liquids with aligners on?", a: "No. You should remove aligners before consuming hot liquids or sugary drinks to prevent tray warping or trapping sugar." }
    ]
  },
  {
    id: "smile-makeover",
    name: "Smile Makeover",
    category: "Cosmetic",
    image: "https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&q=80&w=600",
    shortDesc: "A complete, personalized aesthetic transformation combining multiple advanced cosmetic procedures.",
    overview: "Our signature Smile Makeover is a bespoke aesthetic treatment plan tailored to achieve your dream smile. Combining digital smile design (DSD), veneers, whitening, and gum contouring, we reconstruct facial harmony, lip support, and teeth symmetry.",
    symptoms: [
      "Multiple chipped, crooked, worn, or yellowed teeth",
      "Self-consciousness about smiling in public or photos",
      "Uneven gum lines or gummy smile"
    ],
    benefits: [
      "Incredible boost to charisma and self-esteem",
      "Symmetric, sparkling white teeth aligned with facial features",
      "Utilizes digital previews to design your smile together with you",
      "Rejuvenates your entire facial profile"
    ],
    procedure: [
      "High-definition photography and digital smile design mapping",
      "Cosmetic trial (mock-up) placed directly in the mouth for your feedback",
      "Executing required preps (veneers, crowns, or laser gum lift)",
      "Placement and calibration of customized permanent restorations"
    ],
    duration: "2 - 3 Weeks (Spread over 2-3 sessions)",
    recoveryTime: "2 - 4 Days (Minimal adaptation period)",
    price: "₹50,000 - ₹1,50,000 (Based on customization)",
    faqs: [
      { q: "What is Digital Smile Design?", a: "It is an advanced computer imaging system that allows us to design your new teeth on screen and print a 3D trial smile so you can test drive it before we begin." }
    ]
  },
  {
    id: "teeth-whitening",
    name: "Teeth Whitening",
    category: "Cosmetic",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600",
    shortDesc: "In-office laser-activated teeth whitening to brighten your smile up to 8 shades in one hour.",
    overview: "Get a radiant smile with our advanced Zoom! Laser Whitening. Under careful protective isolation of your gums, we apply a professional-strength hydrogen peroxide gel, activated by a specialized blue light to break down deep-set stains and discoloration.",
    symptoms: [
      "Dull, stained, or yellowed teeth due to age",
      "Stains from tea, coffee, wine, or smoking",
      "Upcoming wedding, interview, or special event"
    ],
    benefits: [
      "Fast, dramatic results (up to 8 shades lighter in just 45-60 minutes)",
      "Safe, clinically supervised process that protects tooth enamel",
      "Lowers teeth sensitivity compared to over-the-counter whitening kits",
      "Long-lasting brightness with minimal maintenance"
    ],
    procedure: [
      "Polishing teeth to remove superficial plaque and debris",
      "Applying a liquid dam to safely shield and protect your gums",
      "Applying professional whitening gel to teeth surfaces",
      "Activating the gel with a specialized cool-temperature laser light",
      "Applying an organic desensitizing gel for absolute comfort"
    ],
    duration: "45 - 60 Minutes",
    recoveryTime: "Immediate (Avoid staining foods like turmeric or coffee for 48 hours)",
    price: "₹5,000 - ₹9,000",
    faqs: [
      { q: "Will teeth whitening make my teeth permanently sensitive?", a: "No. Any sensitivity is temporary and disappears completely within 24 to 48 hours. We use specialized desensitizers to prevent discomfort." }
    ]
  },
  {
    id: "dental-veneers",
    name: "Dental Veneers",
    category: "Cosmetic",
    image: "https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Ultra-thin custom porcelain shells bonded to the front of teeth for a flawless Hollywood smile.",
    overview: "Dental veneers are micro-thin porcelain or composite facings permanently bonded to the front surface of your teeth. They instantaneously correct discoloration, gaps, chips, and mild misalignments with lifelike translucency and light-reflection.",
    symptoms: [
      "Permanently stained or dark teeth that do not respond to whitening",
      "Chipped, worn, or uneven front teeth",
      "Persistent gaps between front teeth"
    ],
    benefits: [
      "Premium, stain-resistant porcelain material that remains white forever",
      "Requires minimal tooth prep, preserving natural structure",
      "Transforms color, shape, and alignment within days",
      "Looks completely natural with realistic translucent depth"
    ],
    procedure: [
      "Minimal surface preparation of front enamel (0.3mm to 0.5mm)",
      "Precise digital impressions of prep zones",
      "Custom fabrication of porcelain veneers in our premier lab",
      "Careful bonding using medical-grade light-cured resin cements"
    ],
    duration: "2 Sessions (spread over 5-7 days)",
    recoveryTime: "1 Day",
    price: "₹8,000 - ₹18,000 per veneer",
    faqs: [
      { q: "Are veneers permanent?", a: "Yes, porcelain veneers are a permanent restoration. They typically last 10 to 15 years with basic care and oral hygiene." }
    ]
  },
  {
    id: "tooth-extraction",
    name: "Tooth Extraction",
    category: "Surgical",
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Quick, painless, and completely sterile extraction of severely broken or un-restorable teeth.",
    overview: "While saving natural teeth is our absolute priority, some teeth are too compromised by deep fracture, decay, or gum disease to be saved. We perform quick, completely comfortable atraumatic extractions to safeguard your surrounding bone.",
    symptoms: [
      "Severely fractured, loose, or deeply decayed teeth",
      "Intolerable dental infection that cannot be cured by RCT",
      "Preparation for orthodontics (crowding management)"
    ],
    benefits: [
      "Stops active pain and halts the spread of infection immediately",
      "Atraumatic technique that preserves surrounding bone for future implants",
      "Quiet, comfortable, and sterile clinic environment",
      "Quick healing times"
    ],
    procedure: [
      "Complete local numbing for a painless extraction experience",
      "Gently loosening and removing the tooth using microscopic instruments",
      "Thoroughly cleaning and disinfecting the socket area",
      "Applying medical collagen packing or simple sutures to promote blood clotting"
    ],
    duration: "15 - 30 Minutes",
    recoveryTime: "2 - 3 Days",
    price: "₹1,000 - ₹3,000",
    faqs: [
      { q: "What should I eat after an extraction?", a: "Stick to cool, soft foods (like ice cream, yogurt, mashed potatoes, and smoothies) for the first 24 hours. Avoid hot drinks or using straws." }
    ]
  },
  {
    id: "wisdom-tooth",
    name: "Wisdom Tooth Removal",
    category: "Surgical",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Specialist surgical removal of painful, impacted, or crowded third molar wisdom teeth.",
    overview: "Wisdom teeth often grow at awkward angles (impacted) due to a lack of jaw space, causing pain, decay in adjacent molars, and cyst formation. Dr. Aryan Mehta specializes in micro-surgical, atraumatic extraction of impacted wisdom teeth under absolute comfort.",
    symptoms: [
      "Throbbing pain or pressure at the very back of the jaw",
      "Difficulty opening the mouth fully (trismus)",
      "Swelling, redness, or bad taste around the back gum flap",
      "Frequent food impaction and cavity behind the second molar"
    ],
    benefits: [
      "Provides complete and permanent relief from back-jaw pain",
      "Prevents severe damage and decay to adjacent healthy molar teeth",
      "Avoids gum infections (pericoronitis) and dental cysts",
      "Protects alignment from crowding pressure"
    ],
    procedure: [
      "In-depth evaluation with digital panoramic dental X-rays (OPG)",
      "Administration of deep local anesthesia and dental sedation (if requested)",
      "Making a tiny, precise incision to access and separate the impacted tooth",
      "Sterile irrigation of the socket and closing with dissolvable sutures"
    ],
    duration: "30 - 60 Minutes",
    recoveryTime: "3 - 5 Days (Moderate swelling is normal and resolves with cold packs)",
    price: "₹4,000 - ₹9,000",
    faqs: [
      { q: "Will I be put to sleep during wisdom tooth removal?", a: "Typically, local anesthesia is more than sufficient for a completely pain-free procedure. For anxious patients, we offer comforting oral conscious sedation." }
    ]
  },
  {
    id: "children-dentistry",
    name: "Children Dentistry",
    category: "Pediatric",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Gentle, stress-free dental care, dental sealants, and cavity fillings for kids in a fun, friendly space.",
    overview: "We believe in establishing positive dental attitudes early. Our pediatric services focus on painless preventive treatments like dental sealants (to protect chewing grooves) and fluoride therapy, delivered in a highly warm, child-friendly environment.",
    symptoms: [
      "Tooth pain or cavities in milk teeth",
      "Crooked erupting permanent teeth",
      "Routine first dental visit (recommended by age 1)"
    ],
    benefits: [
      "Eliminates dental phobia through child-centric psychology",
      "Prevents painful childhood decay and premature tooth loss",
      "Monitors jaw growth and teething timelines",
      "Builds life-long healthy oral habits"
    ],
    procedure: [
      "Friendly, non-intimidating clinical checkup and custom dental tour",
      "Gentle cleaning and stain-removal with fun berry-flavored pastes",
      "BPA-free dental cavity sealants or direct restorations (if cavities exist)",
      "Fun tooth-brushing demonstration and exciting clinic rewards"
    ],
    duration: "30 - 40 Minutes",
    recoveryTime: "Immediate",
    price: "₹500 - ₹2,000",
    faqs: [
      { q: "Why treat cavities in milk teeth if they will fall out anyway?", a: "Milk teeth hold the vital space for future permanent teeth. Premature loss of milk teeth leads to severe orthodontic crowding and can cause painful bone infections." }
    ]
  },
  {
    id: "dentures",
    name: "Custom Dentures",
    category: "Cosmetic",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Lightweight, highly comfortable full and partial removable dentures to restore missing teeth.",
    overview: "We fabricate premium BPS (Biofunctional Prosthetic System) and flexible Valplast dentures. Designed to fit snugly and mirror natural oral anatomy, our dentures restore chewing efficiency, facial support, and natural aesthetics.",
    symptoms: [
      "Multiple missing teeth or complete tooth loss",
      "Sinking of lips and facial cheeks",
      "Difficulty eating normal foods or articulating words"
    ],
    benefits: [
      "Affordable and non-surgical way to replace multiple missing teeth",
      "Supports cheeks and lips, creating a youthful facial profile",
      "Flexible, lightweight materials that prevent gum soreness",
      "Natural-looking acrylic base and premium composite teeth"
    ],
    procedure: [
      "Thorough examination of remaining teeth and mucosal tissues",
      "Highly detailed custom tray impressions to capture muscle movements",
      "Bite registration and trials in wax to customize aesthetics",
      "Delivering the comfortable, customized final denture and adjustment"
    ],
    duration: "3 - 4 Sessions (spread over 1 week)",
    recoveryTime: "1 - 2 Weeks adaptation period",
    price: "₹8,000 - ₹30,000 (Partial vs Full Set)",
    faqs: [
      { q: "Can I wear my dentures while sleeping?", a: "It is highly recommended to remove them at night to give your gum tissues a chance to rest and prevent fungal irritation." }
    ]
  },
  {
    id: "gum-treatment",
    name: "Gum Treatment",
    category: "General",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Advanced periodontal therapies including deep root planing to stop gum bleeding and bone loss.",
    overview: "Periodontitis (advanced gum disease) weakens the bone support holding your teeth. We perform specialized deep scaling and root planing (cleaning below the gumline on the root surfaces) along with localized laser therapy to stop infection and firm up loose teeth.",
    symptoms: [
      "Bleeding, swollen, tender, or puffy red gums",
      "Receding gums (teeth appearing longer)",
      "Slightly loose or shifting teeth",
      "Bad taste or pus discharge along the gums"
    ],
    benefits: [
      "Saves teeth from loosening and falling out due to bone loss",
      "Eliminates bad breath and stops gum bleeding completely",
      "Positively impacts cardiovascular and diabetic health (by lowering body inflammation)",
      "Promotes re-attachment of healthy gum fibers"
    ],
    procedure: [
      "Periodontal pocket measuring and bone mapping",
      "Deep scaling and microscopic root planing under local numbing",
      "Laser-assisted bacterial reduction inside gum pockets",
      "Prescribing specialized antiseptic pocket gels and healing rinses"
    ],
    duration: "1 - 2 Sessions",
    recoveryTime: "2 Days (Slight gum sensitivity to cold water)",
    price: "₹3,000 - ₹8,000",
    faqs: [
      { q: "Is gum disease curable?", a: "Gingivitis (early stage) is completely curable. Periodontitis (bone loss stage) cannot reverse lost bone, but our therapy successfully halts the disease, preventing tooth loss." }
    ]
  },
  {
    id: "oral-surgery",
    name: "Oral Surgery",
    category: "Surgical",
    image: "https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&q=80&w=600",
    shortDesc: "Advanced minor surgical treatments including cyst removal, operculectomy, and bone grafting.",
    overview: "We perform a variety of safe, hospital-grade sterile oral surgical treatments in-house. This includes bone augmentation (for dental implants), root resection (apicoectomy), and cyst enucleation, all utilizing microscopic surgical techniques.",
    symptoms: [
      "Persistent swelling or lesions in the jawbone",
      "Severe lack of bone width for dental implants",
      "Infections at the tip of root-treated teeth"
    ],
    benefits: [
      "Resolves complex internal dental infections successfully",
      "Enables patients with low bone mass to comfortably receive implants",
      "Sterile operating protocol ensuring safety and fast recovery",
      "Performed by certified oral and maxillofacial surgeon"
    ],
    procedure: [
      "Advanced digital radiography / CBCT evaluation",
      "Administering highly localized block anesthesia",
      "Precision, minimally invasive micro-incision surgery",
      "Placing sutures and giving comprehensive recovery instructions"
    ],
    duration: "45 - 90 Minutes",
    recoveryTime: "3 - 7 Days",
    price: "₹5,000 - ₹20,000",
    faqs: [
      { q: "Are surgical sutures dissolvable?", a: "Yes, we typically use advanced biocompatible dissolvable sutures that melt away on their own within 7 to 10 days." }
    ]
  },
  {
    id: "emergency-care",
    name: "Emergency Dental Care",
    category: "Surgical",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    shortDesc: "On-demand emergency care for knocked-out teeth, excruciating pain, abscesses, or trauma.",
    overview: "Dental emergencies can be incredibly stressful and painful. SmileCare provides immediate, same-day emergency appointments for direct relief from agonizing toothaches, broken teeth, facial trauma, jaw dislocations, or facial swelling.",
    symptoms: [
      "Severe, intolerable tooth pain that stops sleep",
      "A knocked-out or loose tooth due to sports or an accident",
      "Uncontrolled bleeding from gums or oral tissue",
      "Sudden, massive facial or jaw swelling"
    ],
    benefits: [
      "Immediate pain relief within minutes of arrival",
      "Saves knocked-out teeth if treated within the golden hour",
      "Halts life-threatening infections and massive dental abscesses",
      "Compassionate, urgent care with zero delay"
    ],
    procedure: [
      "Immediate fast-track triage and pain-relieving sedation/block",
      "Targeted emergency X-ray to diagnose the acute cause",
      "Performing immediate therapeutic intervention (RCT, extraction, or splinting)",
      "Prescribing highly effective pain relief and antibiotics"
    ],
    duration: "30 - 60 Minutes (Urgent priority)",
    recoveryTime: "Varies based on emergency treatment (Usually 1 - 2 days)",
    price: "₹1,000 - ₹5,000",
    faqs: [
      { q: "What should I do if my tooth is completely knocked out?", a: "Do not touch the root of the tooth. Gently rinse it with water, place it back into its socket or keep it in a glass of cold milk, and reach our clinic within 60 minutes for a high chance of re-saving it!" },
      { q: "Can I walk in for a dental emergency?", a: "Yes, absolutely. Call us at +91 9876543210 on your way so our surgical team can be fully prepped and ready for your arrival." }
    ]
  }
];

// ==========================================
// PRE-SEEDED DOCTOR PROFILE
// ==========================================
const SEEDED_DOCTOR: Doctor = {
  name: "Dr. Aryan Mehta",
  title: "Principal Dental Surgeon & Implantologist",
  image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=600",
  qualifications: [
    "MDS - Prosthodontics and Crown & Bridge (Gold Medalist)",
    "BDS - Bachelor of Dental Surgery (Government Dental College)",
    "Fellowship in Advanced Oral Implantology (ICOI, USA)",
    "Certified Aesthetic & Digital Smile Designer (Germany)"
  ],
  experience: "15+ Years of Clinical Excellence",
  specialization: [
    "Dental Implants & Bone Grafting",
    "Digital Cosmetic Smile Makeovers",
    "Painless Single-Visit Root Canal Treatment",
    "Invisible Aligners (Invisalign Platinum Partner)",
    "Full Mouth Rehabilitation"
  ],
  bio: "Dr. Aryan Mehta is a highly acclaimed, compassionate dental surgeon based in Indore, India. Guided by the philosophy of 'Painless Precision,' he has spent over 15 years transforming over 10,000 smiles. Dr. Mehta holds a Master of Dental Surgery (MDS) in Prosthodontics, graduating with the prestigious Gold Medal, and subsequently completed an advanced Fellowship in Implantology from the ICOI, USA. Known for his warm bedside manner, Dr. Mehta blends high-tech dental advancements (like Digital Smile Design and CAD/CAM crowns) with a gentle hand, ensuring that even the most anxious patients feel completely safe, understood, and relaxed.",
  achievements: [
    "Awarded 'Best Cosmetic Dentist in Madhya Pradesh' - Healthcare Excellence Awards",
    "Invisalign Platinum Elite Provider Status",
    "Published 12+ research papers in International Endodontic and Implantology Journals",
    "Successfully executed over 3,000+ titanium dental implants with a 98.7% success rate"
  ],
  languages: ["English", "Hindi", "Gujarati"],
  workingHours: [
    { days: "Monday – Saturday", hours: "9:00 AM – 8:00 PM" },
    { days: "Sunday", hours: "By Emergency Appointment Only" }
  ]
};

// ==========================================
// PRE-SEEDED TESTIMONIALS (Demo Patients)
// ==========================================
const SEEDED_TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    patientName: "Rajesh Sharma",
    treatmentName: "Dental Implants",
    rating: 5,
    comment: "I lost two molars years ago and struggled to chew. Dr. Aryan Mehta explained the dental implant procedure in detail. The surgery was completely painless and the final Zirconia crowns look and feel like my original teeth. Incredible hygiene standards at the clinic!",
    date: "2026-06-15",
    verified: true
  },
  {
    id: "t2",
    patientName: "Ananya Iyer",
    treatmentName: "Invisible Aligners",
    rating: 5,
    comment: "As a corporate consultant, I wanted crooked teeth aligned but hated metal braces. SmileCare suggested Invisible Aligners. In just 9 months, my teeth are perfectly aligned. Most people didn't even notice I was wearing aligners. Excellent mobile updates and service!",
    date: "2026-07-01",
    verified: true
  },
  {
    id: "t3",
    patientName: "Dr. Sunita Patel",
    treatmentName: "Smile Makeover",
    rating: 5,
    comment: "Being a medical professional myself, I am very critical of sterile environments. SmileCare Indore matches international clinical standards. Dr. Aryan designed my smile makeover with porcelain veneers. It looks extremely natural and elegant. Highly recommended!",
    date: "2026-05-20",
    verified: true
  },
  {
    id: "t4",
    patientName: "Amit Verma",
    treatmentName: "Root Canal Treatment",
    rating: 5,
    comment: "I walked into SmileCare in excruciating pain. They took me in immediately under their Emergency protocol. Dr. Aryan did a single-visit root canal and placed a crown. I felt zero pain. It's a gold standard dental clinic in Indore.",
    date: "2026-07-10",
    verified: true
  }
];

// ==========================================
// PRE-SEEDED CLINIC GALLERY
// ==========================================
const SEEDED_GALLERY: GalleryItem[] = [
  {
    id: "g1",
    title: "Luxury Reception & Waiting Lounge",
    category: "clinic",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    description: "Our soothing, spacious lounge designed with warm lighting and refreshments to alleviate dental anxiety."
  },
  {
    id: "g2",
    title: "Ultra-Modern Sterile Treatment Room",
    category: "clinic",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    description: "Fully loaded with ergonomic chairs, digital intraoral cameras, and modern water filtration lines."
  },
  {
    id: "g3",
    title: "Low-Radiation Digital CBCT Imaging",
    category: "equipment",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=800",
    description: "Advanced 3D jaw-scanning machinery to plan highly precise titanium dental implants."
  },
  {
    id: "g4",
    title: "Smile Transformations - Before/After",
    category: "before_after",
    image: "https://images.unsplash.com/photo-1512223792601-592a9809eed4?auto=format&fit=crop&q=80&w=800", // fallback combined
    beforeImage: "https://images.unsplash.com/photo-1579684389782-64d84b5e901d?auto=format&fit=crop&q=80&w=600", // prepped or misaligned
    afterImage: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=600", // bright white smile
    description: "A gorgeous aesthetic smile makeover combining whitening and custom ceramic veneers. Clearly marked demo transformation."
  },
  {
    id: "g5",
    title: "Professional Sterilization Autoclave Autozone",
    category: "equipment",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    description: "Class-B vacuum autoclaves ensuring 100% surgical-grade clinical instruments."
  }
];

// ==========================================
// PRE-SEEDED HEALTHCARE BLOGS
// ==========================================
const SEEDED_BLOGS: Blog[] = [
  {
    id: "b1",
    title: "5 Essential Care Tips for Your Invisible Aligners",
    category: "Orthodontics",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    summary: "Maintaining clear aligner hygiene is critical to prevent tooth staining, cavities, and bad breath. Discover how to care for your Invisalign trays properly.",
    content: "### How to Protect Your Clear Aligner Investment\n\nInvisible aligners are an incredible, state-of-the-art way to straighten your smile discreetly. However, because they sit snugly against your enamel for 22 hours a day, keeping both your trays and teeth immaculate is crucial.\n\n#### 1. Always Rinse When You Remove\nEvery single time you take out your aligner trays, rinse them immediately under lukewarm water. This prevents saliva and plaque from drying up and turning cloudy on the plastic.\n\n#### 2. Avoid Hot Water at All Costs\nAligners are custom-molded using medical-grade thermoplastic. Hot water will instantly warp and bend the plastic, rendering the aligner completely useless and disrupting your teeth alignment timeline.\n\n#### 3. Brush Your Teeth Before Re-inserting\nIf you eat a meal and pop your aligners back in without brushing, you trap food particles, sugars, and acids against your teeth. This is a fast track to rapid decay and tooth staining.\n\n#### 4. Clean with Gentle Non-abrasive Soap\nDo not use colored or abrasive toothpastes to clean your trays, as they can scratch the plastic and make it look dull and visible. Use mild antibacterial soap and a soft-bristled brush instead.",
    readTime: "4 Min Read",
    author: "Dr. Aryan Mehta",
    date: "2026-07-02"
  },
  {
    id: "b2",
    title: "Demystifying Root Canals: Why It's Virtually Painless Today",
    category: "Endodontics",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600",
    summary: "Root canal therapy has a reputation for being painful, but modern dentistry has made it as comfortable as a standard filling. Here is what actually happens.",
    content: "### Pain Relief, Not Pain Creation\n\nFor generations, the words 'Root Canal' have caused dental anxiety. But thanks to incredible technological leaps in local anesthesia, digital rotary endodontics, and microscopic techniques, getting a root canal is a highly comfortable, teeth-saving relief.\n\n#### What Actually Happens During a Root Canal?\nWhen a cavity reaches the inner chamber of your tooth, bacteria inflame the nerve, causing throbbing toothache. \n\n1. **Local Anesthesia**: We administer micro-precise local anesthesia. You won't feel anything except a light pressure.\n2. **Rotary Cleaning**: Using whisper-quiet titanium files, the infected pulp tissue is cleanly swept away.\n3. **Laser Sterilization**: We sterilize the empty micro-canals with anti-microbial laser flushes to ensure no bacteria remain.\n4. **Sealing**: The canals are filled with a rubber-like bio-compatible sealer called Gutta-Percha.\n\nBy treating the infection, a root canal completely eliminates your toothache while saving your natural chewing structure.",
    readTime: "5 Min Read",
    author: "Dr. Aryan Mehta",
    date: "2026-06-25"
  },
  {
    id: "b3",
    title: "Choosing Between Dental Implants and Dental Bridges",
    category: "Restorative Dentistry",
    image: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=600",
    summary: "Lost a tooth? Both implants and bridges are excellent restorative choices, but they differ in longevity, cost, and surgical requirement. Let's compare.",
    content: "### The Great Smile Restoration Debate\n\nMissing teeth can cause chewing difficulty, adjacent teeth shifting, and facial cheek collapse. Fortunately, modern restorative dentistry offers two spectacular choices: Dental Implants and Dental Bridges.\n\n| Feature | Dental Implants | Dental Bridges |\n|---|---|---|\n| **Surgical Need** | Yes (placed into jawbone) | No (anchored on neighboring teeth) |\n| **Neighboring Teeth Impact** | None (100% self-sustained) | Requires cutting enamel of neighboring teeth |\n| **Jawbone Health** | Excellent (stimulates bone growth) | Doesn't prevent jawbone shrinking |\n| **Average Lifespan** | Lifetime (30+ years) | 10 - 15 Years |\n| **Typical Cost** | Higher initial investment | Lower entry-level cost |\n\n#### Why Dental Implants are the Gold Standard\nAlthough dental implants require minor surgery and have a longer treatment phase, they do not require shaving down healthy adjacent teeth to build a support bridge. Implants mimic a real tooth root, sending vital biting signals to your jawbone which maintains your youthful facial structures forever.",
    readTime: "6 Min Read",
    author: "Dr. Aryan Mehta",
    date: "2026-05-18"
  }
];

// ==========================================
// MOCK APPOINTMENTS & MESSAGES STORAGE ENGINE
// ==========================================
const STORAGE_KEYS = {
  APPOINTMENTS: "smilecare_appointments",
  CONTACT_MESSAGES: "smilecare_contact_messages",
  TESTIMONIALS: "smilecare_testimonials",
  BLOGS: "smilecare_blogs",
  GALLERY: "smilecare_gallery",
};

export class DentalClinicDB {
  private static initStorage() {
    if (typeof window === "undefined") return;

    if (!localStorage.getItem(STORAGE_KEYS.APPOINTMENTS)) {
      // Pre-seed 3 demo appointments
      const initialAppointments: Appointment[] = [
        {
          id: "APT-9821-S",
          patientName: "Vikram Rathore",
          mobileNumber: "+91 9425112233",
          email: "vikram@gmail.com",
          age: 42,
          gender: "Male",
          treatmentId: "dental-implants",
          treatmentName: "Dental Implants",
          preferredDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0], // 2 days in future
          preferredTime: "11:00 AM",
          address: "Vijay Nagar, Indore",
          notes: "Interested in full molar replacement pricing.",
          status: "Approved",
          createdAt: new Date().toISOString()
        },
        {
          id: "APT-1123-S",
          patientName: "Megha Gupta",
          mobileNumber: "+91 9988776655",
          email: "megha.g@yahoo.com",
          age: 28,
          gender: "Female",
          treatmentId: "teeth-whitening",
          treatmentName: "Teeth Whitening",
          preferredDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // 1 day in future
          preferredTime: "04:30 PM",
          notes: "Need quick whitening before wedding next week.",
          status: "Pending",
          createdAt: new Date().toISOString()
        },
        {
          id: "APT-4482-S",
          patientName: "Karan Johar",
          mobileNumber: "+91 9112233445",
          email: "karan@gmail.com",
          age: 35,
          gender: "Male",
          treatmentId: "general-checkup",
          treatmentName: "General Checkup",
          preferredDate: new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0], // past date
          preferredTime: "10:00 AM",
          status: "Completed",
          createdAt: new Date(Date.now() - 86400000 * 4).toISOString()
        }
      ];
      localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(initialAppointments));
    }

    if (!localStorage.getItem(STORAGE_KEYS.CONTACT_MESSAGES)) {
      const initialMessages: ContactMessage[] = [
        {
          id: "MSG-001",
          name: "Rohan Kapoor",
          email: "rohan@outlook.com",
          phone: "+91 8877665544",
          subject: "Inquiry about Invisalign cost in Indore",
          message: "Hi, I wanted to understand if you support 0-interest EMI installment options for Invisible Aligners, and how many aligner boxes are usually included. Thank you.",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          status: "unread"
        },
        {
          id: "MSG-002",
          name: "Dr. Nisha Varghese",
          email: "nisha.v@gmail.com",
          phone: "+91 9425000011",
          subject: "Clinic Visit Inquiry",
          message: "Just wanted to ask if you are open on national holidays for dental hygiene checks.",
          createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
          status: "read"
        }
      ];
      localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(initialMessages));
    }

    if (!localStorage.getItem(STORAGE_KEYS.TESTIMONIALS)) {
      localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(SEEDED_TESTIMONIALS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.BLOGS)) {
      localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(SEEDED_BLOGS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.GALLERY)) {
      localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(SEEDED_GALLERY));
    }
  }

  // Treatments (Read-Only)
  static async getTreatments(): Promise<Treatment[]> {
    return SEEDED_TREATMENTS;
  }

  static async getTreatmentById(id: string): Promise<Treatment | undefined> {
    return SEEDED_TREATMENTS.find((t) => t.id === id);
  }

  // Doctor Details (Read-Only)
  static async getDoctorProfile(): Promise<Doctor> {
    return SEEDED_DOCTOR;
  }

  // Gallery (Read-Write)
  static async getGallery(): Promise<GalleryItem[]> {
    this.initStorage();
    const data = localStorage.getItem(STORAGE_KEYS.GALLERY);
    return data ? JSON.parse(data) : SEEDED_GALLERY;
  }

  static async addGalleryItem(item: Omit<GalleryItem, "id">): Promise<GalleryItem> {
    this.initStorage();
    const items = await this.getGallery();
    const newItem: GalleryItem = {
      ...item,
      id: `G-${Math.floor(Math.random() * 10000)}`,
    };
    items.unshift(newItem);
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(items));
    return newItem;
  }

  static async deleteGalleryItem(id: string): Promise<void> {
    this.initStorage();
    const items = await this.getGallery();
    const filtered = items.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.GALLERY, JSON.stringify(filtered));
  }

  // Testimonials (Read-Write)
  static async getTestimonials(): Promise<Testimonial[]> {
    this.initStorage();
    const data = localStorage.getItem(STORAGE_KEYS.TESTIMONIALS);
    return data ? JSON.parse(data) : SEEDED_TESTIMONIALS;
  }

  static async addTestimonial(testimonial: Omit<Testimonial, "id" | "date" | "verified">): Promise<Testimonial> {
    this.initStorage();
    const items = await this.getTestimonials();
    const newItem: Testimonial = {
      ...testimonial,
      id: `T-${Math.floor(Math.random() * 10000)}`,
      date: new Date().toISOString().split("T")[0],
      verified: false // Admin approves it later
    };
    items.unshift(newItem);
    localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(items));
    return newItem;
  }

  static async approveTestimonial(id: string): Promise<void> {
    this.initStorage();
    const items = await this.getTestimonials();
    const updated = items.map((item) => 
      item.id === id ? { ...item, verified: true } : item
    );
    localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(updated));
  }

  static async deleteTestimonial(id: string): Promise<void> {
    this.initStorage();
    const items = await this.getTestimonials();
    const filtered = items.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.TESTIMONIALS, JSON.stringify(filtered));
  }

  // Blogs (Read-Write)
  static async getBlogs(): Promise<Blog[]> {
    this.initStorage();
    const data = localStorage.getItem(STORAGE_KEYS.BLOGS);
    return data ? JSON.parse(data) : SEEDED_BLOGS;
  }

  static async addBlog(blog: Omit<Blog, "id" | "date">): Promise<Blog> {
    this.initStorage();
    const items = await this.getBlogs();
    const newItem: Blog = {
      ...blog,
      id: `B-${Math.floor(Math.random() * 10000)}`,
      date: new Date().toISOString().split("T")[0],
    };
    items.unshift(newItem);
    localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(items));
    return newItem;
  }

  static async deleteBlog(id: string): Promise<void> {
    this.initStorage();
    const items = await this.getBlogs();
    const filtered = items.filter((item) => item.id !== id);
    localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(filtered));
  }

  // Appointments (Read-Write)
  static async getAppointments(): Promise<Appointment[]> {
    this.initStorage();
    const data = localStorage.getItem(STORAGE_KEYS.APPOINTMENTS);
    return data ? JSON.parse(data) : [];
  }

  static async createAppointment(appointment: Omit<Appointment, "id" | "status" | "createdAt">): Promise<Appointment> {
    this.initStorage();
    const appointments = await this.getAppointments();
    
    // Generate simple ID like APT-5421-S
    const randNum = Math.floor(1000 + Math.random() * 9000);
    const newId = `APT-${randNum}-S`;

    const newAppointment: Appointment = {
      ...appointment,
      id: newId,
      status: "Pending",
      createdAt: new Date().toISOString()
    };

    appointments.unshift(newAppointment);
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(appointments));
    return newAppointment;
  }

  static async updateAppointmentStatus(id: string, status: Appointment["status"]): Promise<void> {
    this.initStorage();
    const appointments = await this.getAppointments();
    const updated = appointments.map((apt) => 
      apt.id === id ? { ...apt, status } : apt
    );
    localStorage.setItem(STORAGE_KEYS.APPOINTMENTS, JSON.stringify(updated));
  }

  // Contact Messages (Read-Write)
  static async getContactMessages(): Promise<ContactMessage[]> {
    this.initStorage();
    const data = localStorage.getItem(STORAGE_KEYS.CONTACT_MESSAGES);
    return data ? JSON.parse(data) : [];
  }

  static async createContactMessage(msg: Omit<ContactMessage, "id" | "createdAt" | "status">): Promise<ContactMessage> {
    this.initStorage();
    const messages = await this.getContactMessages();
    const newMsg: ContactMessage = {
      ...msg,
      id: `MSG-${Math.floor(100 + Math.random() * 900)}`,
      createdAt: new Date().toISOString(),
      status: "unread"
    };
    messages.unshift(newMsg);
    localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(messages));
    return newMsg;
  }

  static async markMessageRead(id: string): Promise<void> {
    this.initStorage();
    const messages = await this.getContactMessages();
    const updated = messages.map((m) => m.id === id ? { ...m, status: "read" as const } : m);
    localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(updated));
  }

  static async deleteMessage(id: string): Promise<void> {
    this.initStorage();
    const messages = await this.getContactMessages();
    const filtered = messages.filter((m) => m.id !== id);
    localStorage.setItem(STORAGE_KEYS.CONTACT_MESSAGES, JSON.stringify(filtered));
  }
}
