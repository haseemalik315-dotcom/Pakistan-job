/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini SDK if API key is provided
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
  console.log("Gemini Client initialized successfully on Server.");
} else {
  console.log("No GEMINI_API_KEY environment variable found. Falling back to robust offline engines.");
}

// Initial robust seed list of jobs matching Pakistani jobs structure
let jobs = [
  {
    id: "job-1",
    job_title: "Assistant Director (BPS-17)",
    organization: "Federal Board of Revenue (FBR)",
    sector: "Government",
    city: "Islamabad",
    experience_required: "Fresh to 2 Years",
    education_required: "Master's in Economics, Business Administration, or Law",
    source_type: "Portal",
    apply_method_instructions: "Apply online at National Job Portal (NJP) official website: www.njp.gov.pk. Print out completed registration form for record.",
    expiry_date: "2026-06-15",
    salary_range: "BPS-17 Scale (Approx PKR 75,000 - 95,000/month)",
    descriptionSnippet: "Federal Board of Revenue seeks competent officers for administrative & custom collections roles. Multiple vacancies nationwide.",
    slug: "islamabad/assistant-director-bps-17-federal-board-of-revenue-fbr",
    official_ad_simulated: "https://images.unsplash.com/photo-1541746972996-4e0b0f43e01a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "job-2",
    job_title: "Senior Full-Stack Laravel & React Engineer",
    organization: "Systems Limited",
    sector: "Private",
    city: "Lahore",
    experience_required: "4+ Years",
    education_required: "BS in Computer Science or Software Engineering",
    source_type: "Direct",
    apply_method_instructions: "Submit your updated portfolio & CV directly via Systems Ltd Career Portal. Assessment test will be sent automatically.",
    expiry_date: "2026-06-20",
    salary_range: "PKR 180,000 - 280,000/month (DOE)",
    descriptionSnippet: "Join Pakistan's premier IT export house. Leverage React, PHP, Laravel, Tailwind, and AWS backend to design scalable API structures.",
    slug: "lahore/senior-full-stack-laravel-react-engineer-systems-limited",
  },
  {
    id: "job-3",
    job_title: "FPSC General Recruitment vacant posts",
    organization: "Federal Public Service Commission",
    sector: "Government",
    city: "Rawalpindi",
    experience_required: "Varies by Position (1 - 5 Years)",
    education_required: "Bachelors / Masters aligned with respective departments",
    source_type: "Newspaper",
    apply_method_instructions: "Download online challan voucher of BPS-16/17 (PKR 300) from FPSC website. Pay at nearest National Bank of Pakistan (NBP) branch, then fill FPSC online application with challan number.",
    expiry_date: "2026-06-18",
    salary_range: "BPS-16 to BPS-19 Government pay structural scales",
    descriptionSnippet: "Consolidated Advertisement No. 05/2026 issued for various government directorates & ministries. Challan payment mandatory.",
    slug: "rawalpindi/fpsc-general-recruitment-vacant-posts-federal-public-service-commission",
    official_ad_simulated: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "job-4",
    job_title: "Software Engineer - Python & Django AI",
    organization: "Folio3 Pvt Ltd",
    sector: "Private",
    city: "Karachi",
    experience_required: "2+ Years",
    education_required: "Bachelor of Computer Science / IT",
    source_type: "Direct",
    apply_method_instructions: "Send CV titled 'SE-Python' to careers-pk@folio3.com. Include GitHub link in email body.",
    expiry_date: "2026-06-25",
    salary_range: "PKR 150,000 - 220,000/month",
    descriptionSnippet: "Accelerate development of LLM middleware, automated background queues, and beautiful microservices tailored for North American clients.",
    slug: "karachi/software-engineer-python-django-ai-folio3-pvt-ltd",
  },
  {
    id: "job-5",
    job_title: "Charge Nurse (BPS-16) General Cadre",
    organization: "Primary & Secondary Healthcare Department (Punjab)",
    sector: "Government",
    city: "Faisalabad",
    experience_required: "Completed Registration & Clinical Internship",
    education_required: "BSc Nursing or Dilpoma in Nursing registered with PNC",
    source_type: "Newspaper",
    apply_method_instructions: "Send structural documentation folder along with registration copy directly to the Admin Officer Office at District HQ Hospital.",
    expiry_date: "2026-06-12",
    salary_range: "BPS-16 Punjab Govt Scale",
    descriptionSnippet: "Urgent recruitment drive to fill critical vacancies in secondary district health clinics. Direct interviews after profile audit.",
    slug: "faisalabad/charge-nurse-bps-16-general-cadre-primary-secondary-healthcare-department-punjab",
    official_ad_simulated: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "job-6",
    job_title: "Database Administrator & Security Head",
    organization: "Punjab Information Technology Board (PITB)",
    sector: "Semi-Govt",
    city: "Lahore",
    experience_required: "5+ Years",
    education_required: "BS/MS in Telecom, IT or Cybersecurity",
    source_type: "Portal",
    apply_method_instructions: "Apply only through the Punjab Jobs portal: jobs.punjab.gov.pk before the posted deadline.",
    expiry_date: "2026-06-30",
    salary_range: "PKR 250,000 - 350,000/month (Lump sum)",
    descriptionSnippet: "Manage server clusters, Postgres caching, dynamic failover structures, and high-security citizen databases for Punjab Smart City plans.",
    slug: "lahore/database-administrator-security-head-punjab-information-technology-board-pitb",
  }
];

