/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Play, Terminal, Cpu, Database, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";
import { ScrapingLog } from "../types";

export function TerminalLogs() {
  const [logs, setLogs] = useState<ScrapingLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentSource, setCurrentSource] = useState<string | null>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const fetchLogs = async () => {
    try {
      const res = await fetch("/api/scrape/logs");
      const data = await res.json();
      setLogs(data);
    } catch (err) {
      console.error("Error fetching scraping logs:", err);
    }
  };

  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Scroll terminal to view fresh logs
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const triggerScrape = async () => {
    setLoading(true);
    setCurrentSource("Initializing Scraper Bot...");
    try {
      const res = await fetch("/api/scrape/trigger", { method: "POST" });
      const data = await res.json();
      setCurrentSource(data.triggeredSource);
      await fetchLogs();
    } catch (err) {
      console.error("Scraper call error:", err);
    } finally {
      setTimeout(() => {
        setLoading(false);
        setCurrentSource(null);
      }, 1500);
    }
  };

  return (
    <div className="bg-zinc-950 text-emerald-400 p-6 rounded-2xl font-mono text-sm border border-zinc-800 shadow-2xl relative overflow-hidden">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <Terminal className="text-emerald-500 w-4 h-4 animate-pulse" />
          <span className="text-zinc-200 font-semibold tracking-wide text-xs">cron-scraper-pipeline@pakistan-job-portal: ~</span>
        </div>
        <div className="flex space-x-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
        </div>
      </div>

      {/* Intro Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4 bg-zinc-900/50 p-3 rounded-lg border border-zinc-800/40 text-xs text-zinc-400">
        <div className="flex items-center space-x-2">
          <Cpu className="text-blue-400 w-3.5 h-3.5" />
          <span>OCR engine: <strong className="text-zinc-100">Tesseract v5 + Gemini AI</strong></span>
        </div>
        <div className="flex items-center space-x-2">
          <Database className="text-teal-400 w-3.5 h-3.5" />
          <span>Cache status: <strong className="text-emerald-400">Synced to Redis</strong></span>
        </div>
        <div className="flex items-center space-x-2">
          <RefreshCw className="text-amber-400 w-3.5 h-3.5 animate-spin-slow" />
          <span>Cron interval: <strong className="text-zinc-100">Every 2 Hours</strong></span>
        </div>
      </div>

      {/* Terminal Logs Display Container */}
      <div className="space-y-3 max-h-72 overflow-y-auto pr-2 custom-scrollbar text-[12px] leading-relaxed">
        {logs.map((log) => {
          const isSuccess = log.status === "success";
          const isRunning = log.status === "running";
          const isFailed = log.status === "failed";
          
          return (
            <div key={log.id} className="p-2 rounded bg-zinc-900/30 border border-zinc-900 hover:border-zinc-800 transition duration-150">
              <div className="flex items-center justify-between text-[10px] text-zinc-500 mb-1">
                <span>Timestamp: {new Date(log.timestamp).toLocaleTimeString()}</span>
                <span className="flex items-center gap-1">
                  {isSuccess && <CheckCircle className="w-3 h-3 text-emerald-400" />}
                  {isRunning && <RefreshCw className="w-3 h-3 text-blue-400 animate-spin" />}
                  {isFailed && <AlertCircle className="w-3 h-3 text-red-500" />}
                  <span className={`uppercase font-bold ${isSuccess ? "text-emerald-400" : isRunning ? "text-blue-400 animate-pulse" : isFailed ? "text-red-500" : "text-zinc-400"}`}>
                    [{log.status}]
                  </span>
                </span>
              </div>
              <p className="text-zinc-300">
                <span className="text-emerald-500">[{log.source}]</span> {log.message}
              </p>
              
              {log.ocrTextSnippet && (
                <div className="mt-2 p-1.5 rounded bg-zinc-950 border border-emerald-950 text-emerald-500/80 text-[11px] overflow-x-auto whitespace-pre-wrap">
                  <span className="text-[9px] text-emerald-600 block uppercase font-bold mb-0.5">// Scanned OCR raw output</span>
                  {log.ocrTextSnippet}
                </div>
              )}
            </div>
          );
        })}
        <div ref={terminalEndRef} />
      </div>

      {/* Interactive Trigger Panel */}
      <div className="mt-5 pt-4 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3 bg-zinc-900/20 p-3 rounded-lg">
        <div className="text-xs text-zinc-500 text-center sm:text-left">
          {loading ? (
            <span className="text-blue-400 flex items-center justify-center sm:justify-start gap-1.5 animate-pulse">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              Scraping & parsing: {currentSource}...
            </span>
          ) : (
            <span>Auto-scheduler offline in preview mode. Click trigger to simulate background run.</span>
          )}
        </div>
        <button
          onClick={triggerScrape}
          disabled={loading}
          className={`flex items-center px-4 py-2 text-xs font-semibold rounded-lg shadow transition-all duration-150 gap-2 w-full sm:w-auto justify-center ${
            loading
              ? "bg-zinc-800 text-zinc-600 cursor-not-allowed"
              : "bg-emerald-600 hover:bg-emerald-500 text-zinc-950 hover:scale-102 cursor-pointer"
          }`}
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>Trigger Scraper Bot (Hourly Cron simulation)</span>
        </button>
      </div>
    </div>
  );
}
