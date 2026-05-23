/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Search, MapPin, Building, Calendar, ArrowRight, UserCheck, Image, Smartphone, HelpCircle, Bell, X, Check, Code } from "lucide-react";
import { Job } from "../types";

export function Dashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSector, setSelectedSector] = useState<string>("All");
  const [selectedCity, setSelectedCity] = useState<string>("All");
  const [selectedSourceType, setSelectedSourceType] = useState<string>("All");
  const [language, setLanguage] = useState<"en" | "ur">("en");
  
  // WhatsApp subscription status
  const [phone, setPhone] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [showWAModal, setShowWAModal] = useState(false);
  const [waSelectedAlerts, setWaSelectedAlerts] = useState<string[]>(["Government"]);

  // Details Modal
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isApplying, setIsApplying] = useState(false);
  const [appliedJobId, setAppliedJobId] = useState<string | null>(null);

  const fetchJobs = async () => {
    try {
      const params = new URLSearchParams();
      if (searchQuery) params.append("q", searchQuery);
      if (selectedSector !== "All") params.append("sector", selectedSector);
      if (selectedCity !== "All") params.append("city", selectedCity);
      if (selectedSourceType !== "All") params.append("source_type", selectedSourceType);

      const res = await fetch(`/api/jobs?${params.toString()}`);
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.error("Error fetching jobs:", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [searchQuery, selectedSector, selectedCity, selectedSourceType]);

  const handleWASubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/whatsapp/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone, alerts: waSelectedAlerts })
      });
      const data = await res.json();
      if (data.success) {
        setSubscribed(true);
        setTimeout(() => {
          setShowWAModal(false);
          setSubscribed(false);
          setPhone("");
        }, 3000);
      }
    } catch (err) {
      console.error("Error subscribing to WhatsApp alerts:", err);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ur" : "en");
  };

  // Quick select three pillars
  const handlePillarClick = (sector: string, sourceType: string) => {
    setSelectedSector(sector);
    setSelectedSourceType(sourceType);
  };

  // Translations object
  const t = {
    en: {
      brand: "PAKISTAN JOB PORTAL",
      searchPlaceholder: "Search any job, city, or department (e.g., FBR, Islamabad, Driver, Systems Ltd)",
      subHeading: "Pakistan's Ultra-Fast, Distraction-Free Job Aggregator",
      statsTitle: "Verifying and aggregating fresh opportunities on autopilot",
      govJobs: "Government Jobs",
      privateJobs: "Private & IT Jobs",
      newspaperAds: "Newspaper Ads",
      secGov: "Government Sector alignment (NJP)",
      secPri: "Corporate & Tech recruitment (Rozee)",
      secNew: "Classified image scan archives",
      placeholderNoJobs: "No job postings matched your filters.",
      filterCity: "Filter City",
      filterSector: "Sector Type",
      filterSource: "Source Network",
      applyButton: "Apply Online",
      viewAdButton: "View Official Newspaper Advertisement & Guidelines",
      close: "Close",
      salary: "Estimate Salary",
      experience: "Experience",
      eligible: "Education Required",
      method: "Method of Apply",
      slugLabel: "Programmatic SEO slug (Human & Crawler friendly)",
      schemaLabel: "Automated Google schema.org markup (JSON-LD)",
      waAlerts: "Activate WhatsApp Alerts (Instant Notifications)",
      waSub: "Subscribe to daily jobs directly on your phone."
    },
    ur: {
      brand: "پاکستان جاب پورٹل",
      searchPlaceholder: "کوئی بھی نوکری، شہر یا محکمہ تلاش کریں (جیسے ایف بی آر، اسلام آباد، ڈرائیور)",
      subHeading: "پاکستان کا الٹرا فاسٹ، خلل سے پاک جاب ایگریگیٹر",
      statsTitle: "نئی ملازمتوں کی خودکار تصدیق اور مجموعہ کار",
      govJobs: "سرکاری ملازمتیں",
      privateJobs: "پرائیویٹ اور آئی ٹی ملازمتیں",
      newspaperAds: "اخبار کے اشتہارات",
      secGov: "قومی جاب پورٹل (NJP) الائنمنٹ",
      secPri: "کارپوریٹ اور ٹیک بھرتیاں (رولر روزی)",
      secNew: "روزنامہ جنگ، ایکسپریس، ڈان کا اردو ریکارڈ",
      placeholderNoJobs: "آپ کے فلٹرز سے میل کھاتی ہوئی کوئی ملازمت نہیں ملی۔",
      filterCity: "شہر کا انتخاب",
      filterSector: "سیکٹر کی قسم",
      filterSource: "ذریعہ نیٹ ورک",
      applyButton: "آن لائن درخواست دیں",
      viewAdButton: "سرکاری اشتہار اور رہنمائی دیکھیں",
      close: "بند کریں",
      salary: "تنخواہ کا اندازہ",
      experience: "تجربہ کی حد",
      eligible: "ضروری تعلیم",
      method: "درخواست دینے کا طریقہ",
      slugLabel: "پروگرامیٹک ایس ای او سلگ",
      schemaLabel: "گوگل اسکیمہ مارک اپ (JSON-LD)",
      waAlerts: "واٹس ایپ جاب الرٹس فعال کریں",
      waSub: "روزانہ نئی اسامیاں براہ راست اپنے موبائل پر حاصل کریں۔"
    }
  };

  const activeLang = t[language];

  return (
    <div className="space-y-12">
      {/* Top Header Row with Language switcher */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-gray-200 pb-6">
        <div className="flex items-center space-x-2.5">
          <span className="text-gray-900 text-xl font-black tracking-tight">
            PAK<span className="text-emerald-600">JOBS</span> <span className="text-xs text-gray-500 font-mono font-medium lowercase tracking-normal">({language})</span>
          </span>
          <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-full tracking-wider border border-emerald-100">
            OCR PIPELINE LIVE
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowWAModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 rounded-full transition-all duration-200 cursor-pointer shadow-xs"
          >
            <Bell className="w-3.5 h-3.5 text-emerald-600 animate-bounce" />
            <span>{activeLang.waAlerts}</span>
          </button>
          
          <button
            onClick={toggleLanguage}
            className="text-xs font-bold px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 transition duration-150 rounded-full cursor-pointer flex items-center space-x-1 border border-gray-200/50"
          >
            <span>{language === "en" ? "Urdu | اردو" : "Switch to English"}</span>
          </button>
        </div>
      </div>

      {/* Hero Search Core with sleek styling */}
      <div className="text-center max-w-4xl mx-auto space-y-8 pt-4">
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Find Your Next <span className="text-emerald-600">Opportunity</span> in Pakistan
          </h1>
          <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Aggregating 15,000+ verification status listings from Government portals, Newspapers, and Corporate boards.
          </p>
        </div>

        {/* Sleek Design Search Input Field */}
        <div className="w-full max-w-3xl mx-auto">
          <div className="bg-white rounded-full p-2 shadow-2xl border border-gray-100 flex items-center transition-all duration-200 focus-within:ring-2 focus-within:ring-emerald-500/20">
            <div className="pl-5 text-gray-400">
              <Search className="h-5.5 w-5.5 text-emerald-600" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-3 text-sm sm:text-md outline-none placeholder:text-gray-300 text-gray-800 font-medium bg-transparent"
              placeholder={activeLang.searchPlaceholder}
            />
            <button
              onClick={fetchJobs}
              className="bg-emerald-600 text-white px-6 sm:px-10 py-3 sm:py-4 rounded-full font-bold hover:bg-emerald-700 transition-all shadow-lg active:scale-95 cursor-pointer text-xs sm:text-sm"
            >
              Search Jobs
            </button>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs font-semibold text-gray-400">
            <span>Trending:</span>
            <button onClick={() => setSearchQuery("FBR")} className="hover:text-emerald-600 underline cursor-pointer">FBR vacancies</button>
            <button onClick={() => setSearchQuery("Systems Limited")} className="hover:text-emerald-600 underline cursor-pointer">Systems Limited</button>
            <button onClick={() => setSearchQuery("Lahore")} className="hover:text-emerald-600 underline cursor-pointer">Junior Developers Lahore</button>
            <button onClick={() => { setSearchQuery(""); setSelectedSector("Government"); setSelectedSourceType("Portal"); }} className="hover:text-emerald-600 underline cursor-pointer">NJP Government Feed</button>
          </div>
        </div>

        {/* Three Pillars (Optimized for the "Sleek Interface" look) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mx-auto pt-6 text-left">
          {/* Government pillar */}
          <div
            onClick={() => handlePillarClick("Government", "All")}
            className={`p-8 rounded-3xl shadow-sm border transition-all cursor-pointer group flex flex-col justify-between ${
              selectedSector === "Government"
                ? "bg-emerald-50/50 border-emerald-300 ring-1 ring-emerald-300"
                : "bg-white border-gray-100 hover:border-emerald-200"
            }`}
          >
            <div>
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-600 transition-colors duration-200">
                <Building className="h-7 w-7 text-emerald-600 group-hover:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-2">{activeLang.govJobs}</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-4">
                FBR, PPSC, Federal Board, and Municipal openings BPS-1 to BPS-22.
              </p>
            </div>
            <span className="text-emerald-600 font-bold text-xs flex items-center gap-1 group-hover:underline">
              Browse Government Posts &rarr;
            </span>
          </div>

          {/* Private/Corporate pillar */}
          <div
            onClick={() => handlePillarClick("Private", "All")}
            className={`p-8 rounded-3xl shadow-sm border transition-all cursor-pointer group flex flex-col justify-between ${
              selectedSector === "Private"
                ? "bg-blue-50/50 border-blue-300 ring-1 ring-blue-300"
                : "bg-white border-gray-100 hover:border-blue-200"
            }`}
          >
            <div>
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors duration-200">
                <Code className="h-7 w-7 text-blue-600 group-hover:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-2">{activeLang.privateJobs}</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-4">
                Private sector, tech startups, software houses, and multinationals.
              </p>
            </div>
            <span className="text-blue-600 font-bold text-xs flex items-center gap-1 group-hover:underline">
              Browse IT & Private &rarr;
            </span>
          </div>

          {/* Newspaper Ads pillar with OCR scanner */}
          <div
            onClick={() => handlePillarClick("All", "Newspaper")}
            className={`p-8 rounded-3xl shadow-sm border transition-all cursor-pointer group flex flex-col justify-between ${
              selectedSourceType === "Newspaper"
                ? "bg-orange-50/50 border-orange-300 ring-1 ring-orange-300"
                : "bg-white border-gray-100 hover:border-orange-200"
            }`}
          >
            <div>
              <div className="w-14 h-14 bg-orange-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-600 transition-colors duration-200">
                <Image className="h-7 w-7 text-orange-600 group-hover:text-white transition-colors duration-200" />
              </div>
              <h3 className="text-xl font-extrabold text-gray-900 mb-2">{activeLang.newspaperAds}</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-4">
                Digitized ads from Dawn, Express, Jang, and News with OCR Tesseract texts.
              </p>
            </div>
            <span className="text-orange-600 font-bold text-xs flex items-center gap-1 group-hover:underline">
              Browse Digitized Ad Scans &rarr;
            </span>
          </div>
        </div>
      </div>

      {/* Advanced Filters Section */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex flex-wrap gap-4 items-center justify-between text-xs text-gray-600">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-gray-500">{activeLang.filterCity}:</span>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="All">All Cities</option>
              <option value="Islamabad">Islamabad</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Rawalpindi">Rawalpindi</option>
              <option value="Faisalabad">Faisalabad</option>
              <option value="Peshawar">Peshawar</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="font-semibold text-gray-500">{activeLang.filterSector}:</span>
            <select
              value={selectedSector}
              onChange={(e) => setSelectedSector(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="All">All Sectors</option>
              <option value="Government">Government Sector Only</option>
              <option value="Private">Private IT & Corporates</option>
              <option value="Semi-Govt">Semi-Government</option>
            </select>
          </div>

          <div className="flex items-center space-x-2">
            <span className="font-semibold text-gray-500">{activeLang.filterSource}:</span>
            <select
              value={selectedSourceType}
              onChange={(e) => setSelectedSourceType(e.target.value)}
              className="bg-gray-50 border border-gray-200 rounded-full px-3 py-1.5 font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="All">All Networks</option>
              <option value="Portal">NJP/Gov Portal Feed</option>
              <option value="Direct">Rozee/Direct Web Feed</option>
              <option value="Newspaper">Classified Scanning OCR</option>
            </select>
          </div>
        </div>

        {/* Clear Trigger */}
        {(selectedSector !== "All" || selectedCity !== "All" || selectedSourceType !== "All" || searchQuery !== "") && (
          <button
            onClick={() => {
              setSelectedSector("All");
              setSelectedCity("All");
              setSelectedSourceType("All");
              setSearchQuery("");
            }}
            className="text-emerald-700 hover:text-emerald-800 font-bold hover:underline cursor-pointer transition"
          >
            Clear Active Filters
          </button>
        )}
      </div>

      {/* Main Jobs Listing Sheet */}
      <div className="space-y-5">
        {jobs.length === 0 ? (
          <div className="bg-white rounded-3xl py-16 text-center border border-gray-200/80 max-w-md mx-auto shadow-sm">
            <p className="text-gray-400 font-semibold text-sm">{activeLang.placeholderNoJobs}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <div
                key={job.id}
                onClick={() => setSelectedJob(job)}
                className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-emerald-300 hover:shadow-xl transition-all duration-300 group cursor-pointer relative flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] tracking-widest uppercase font-mono px-2 py-0.5 bg-gray-100 text-gray-500 font-bold rounded">
                      {job.source_type}
                    </span>
                    <span className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                      job.sector === "Government"
                        ? "bg-emerald-50 text-emerald-800 border border-emerald-100"
                        : job.sector === "Private"
                        ? "bg-blue-50 text-blue-800 border border-blue-100"
                        : "bg-purple-50 text-purple-800 border border-purple-100"
                    }`}>
                      {job.sector}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-extrabold text-gray-900 group-hover:text-emerald-700 transition duration-150 text-base">
                      {job.job_title}
                    </h4>
                    <p className="text-gray-500 text-xs font-semibold mt-1 flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-gray-400" />
                      {job.organization}
                    </p>
                  </div>

                  <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed">
                    {job.descriptionSnippet}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                  <span className="flex items-center gap-1.5 font-semibold text-gray-600">
                    <MapPin className="w-3.5 h-3.5 text-gray-400" />
                    {job.city}
                  </span>

                  <span className="flex items-center gap-1.5 font-bold text-emerald-600 group-hover:translate-x-1 transition-transform duration-150">
                    <span>Explore details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Core Details Modal Panel with structural SEO features */}
      {selectedJob && (
        <div className="fixed inset-0 bg-gray-950/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-xl w-full border border-gray-200/80 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 relative max-h-[90vh] flex flex-col justify-between">
            
            {/* Header branding */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-mono px-2.5 py-0.5 bg-emerald-50 text-emerald-800 tracking-wider font-bold rounded-full border border-emerald-100">
                  {selectedJob.sector} Section / {selectedJob.source_type} Sourced
                </span>
                <h3 className="text-lg font-extrabold text-gray-900 tracking-tight leading-none pt-1">
                  {selectedJob.job_title}
                </h3>
                <p className="text-xs text-gray-500 font-semibold">{selectedJob.organization}</p>
              </div>
              <button
                onClick={() => {
                  setSelectedJob(null);
                  setIsApplying(false);
                  setAppliedJobId(null);
                }}
                className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg cursor-pointer transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Core scrollable details sheet */}
            <div className="p-6 space-y-6 overflow-y-auto custom-scrollbar flex-1 text-xs text-gray-600">
              
              {/* Dynamic simulated original newspaper clipping */}
              {selectedJob.official_ad_simulated && (
                <div className="bg-zinc-100 p-3 rounded-lg border border-zinc-200 text-center space-y-1">
                  <span className="flex items-center justify-center gap-1 text-[10px] text-zinc-500 uppercase font-bold">
                    <Image className="w-3.5 h-3.5" />
                    <span>Scanned Classified Newspaper Source Clipping</span>
                  </span>
                  <img
                    referrerPolicy="no-referrer"
                    src={selectedJob.official_ad_simulated}
                    alt="Simulated Ad"
                    className="w-full h-32 object-cover rounded border border-zinc-200"
                  />
                  <p className="text-[9px] text-zinc-400 font-mono">Image reference used for automated Tesseract OCR parsing pipeline.</p>
                </div>
              )}

              {/* Attributes block */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-100/50">
                  <span className="block text-[10px] uppercase font-bold text-zinc-400 mb-0.5">{activeLang.experience}</span>
                  <span className="text-zinc-700 font-semibold">{selectedJob.experience_required}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-100/50">
                  <span className="block text-[10px] uppercase font-bold text-zinc-400 mb-0.5">{activeLang.eligible}</span>
                  <span className="text-zinc-700 font-semibold">{selectedJob.education_required}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-100/50">
                  <span className="block text-[10px] uppercase font-bold text-zinc-400 mb-0.5">Location / City</span>
                  <span className="text-zinc-700 font-semibold">{selectedJob.city}, Pakistan</span>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-50 border border-zinc-100/50">
                  <span className="block text-[10px] uppercase font-bold text-zinc-400 mb-0.5">{activeLang.salary}</span>
                  <span className="text-zinc-700 font-semibold">{selectedJob.salary_range || "Market Competitive"}</span>
                </div>
              </div>

              {/* Apply/How to guidelines */}
              <div className="space-y-1">
                <h5 className="font-bold text-zinc-800 uppercase tracking-widest text-[9px]">{activeLang.method}:</h5>
                <p className="bg-emerald-50/50 p-3 rounded-lg border border-emerald-100 text-zinc-700 leading-relaxed font-medium">
                  {selectedJob.apply_method_instructions}
                </p>
              </div>

              {/* Programmatic SEO Value block for developers preview */}
              <div className="pt-3.5 border-t border-zinc-200 space-y-3">
                <h5 className="font-bold text-zinc-500 uppercase tracking-wider text-[10px] flex items-center gap-1">
                  <Code className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Programmatic SEO & Structured Data (SEO Supremacy)</span>
                </h5>
                
                {/* Visual dynamic URL */}
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-zinc-500 block">{activeLang.slugLabel}</span>
                  <div className="bg-zinc-50 p-2 rounded text-zinc-600 font-mono text-[10px] border border-zinc-200/40 select-all overflow-x-auto whitespace-nowrap">
                    https://pakjobportal.com/jobs/{selectedJob.slug}
                  </div>
                </div>

                {/* Structured Schema.org mockup visualizer */}
                <div className="space-y-1 bg-zinc-900 text-zinc-300 p-3 rounded-lg border border-zinc-800 font-mono text-[10px]">
                  <span className="text-[9px] uppercase font-bold text-slate-400 block mb-1">{activeLang.schemaLabel}</span>
                  <pre className="max-h-32 overflow-y-auto text-emerald-400 custom-scrollbar text-[9px]">
{`{
  "@context": "https://schema.org/",
  "@type": "JobPosting",
  "title": "${selectedJob.job_title}",
  "description": "${selectedJob.descriptionSnippet}",
  "datePosted": "2026-05-23",
  "validThrough": "${selectedJob.expiry_date}",
  "employmentType": "FULL_TIME",
  "hiringOrganization": {
    "@type": "Organization",
    "name": "${selectedJob.organization}"
  },
  "jobLocation": {
    "@type": "Place",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "${selectedJob.city}",
      "addressCountry": "PK"
    }
  }
}`}
                  </pre>
                </div>
              </div>
            </div>

            {/* Action buttons footer */}
            <div className="p-5 border-t border-gray-200 bg-gray-50/50 flex flex-col sm:flex-row gap-2 justify-end">
              {appliedJobId === selectedJob.id ? (
                <div className="w-full flex items-center justify-center gap-1.5 py-3 px-4 bg-emerald-600 text-white rounded-full font-bold text-xs animate-pulse">
                  <Check className="w-4 h-4" />
                  <span>Successfully Applied (Online sync verified)!</span>
                </div>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setSelectedJob(null);
                    }}
                    className="py-2.5 px-5 bg-white hover:bg-gray-100 text-gray-700 font-bold rounded-full border border-gray-300 cursor-pointer transition text-xs"
                  >
                    Close Sheet
                  </button>

                  <button
                    onClick={() => {
                      setIsApplying(true);
                      setTimeout(() => {
                        setAppliedJobId(selectedJob.id);
                        setIsApplying(false);
                      }, 1200);
                    }}
                    disabled={isApplying}
                    className="py-2.5 px-6 bg-emerald-600 hover:bg-emerald-700 disabled:bg-gray-400 text-white font-bold rounded-full cursor-pointer transition-all duration-200 text-xs flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/10 active:scale-95"
                  >
                    {isApplying ? (
                      <span className="animate-spin w-3 h-3 border-2 border-white border-t-transparent rounded-full" />
                    ) : selectedJob.source_type === "Newspaper" ? (
                      <Smartphone className="w-3.5 h-3.5" />
                    ) : (
                      <UserCheck className="w-3.5 h-3.5" />
                    )}
                    <span>{selectedJob.source_type === "Newspaper" ? "View Newspaper Ad Scan" : "One-Click Apply (Rozee Sync)"}</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp Alerts Dialog Modal */}
      {showWAModal && (
        <div className="fixed inset-0 bg-gray-950/45 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-sm w-full border border-gray-200 shadow-2xl p-8 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => {
                setShowWAModal(false);
                setSubscribed(false);
                setPhone("");
              }}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-1.5 hover:bg-gray-100 rounded-full cursor-pointer transition"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="text-center space-y-4">
              <div className="mx-auto w-14 h-14 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 border border-emerald-100">
                <Bell className="w-6 h-6 text-emerald-600 animate-bounce" />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-gray-900 tracking-tight">
                  {subscribed ? "Subscribed Successfully!" : "WhatsApp Jobs Alerts"}
                </h3>
                <p className="text-gray-500 text-xs mt-1.5 leading-relaxed">
                  {subscribed ? "You will receive automated daily jobs match digests." : activeLang.waSub}
                </p>
              </div>

              {subscribed ? (
                <div className="py-4 text-center space-y-3">
                  <div className="inline-flex items-center justify-center bg-emerald-100/70 text-emerald-800 p-3 rounded-full">
                    <Check className="w-6 h-6 stroke-[3px] text-emerald-700" />
                  </div>
                  <p className="text-xs font-mono font-bold text-emerald-600 block">Number and match filters registered!</p>
                </div>
              ) : (
                <form onSubmit={handleWASubscribe} className="space-y-4 pt-2 text-left">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1.5">Enter WhatsApp Mobile Number</label>
                    <input
                      required
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-full text-xs bg-gray-50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-mono font-bold text-center"
                      placeholder="e.g., 03001234567"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] font-bold text-gray-400 uppercase">Select match tags</label>
                    <div className="flex flex-wrap gap-1.5">
                      {["Government", "Private", "Islamabad", "Lahore", "IT & Code"].map((tag) => {
                        const active = waSelectedAlerts.includes(tag);
                        return (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => {
                              if (active) {
                                setWaSelectedAlerts(waSelectedAlerts.filter((t) => t !== tag));
                              } else {
                                setWaSelectedAlerts([...waSelectedAlerts, tag]);
                              }
                            }}
                            className={`px-3 py-1.5 rounded-full cursor-pointer text-[10px] border font-bold transition-all ${
                              active ? "bg-emerald-50 border-emerald-300 text-emerald-800" : "bg-white border-gray-200 text-gray-600 hover:bg-gray-50"
                            }`}
                          >
                            {tag}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full cursor-pointer transition shadow-md shadow-emerald-500/10 text-xs active:scale-95"
                  >
                    Activate Automated Webhook
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
