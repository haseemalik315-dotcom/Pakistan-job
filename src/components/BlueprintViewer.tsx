/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Copy, Check, FolderTree, Database, Code, FileCode, CheckCircle } from "lucide-react";

export function BlueprintViewer() {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (text: string, sectionName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedSection(sectionName);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const nextJsFolderStructure = `pakistan-job-portal-nextjs/
├── .env.local                  # Host URL, DATABASE_URL, GEMINI_API_KEY tokens
├── .gitignore
├── package.json
├── prisma/
│   └── schema.prisma           # Prisma PostgreSQL relational schema definitions
├── punjab_jobs_scraper.py      # Async automated Python Scraper daemon
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root theme layouts & metadata injection
│   │   ├── page.tsx            # Minimalist Google-simple search landing page
│   │   ├── favicon.ico
│   │   ├── jobs/
│   │   │   └── [city]/
│   │   │       └── [slug]/
│   │   │           └── page.tsx # Dynamic job details rendering with JSON-LD schema
│   │   └── api/
│   │       ├── scrape/
│   │       │   └── route.ts    # Manual webhook validation & triggers
│   │       └── resume/
│   │           └── route.ts    # Server-side Gemini AI polish proxies
│   ├── components/
│   │   ├── SearchBar.tsx
│   │   ├── JobCard.tsx
│   │   └── JSONLD.tsx          # Injection component for schema markup
│   └── lib/
│       ├── prisma.ts           # Cached singleton instance of DB client
│       └── utils.ts`;

  const prismaPostgresSchema = `// prisma/schema.prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

generator client {
  provider = "prisma-client-js"
}

enum Sector {
  Government
  Private
  Semi_Govt
}

enum SourceType {
  Newspaper
  Direct
  Portal
}

model JobListing {
  id                        String     @id @default(uuid())
  job_title                 String     @db.VarChar(255)
  organization              String     @db.VarChar(255)
  sector                    Sector     @default(Private)
  city                      String     @db.VarChar(100)
  experience_required       String     @db.VarChar(150)
  education_required        String     @db.VarChar(255)
  source_type               SourceType @default(Portal)
  apply_method_instructions String     @db.Text
  expiry_date               DateTime
  salary_range              String?    @db.VarChar(100)
  description_snippet       String     @db.Text
  slug                      String     @unique @db.VarChar(255)
  official_ad_url           String?    @db.VarChar(512) // URL to scanned newspaper image
  created_at                DateTime   @default(now())
  updated_at                DateTime   @updatedAt

  @@index([city])
  @@index([sector])
  @@index([expiry_date])
}`;

  const pythonScraperLogic = `# python_jobs_scraper.py
import asyncio
import httpx
import json
import logging
from datetime import datetime
from bs4 import BeautifulSoup
from google import genai
from google.genai import types

# Configure precise system logger
logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger("ScraperBot")

# In production, pull API key from environment variables
GEMINI_API_KEY = "GEMINI_API_KEY"

ai_client = genai.GoogleGenAI(api_key=GEMINI_API_KEY)

async def run_ocr_and_parse_to_json(image_bytes: bytes, filename: str) -> dict:
    """
    Leverages Gemini 2.5/3.5 models to cleanly perform OCR extract
    & auto-format raw Urdu or English newspaper job ads into structured JSON.
    """
    logger.info(f"Uploading image frame {filename} for AI OCR digestion...")
    
    # Prepare multimodal payload
    image_part = types.Part.from_bytes(
        data=image_bytes,
        mime_type="image/jpeg"
    )
    
    prompt = """
    You are an expert AI parser. Analyze this newspaper classified job advertisement image and parse the content.
    Extract the following attributes and structure them strictly into valid, flat JSON matching these keys.
    If you find multiple distinct jobs within the same newspaper block, select the most prominent one.
    
    Expected JSON schema fields:
    {
      "job_title": "Clean concise job vacancy title",
      "organization": "Exact department, entity or private company",
      "sector": "Government | Private | Semi-Govt",
      "city": "Pakistani standard city (e.g. Islamabad, Lahore, Karachi, Peshawar, Multan, Rawalpindi)",
      "experience_required": "Concise summary of experience required",
      "education_required": "Exact degree or certification required",
      "source_type": "Newspaper",
      "apply_method_instructions": "Step-by-step applying methodology extracted from the text (How to apply, address to send documents to, etc)",
      "expiry_date": "YYYY-MM-DD format (if unspecified, calculate approx 15 days from today)"
    }
    """
    
    try:
        # Utilize recommendation models for structural tasks
        response = await ai_client.models.generate_content(
            model="gemini-3.5-flash",
            contents=[image_part, prompt],
            config=types.GenerateContentConfig(
                response_mime_type="application/json",
                temperature=0.1
            )
        )
        data = json.loads(response.text.strip())
        logger.info(f"Successfully processed OCR structure: {data['job_title']} at {data['organization']}")
        return data
    except Exception as e:
        logger.error(f"Failed parsing image file stream using Gemini AI: {e}")
        return {}

async def fetch_job_listings_from_api():
    """
    Async client worker that mimics browser signatures to check corporate jobs feed asynchronously.
    """
    url = "https://www.njp.gov.pk/api/job-feed-dummy"
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
    
    async with httpx.AsyncClient(headers=headers, timeout=10.0) as client:
        try:
            logger.info("Initiating async GET request to National Job Portal feed...")
            response = await client.get(url)
            if response.status_code == 200:
                logger.info("Successfully fetched jobs data feed stream.")
                # Logic to parse and feed into the DB
            else:
                logger.warning(f"Target feed returned bad status: {response.status_code}. Mocking scrap pipeline fallback.")
        except Exception as e:
            logger.error(f"Error executing network scrape loop: {e}")

if __name__ == "__main__":
    asyncio.run(fetch_job_listings_from_api())`;

  const nextJsHomeTemplate = `// src/app/page.tsx (Next.js 14 App Router Page Template)
import React from 'react';
import { SearchBar } from '@/components/SearchBar';
import { JobCard } from '@/components/JobCard';
import { prisma } from '@/lib/prisma';

export const revalidate = 7200; // Enable ISR - Revalidate static cache every 2 hours

interface PageProps {
  searchParams: {
    q?: string;
    sector?: string;
    city?: string;
  }
}

export default async function HomePage({ searchParams }: PageProps) {
  // Construct dynamic querying filters
  const query = searchParams.q || "";
  const sector = searchParams.sector || "All";
  const city = searchParams.city || "All";

  // SSR Database query using dynamic filter tags
  const activeJobs = await prisma.jobListing.findMany({
    where: {
      AND: [
        query ? {
          OR: [
            { job_title: { contains: query, mode: 'insensitive' } },
            { organization: { contains: query, mode: 'insensitive' } },
            { description_snippet: { contains: query, mode: 'insensitive' } },
          ]
        } : {},
        sector !== "All" ? { sector: sector as any } : {},
        city !== "All" ? { city: { equals: city, mode: 'insensitive' } } : {},
      ]
    },
    orderBy: { created_at: 'desc' }
  });

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 selection:bg-emerald-100 font-sans">
      {/* Absolute Minimal, Distraction-Free Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-emerald-700 text-xl font-black tracking-tight">PAKISTAN JOB PORTAL</span>
          </div>
          <button className="text-xs font-semibold px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 transition duration-150 rounded">
            English | اردو
          </button>
        </div>
      </header>

      {/* Hero Search Section - Google-Simple */}
      <section className="bg-white border-b border-slate-200 py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-none sm:text-5xl">
            Find Your Career Destination
          </h1>
          <p className="text-slate-500 text-sm max-w-lg mx-auto">
            Search 10,000+ public government sector vacancies, verified corporate options, and daily newspaper clippings.
          </p>
          
          {/* Main search input wrapper */}
          <SearchBar defaultValue={query} />
        </div>
      </section>

      {/* Main Job listings layout */}
      <section className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between pb-6 border-b border-slate-200 mb-8">
          <h2 className="text-md font-bold uppercase tracking-wider text-slate-500">
            Active Job Opportunities ({activeJobs.length})
          </h2>
        </div>
        
        {activeJobs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200">
            <p className="text-slate-400 text-sm">No vacancies match your specific filter queries.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {activeJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}`;

  return (
    <div className="space-y-12">
      {/* Intro Header */}
      <div className="bg-gradient-to-br from-emerald-950 to-zinc-950 p-6 rounded-2xl border border-emerald-900/60 shadow text-zinc-100">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <span>Automated Architecture Blueprint & Solutions</span>
        </h3>
        <p className="text-xs text-zinc-300 mt-1 lines leading-relaxed">
          The specifications and code structures detailed below outline the production deployment layout for Next.js (App Router), Prisma relational modeling, Postgres integration, and an hourly cron Python pipeline featuring AI OCR parsing.
        </p>
      </div>

      {/* Grid of Blueprints */}
      <div className="grid grid-cols-1 gap-8">
        
        {/* Next.js Folder Structure */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
          <div className="bg-zinc-950 border-b border-zinc-800 px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FolderTree className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-zinc-300 font-mono">1. Next.js App Router Structure</span>
            </div>
            <button
              onClick={() => handleCopy(nextJsFolderStructure, "folders")}
              className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded text-[11px] font-mono flex items-center gap-1 transition"
            >
              {copiedSection === "folders" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSection === "folders" ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="p-5 overflow-auto text-xs text-emerald-500 font-mono max-h-72 custom-scrollbar bg-zinc-950/40">
            {nextJsFolderStructure}
          </pre>
        </div>

        {/* Database Modeling */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
          <div className="bg-zinc-950 border-b border-zinc-800 px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-zinc-300 font-mono">2. Prisma Schema Design (PostgreSQL)</span>
            </div>
            <button
              onClick={() => handleCopy(prismaPostgresSchema, "prisma")}
              className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded text-[11px] font-mono flex items-center gap-1 transition"
            >
              {copiedSection === "prisma" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSection === "prisma" ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="p-5 overflow-auto text-xs text-zinc-300 font-mono max-h-[400px] custom-scrollbar bg-zinc-950/40 leading-relaxed text-blue-300">
            {prismaPostgresSchema}
          </pre>
        </div>

        {/* Python Scraper Pipeline */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
          <div className="bg-zinc-950 border-b border-zinc-800 px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-zinc-300 font-mono">3. Python Scraper Bot & Gemini AI OCR Engine</span>
            </div>
            <button
              onClick={() => handleCopy(pythonScraperLogic, "python")}
              className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded text-[11px] font-mono flex items-center gap-1 transition"
            >
              {copiedSection === "python" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSection === "python" ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="p-5 overflow-auto text-xs text-zinc-300 font-mono max-h-[450px] custom-scrollbar bg-zinc-950/40 leading-relaxed text-emerald-300">
            {pythonScraperLogic}
          </pre>
        </div>

        {/* Minimalist Next.js Home Page */}
        <div className="bg-zinc-900 rounded-xl border border-zinc-800 overflow-hidden">
          <div className="bg-zinc-950 border-b border-zinc-800 px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-zinc-300 font-mono">4. Clean Next.js Home Page Template (Tailwind)</span>
            </div>
            <button
              onClick={() => handleCopy(nextJsHomeTemplate, "nextjs")}
              className="p-1 px-2.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 rounded text-[11px] font-mono flex items-center gap-1 transition"
            >
              {copiedSection === "nextjs" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSection === "nextjs" ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="p-5 overflow-auto text-xs text-zinc-300 font-mono max-h-[500px] custom-scrollbar bg-zinc-950/40 leading-relaxed text-yellow-100">
            {nextJsHomeTemplate}
          </pre>
        </div>

      </div>
    </div>
  );
}
