import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini API securely (server-side only)
let ai: GoogleGenAI | null = null;
try {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini Client initialized successfully.");
  } else {
    console.warn("GEMINI_API_KEY not defined or placeholder. Gemini features will run in high-quality fallback simulation mode.");
  }
} catch (err) {
  console.error("Error initializing Gemini client:", err);
}

// Dental Clinic Context for the AI Assistant
const CLINIC_PROMPT = `You are "SmileBot", the intelligent dental health assistant for SmileCare Dental Clinic in Indore, India.
Your goal is to assist patients with dental FAQs, treatment guidance, clinic information, and appointment recommendations.

CLINIC DETAILS:
- Name: SmileCare Dental Clinic
- Principal Doctor: Dr. Aryan Mehta (Senior Implantologist & Cosmetic Dentist, MDS, BDS, 15+ years experience)
- Contact Phone: +91 9876543210 (Has WhatsApp booking available)
- Contact Email: info@smilecareclinic.com
- Address: 123 Wellness Road, Indore, Madhya Pradesh, India (located in a premium commercial zone with parking)
- Working Hours: Monday to Saturday, 9:00 AM to 8:00 PM. Closed on Sundays except for pre-scheduled critical care.
- Key Specialties: Dental Implants, Cosmetic Smile Makeovers, Invisible Aligners (Invisalign partner), Root Canal Treatment, Pediatric Dentistry, and Emergency Pain Relief.

GUIDELINES FOR ANSWERS:
1. Be extremely polite, professional, caring, and reassuring. Dental anxiety is common, so your tone should always be comforting.
2. Provide informative answers regarding treatments like teeth whitening, crowns, braces, dentures, or extractions, explaining the procedure, symptoms, and care.
3. ALWAYS add a clear medical disclaimer when discussing symptoms: "Please note that this is general guidance. A physical clinical examination is necessary for an accurate diagnosis. I can help you schedule an appointment with Dr. Aryan Mehta right away."
4. If a user asks about pricing, you can provide typical starting rates (e.g. Scaling: ₹1,000+, Fillings: ₹1,500+, Implants: ₹25,000+, Root Canal: ₹4,000+) but stress that exact costs are customized during consultation.
5. Guide them to book an appointment if they have a specific issue or want to consult. Mention that booking can be done directly through our integrated appointment form on this website.
6. Keep your responses concise (under 200 words), well-structured with bullet points or paragraphs, and highly readable.
7. Use Indian Rupees (₹) as the currency since the clinic is in Indore, MP, India.`;

// Secured API Route for Dental Assistant Chat
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  // Fallback responses if Gemini is not configured or fails
  const fallbackResponse = (msg: string) => {
    const text = msg.toLowerCase();
    if (text.includes("implant")) {
      return `Dental Implants are a premier service at SmileCare Dental Clinic, led by Dr. Aryan Mehta. We offer high-quality titanium implants that act as permanent root replacements. 
Benefits include restored chewing power, natural appearance, and prevention of jawbone loss. 
*Estimated Price*: Starting from ₹25,000.
*Disclaimer*: Clinical examination & X-rays are required. Would you like to schedule an implant consultation?`;
    }
    if (text.includes("root canal") || text.includes("rct") || text.includes("pain")) {
      return `Severe pain, tooth sensitivity, or gum swelling could indicate the need for a Root Canal Treatment (RCT). Under Dr. Aryan Mehta, RCT is highly precise and virtually painless. 
*Estimated Price*: ₹3,500 - ₹6,000 depending on tooth complexity.
*Disclaimer*: Please schedule an appointment immediately for pain relief and evaluation. If this is an active dental emergency, you can call us directly at +91 9876543210.`;
    }
    if (text.includes("price") || text.includes("cost") || text.includes("fee")) {
      return `SmileCare Dental Clinic maintains transparent, competitive pricing:
• General Consultation: ₹300
• Dental Scaling & Polishing: ₹1,000 - ₹2,000
• Composites/Fillings: ₹1,200+
• Root Canal Treatment: ₹3,500+
• Dental Implants: ₹25,000+
• Invisible Aligners: ₹60,000+
We accept cards, UPI, and zero-cost EMI plans. Would you like to consult Dr. Aryan Mehta for a precise estimate?`;
    }
    if (text.includes("hour") || text.includes("time") || text.includes("open") || text.includes("sunday")) {
      return `SmileCare Dental Clinic is open from Monday to Saturday, between 9:00 AM and 8:00 PM. We are closed on Sundays, except for pre-arranged emergency surgical follow-ups. You can book an appointment using our online system anytime!`;
    }
    if (text.includes("doctor") || text.includes("aryan") || text.includes("mehta")) {
      return `Dr. Aryan Mehta is our Head Dental Surgeon with over 15 years of experience. He holds an MDS in Prosthodontics and Implantology and is a certified Invisalign Provider. He is renowned in Indore for his meticulous craftsmanship in smile designs and painless treatments.`;
    }
    return `Thank you for reaching out to SmileCare Dental Clinic! Dr. Aryan Mehta and our skilled team are here to help. 
We offer general dentistry, scaling, root canals, implants, braces, aligners, and cosmetic smile makeovers.
Would you like to ask about a specific treatment, or shall I guide you to book a clinical appointment? 
*Disclaimer*: For precise diagnostic advice, please book a physical checkup.`;
  };

  try {
    if (ai) {
      // Build up formatted prompt with history
      const formattedHistory = Array.isArray(history) 
        ? history.map((h: any) => `${h.role === "user" ? "Patient" : "SmileBot"}: ${h.text}`).join("\n") 
        : "";
      
      const fullPrompt = `${CLINIC_PROMPT}\n\n${formattedHistory ? `Conversation History:\n${formattedHistory}\n\n` : ""}Current Patient message: "${message}"\n\nSmileBot response:`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: fullPrompt,
        config: {
          temperature: 0.7,
        }
      });

      const responseText = response.text || fallbackResponse(message);
      return res.json({ reply: responseText });
    } else {
      // Mock / fallback response
      setTimeout(() => {
        return res.json({ reply: fallbackResponse(message) });
      }, 800);
    }
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    return res.json({ 
      reply: fallbackResponse(message) + "\n\n*(Note: Displaying fallback info due to a network connection timeout with the AI server)*" 
    });
  }
});

// Setup Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated.");
  } else {
    // Production serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static files serving ready.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
