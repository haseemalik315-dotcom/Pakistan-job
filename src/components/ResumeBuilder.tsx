/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { User, Mail, Phone, MapPin, GraduationCap, Briefcase, Award, Sparkles, Download, Printer } from "lucide-react";
import { ResumeData } from "../types";

export function ResumeBuilder() {
  const [formData, setFormData] = useState<ResumeData>({
    fullName: "Muhammad Ali",
    email: "muhammad.ali@example.com",
    phone: "0300-1234567",
    location: "Islamabad, Pakistan",
    education: "BS Computer Science - National University of Sciences and Technology (NUST), GPA: 3.8",
    experience: "Junior Developer at PITB (1 Year) doing web portal integrations, database configurations, and responsive UI scaling.",
    skills: "React, Node.js, Express, Tailwind CSS, PostgreSQL, Git, Python",
    summary: "Enthusiastic and details-driven software engineer looking to grow inside a fast paced corporate environment in Pakistan."
  });

  const [loading, setLoading] = useState(false);
  const [polished, setPolished] = useState<boolean>(false);
  const [methodUsed, setMethodUsed] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value} = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAIPolish = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/resume/polish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume: formData })
      });
      const data = await res.json();
      if (data.success && data.polished) {
        setFormData(data.polished);
        setPolished(true);
        setMethodUsed(data.method);
      }
    } catch (err) {
      console.error("Error polishing resume:", err);
    } finally {
      setLoading(false);
    }
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Structural Form Fields Panel aligned to Sleek Theme */}
      <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm space-y-6">
        <div>
          <h3 className="text-lg font-extrabold text-gray-900 tracking-tight flex items-center gap-2">
            <User className="w-5 h-5 text-emerald-600" />
            <span>Resume Builder Details</span>
          </h3>
          <p className="text-gray-500 text-xs mt-1.5 leading-relaxed">
            Produce a standard, cleanly aligned PDF Resume to export or print instantly.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-full text-xs bg-gray-50/50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 font-semibold"
              placeholder="e.g. Bilal Ahmed"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-full text-xs bg-gray-50/50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 font-semibold"
                placeholder="e.g. bilal@work.com"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Phone</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-full text-xs bg-gray-50/50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 font-mono font-bold"
                placeholder="e.g. 0300-1234567"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">City / Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-full text-xs bg-gray-50/50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 font-semibold"
              placeholder="e.g. Lahore, Pakistan"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Professional Summary</label>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleInputChange}
              rows={2}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-2xl text-xs bg-gray-50/50 text-gray-820 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 resize-none font-medium"
              placeholder="Brief professional profile intro..."
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Highest Education achieved</label>
            <input
              type="text"
              name="education"
              value={formData.education}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-full text-xs bg-gray-50/50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 font-semibold"
              placeholder="Degree, Institute, Year"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Work Experience brief</label>
            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-2xl text-xs bg-gray-50/50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 font-medium"
              placeholder="Companies, roles, main tasks..."
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-500 mb-1.5 uppercase tracking-wider">Key Tech Skills (Comma separated)</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleInputChange}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-full text-xs bg-gray-50/50 text-gray-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 font-semibold"
              placeholder="React, Git, Administration"
            />
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={handleAIPolish}
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 py-3 px-5 font-bold text-xs rounded-full text-white shadow-lg transition-all duration-250 cursor-pointer ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-emerald-600 hover:bg-emerald-700 hover:shadow-emerald-600/10 active:scale-95"
            }`}
          >
            <Sparkles className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            {loading ? "Polishing with Gemini AI..." : "Polish Resume via Gemini AI"}
          </button>
          
          {polished && (
            <p className="text-center text-[10px] text-emerald-600 mt-2 font-bold animate-pulse">
              ✔ Polished using {methodUsed}!
            </p>
          )}
        </div>
      </div>

      {/* Structural Standard CV Preview Panel aligned to Sleek Theme */}
      <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-gray-200 shadow-sm relative space-y-6" id="resume-sheet">
        {/* Decorative Watermark for interactive look */}
        <span className="absolute top-5 right-5 text-[9px] uppercase font-mono px-2.5 py-1 bg-emerald-50 text-emerald-700 tracking-wider font-bold rounded-full border border-emerald-100 shadow-3xs">
          Print Preview Standard
        </span>

        {/* Header section */}
        <div className="border-b-2 border-emerald-600 pb-5 pt-3">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{formData.fullName}</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-3 text-xs text-gray-500 font-semibold">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-gray-400" />
              {formData.email}
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-gray-400" />
              {formData.phone}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gray-400" />
              {formData.location}
            </span>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="space-y-2">
          <h4 className="text-xs uppercase tracking-wider font-bold text-emerald-700 flex items-center gap-1.5">
            <Award className="w-4 h-4" />
            <span>Professional Summary</span>
          </h4>
          <p className="text-gray-600 text-xs leading-relaxed text-justify">
            {formData.summary}
          </p>
        </div>

        {/* Career Experience */}
        <div className="space-y-2.5">
          <h4 className="text-xs uppercase tracking-wider font-bold text-emerald-700 flex items-center gap-1.5">
            <Briefcase className="w-4 h-4" />
            <span>Work Experience History</span>
          </h4>
          <div className="pl-3 border-l-2 border-gray-100 space-y-2">
            <div className="text-xs text-gray-600 whitespace-pre-wrap leading-relaxed">
              {formData.experience}
            </div>
          </div>
        </div>

        {/* Academic Profile */}
        <div className="space-y-2">
          <h4 className="text-xs uppercase tracking-wider font-bold text-emerald-700 flex items-center gap-1.5">
            <GraduationCap className="w-4 h-4" />
            <span>Education background</span>
          </h4>
          <div className="text-xs text-gray-600 pl-3 border-l-2 border-gray-100">
            {formData.education}
          </div>
        </div>

        {/* Skills Inventory */}
        <div className="space-y-2.5">
          <h4 className="text-xs uppercase tracking-wider font-bold text-emerald-700">
            Professional Skills & Competencies
          </h4>
          <div className="text-xs text-gray-800 font-semibold bg-gray-50 p-3.5 rounded-2xl border border-gray-200">
            {formData.skills}
          </div>
        </div>

        {/* Localized Action Footer */}
        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-3 items-center justify-between">
          <p className="text-[10px] text-gray-400 font-mono font-medium">
            Generated via Pakistan Job Portal • HEC & FPSC complaint alignment margins.
          </p>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              onClick={triggerPrint}
              className="flex items-center justify-center gap-1.5 py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full text-xs font-bold cursor-pointer w-full sm:w-auto transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print CV</span>
            </button>
            <button
              onClick={triggerPrint}
              className="flex items-center justify-center gap-1.5 py-2 px-5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full text-xs font-bold cursor-pointer w-full sm:w-auto transition-all shadow-md shadow-emerald-500/10 active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Save PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