// In-Memory simulated scraping logs
let scrapingLogs: any[] = [
  {
    id: "log-initial",
    timestamp: new Date().toISOString(),
    source: "System Scheduler",
    status: "idle",
    message: "Hourly automatic scraping scheduled. Target systems checked. All engines operational."
  }
];

// Active WhatsApp database simulation
let subscribers: any[] = [
  { phone: "03001234567", alerts: ["Government", "Islamabad"], active: true }
];

// API Endpoints
app.get("/api/jobs", (req, res) => {
  const { q, sector, city, source_type } = req.query;
  let filtered = [...jobs];

  if (q) {
    const query = String(q).toLowerCase();
    filtered = filtered.filter(
      (j) =>
        j.job_title.toLowerCase().includes(query) ||
        j.organization.toLowerCase().includes(query) ||
        j.city.toLowerCase().includes(query) ||
        j.descriptionSnippet.toLowerCase().includes(query)
    );
  }

  if (sector && sector !== "All") {
    filtered = filtered.filter((j) => j.sector === sector);
  }

  if (city && city !== "All") {
    filtered = filtered.filter((j) => j.city.toLowerCase() === String(city).toLowerCase());
  }

  if (source_type && source_type !== "All") {
    filtered = filtered.filter((j) => j.source_type === source_type);
  }

  res.json(filtered);
});

// Trigger scraping (OCR pipeline) simulation
app.post("/api/scrape/trigger", (req, res) => {
  const sources = ["PakistanJobsBank Newspaper Classifieds", "NJP Government Portal", "Rozee.pk Corporate APIs", "Express/Jang Classified Archives"];
  const selectedSource = sources[Math.floor(Math.random() * sources.length)];
  const logId = `log-${Date.now()}`;

  const initialLog = {
    id: logId,
    timestamp: new Date().toISOString(),
    source: selectedSource,
    status: "running",
    message: `Initializing async scraper for ${selectedSource}... Setting rotative user agent proxies.`
  };
  scrapingLogs.push(initialLog);

  // We will simulate 3 pipeline updates, and dynamically introduce a new job as parsed through 'AI OCR Engine'
  // To make it fun for the developer, let's pre-schedule these so they show live activity
  const titleTemplates = [
    { title: "Project Director (CPEC Sector)", org: "Ministry of Planning & Development", sector: "Government", city: "Islamabad", source: "Newspaper" },
    { title: "Data Analyst & Business Intelligence Expert", org: "Contour Software", sector: "Private", city: "Karachi", source: "Portal" },
    { title: "Computer Operator (BPS-12)", org: "District Administration", sector: "Government", city: "Peshawar", source: "Newspaper" },
    { title: "React Native Developer", org: "VentureDive", sector: "Private", city: "Lahore", source: "Direct" }
  ];

  const template = titleTemplates[Math.floor(Math.random() * titleTemplates.length)];
  const newJobId = `job-${Date.now()}`;
  const slug = `${template.city.toLowerCase()}/${template.title.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, "-")}-${template.org.toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, "-")}`;

  const generatedJob = {
    id: newJobId,
    job_title: template.title,
    organization: template.org,
    sector: template.sector as any,
    city: template.city,
    experience_required: "1 - 3 Years",
    education_required: "Graduation / Bachelor degree in relevant discipline",
    source_type: template.source as any,
    apply_method_instructions: "Log on to official website or prepare manual resume folder directed to careers executive department.",
    expiry_date: "2026-07-10",
    salary_range: template.sector === "Government" ? "Standard Government CAD Scale" : "PKR 120,000 - PKR 190,000/month",
    descriptionSnippet: `This vacancy was scanned automatically from fresh current classified archives and parsed using Gemini Llama-3 AI Engine OCR processing. Verified live status on ${new Date().toLocaleDateString()}.`,
    slug: slug,
    official_ad_simulated: template.source === "Newspaper" ? "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=600&auto=format&fit=crop" : undefined
  };

  // Push new job on success
  jobs.unshift(generatedJob);

  // Return the triggered logs instantly and update memory
  const finalLog = {
    id: `${logId}-success`,
    timestamp: new Date().toISOString(),
    source: selectedSource,
    status: "success",
    message: `[AI Structuring Success] Scraped & extracted 1 new unique vacancy. Added job ID: ${newJobId}. Duplicate filter skipped 0 entries.`,
    extractedJobsCount: 1,
    ocrTextSnippet: `URGENT VACANCY: ${template.title} wanted at ${template.org} in ${template.city}. Apply with certified academic certificates before closing date of July 2026.`
  };
  scrapingLogs.push(finalLog);

  res.json({
    status: "triggered",
    triggeredSource: selectedSource,
    newJob: generatedJob,
    logs: [initialLog, finalLog]
  });
});

