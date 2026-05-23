/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, FileText, Terminal, Code, Cpu, Database, Server, RefreshCw } from "lucide-react";
import { Dashboard } from "./components/Dashboard";
import { ResumeBuilder } from "./components/ResumeBuilder";
import { TerminalLogs } from "./components/TerminalLogs";
import { BlueprintViewer } from "./components/BlueprintViewer";

export default function App() {
  const [activeTab, setActiveTab] = useState<"portal" | "resume" | "terminal" | "blueprints">("portal");

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 selection:bg-emerald-100 font-sans flex flex-col justify-between relative overflow-hidden">
      {/* Sleek Design Theme Glowing Blobs */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      {/* Upper Navigation Banner */}
      <header className="sticky top-0 z-40 w-full bg-white/85 border-b border-gray-200 backdrop-blur-md shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Title Identity aligned to Sleek Theme */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                P
              </div>
              <div>
                <span className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                  PAK<span className="text-emerald-600">JOBS</span>
                </span>
                <span className="hidden sm:inline-block ml-2 text-[10px] text-gray-400 font-mono tracking-wider uppercase font-bold">
                  • Aggregator & OCR Pipeline
                </span>
              </div>
            </div>

            {/* Desktop Tabs styled as Sleek Navigation */}
            <nav className="flex space-x-1 sm:space-x-3 items-center" aria-label="Tabs">
              <button
                onClick={() => setActiveTab("portal")}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold cursor-pointer transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "portal"
                    ? "bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-200/40"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/85"
                }`}
              >
                <Search className="w-3.5 h-3.5" />
                <span>Find Jobs</span>
              </button>

              <button
                onClick={() => setActiveTab("resume")}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold cursor-pointer transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "resume"
                    ? "bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-200/40"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/85"
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume Builder</span>
              </button>

              <button
                onClick={() => setActiveTab("terminal")}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-semibold cursor-pointer transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "terminal"
                    ? "bg-emerald-50 text-emerald-700 shadow-sm border border-emerald-200/40"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/85"
                }`}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Cron Logs</span>
              </button>

              <div className="h-4 w-px bg-gray-200 hidden md:block"></div>

              <button
                onClick={() => setActiveTab("blueprints")}
                className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full text-xs font-bold cursor-pointer transition-all duration-200 flex items-center gap-1.5 ${
                  activeTab === "blueprints"
                    ? "bg-emerald-900 text-emerald-100 border border-emerald-800 shadow"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100/85"
                }`}
              >
                <Code className="w-3.5 h-3.5 text-emerald-500" />
                <span>Blueprints</span>
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Container viewport */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 flex-1 relative z-10">
        {activeTab === "portal" && <Dashboard />}
        {activeTab === "resume" && <ResumeBuilder />}
        {activeTab === "terminal" && <TerminalLogs />}
        {activeTab === "blueprints" && <BlueprintViewer />}
      </main>

      {/* Sleek Design Theme Live status footer bar */}
      <footer className="w-full bg-emerald-950 text-gray-100 py-5 shrink-0 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-[11px] font-semibold tracking-widest uppercase opacity-85">LIVE STATUS: STABLE</span>
            </div>
            <div className="h-4 w-px bg-white/20 hidden md:block"></div>
            <span className="text-xs text-emerald-300 opacity-80 font-medium">Automatic OCR Engine: Online & Synced</span>
          </div>
          
          <div className="text-[11px] text-emerald-400 opacity-60 text-center md:text-right font-mono">
            © 2026 PAKISTAN JOB PORTAL • Google PageSpeed Insights Optimized
          </div>
        </div>
      </footer>
    </div>
  );
}
