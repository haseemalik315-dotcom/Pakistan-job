/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Job {
  id: string;
  job_title: string;
  organization: string;
  sector: "Government" | "Private" | "Semi-Govt";
  city: string;
  experience_required: string;
  education_required: string;
  source_type: "Newspaper" | "Direct" | "Portal";
  apply_method_instructions: string;
  expiry_date: string;
  salary_range?: string;
  descriptionSnippet: string;
  slug: string;
  official_ad_simulated?: string; // Sourced Newspaper image url mockup
}

export interface ScrapingLog {
  id: string;
  timestamp: string;
  source: string;
  status: "idle" | "running" | "success" | "failed";
  message: string;
  extractedJobsCount?: number;
  ocrTextSnippet?: string;
}

export interface Subscriber {
  phone: string;
  alerts: string[]; // cities or keywords
  active: boolean;
}

export interface ResumeData {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  education: string;
  experience: string;
  skills: string;
  summary: string;
}