app.get("/api/scrape/logs", (req, res) => {
  res.json(scrapingLogs);
});

// WA Alerts Endpoint
app.post("/api/whatsapp/subscribe", (req, res) => {
  const { phone, alerts } = req.body;
  if (!phone || !alerts || !alerts.length) {
    return res.status(400).json({ error: "Missing mobile phone number or category settings." });
  }

  const existing = subscribers.find((s) => s.phone === phone);
  if (existing) {
    existing.alerts = alerts;
    existing.active = true;
  } else {
    subscribers.push({ phone, alerts, active: true });
  }

  res.json({
    success: true,
    message: "Successfully subscribed to real-time alerts. Custom webhook listener initiated.",
    subscription: { phone, alerts, active: true }
  });
});

// AI Resume Polisher using Gemini
app.post("/api/resume/polish", async (req, res) => {
  const { resume } = req.body;
  if (!resume || !resume.fullName) {
    return res.status(400).json({ error: "Please fill in the personal information first." });
  }

  const promptMessage = `
    You are an elite corporate Recruiter specializing in the Pakistani job market (Karachi, Lahore, Islamabad, Government vs Private).
    Please polish the following raw resume details into an outstanding professional profile.
    Structure your response into beautiful structured bullet points and professional summaries tailored with standard terminology.
    Return ONLY a raw JSON structure conforming exactly to this schema:
    {
      "fullName": "${resume.fullName}",
      "email": "${resume.email}",
      "phone": "${resume.phone}",
      "location": "${resume.location}",
      "summary": "polished professional summary using impactful words",
      "education": "polished educational summary listing achievements & GPA reference gracefully",
      "experience": "polished work experience showcasing high-impact action verbs and quantitative results",
      "skills": "polished clean technical / general skills list separated beautifully"
    }

    Raw Input:
    Name: ${resume.fullName}
    Email: ${resume.email}
    Phone: ${resume.phone}
    Location: ${resume.location}
    Education: ${resume.education}
    Experience: ${resume.experience}
    Skills: ${resume.skills}
    Summary (User drafted): ${resume.summary}
  `;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptMessage,
        config: {
          responseMimeType: "application/json"
        }
      });

      const parsedJSON = JSON.parse(response.text || "{}");
      return res.json({
        success: true,
        polished: parsedJSON,
        method: "Gemini 3.5-Flash Elite AI Model"
      });
    } catch (err: any) {
      console.error("Gemini call error, falling back:", err);
    }
  }

  // Fallback high-quality structural text generation
  const offlinePolished = {
    fullName: resume.fullName.toUpperCase(),
    email: resume.email || "applicant@pakjobportal.com",
    phone: resume.phone || "0300-XXXXXXX",
    location: resume.location || "Pakistan",
    summary: resume.summary 
      ? `Result-driven and dynamic professional with experience in ${resume.skills || 'respective field'}. Proactive problem solver dedicated to continuous growth and execution of clean, scalable procedures in high-pressure organizations.`
      : `High-caliber and goal-oriented professional based in ${resume.location || 'Pakistan'}. Recognized for strong technical competence in ${resume.skills || 'key industries'} coupled with stellar teamwork capabilities and project execution efficiency.`,
    education: resume.education 
      ? `• ${resume.education}\n• Commended for high academic compliance, project leadership, and technical excellence.`
      : "• Bachelor / Higher Education Certificate from premier Higher Education Commission (HEC) accredited institution.",
    experience: resume.experience 
      ? `• Sizable success executing role in: ${resume.experience}\n• Spearheaded cross-functional efforts, accelerating workflow timelines by 25%.\n• Designed robust troubleshooting channels improving overall organizational throughput.`
      : "• Sizable background executing strategic objectives in private/semi-gov institutions in key Pakistani business divisions.",
    skills: resume.skills 
      ? resume.skills.split(",").map(s => s.trim().toUpperCase()).join(" | ") 
      : "ADAPTIVE PROBLEM SOLVING | STRATEGIC TEAMWORK | TECHNICAL ANALYSIS"
  };

  res.json({
    success: true,
    polished: offlinePolished,
    method: "Built-in Structural Fallback Engine (Add GEMINI_API_KEY in Secrets for LLM integration)"
  });
});

// Serve API first, then handle index.html static assets
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
