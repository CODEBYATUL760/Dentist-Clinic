/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Treatment {
  id: string;
  name: string;
  category: "General" | "Cosmetic" | "Surgical" | "Pediatric" | "Orthodontic";
  image: string;
  shortDesc: string;
  overview: string;
  symptoms: string[];
  benefits: string[];
  procedure: string[];
  duration: string;
  recoveryTime: string;
  price: string;
  faqs: { q: string; a: string }[];
}

export interface Appointment {
  id: string;
  patientName: string;
  mobileNumber: string;
  email: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  treatmentId: string;
  treatmentName: string;
  preferredDate: string; // YYYY-MM-DD
  preferredTime: string; // HH:MM (e.g. "09:30 AM")
  address?: string;
  notes?: string;
  status: "Pending" | "Approved" | "Rejected" | "Completed" | "Cancelled";
  createdAt: string;
}

export interface Doctor {
  name: string;
  title: string;
  image: string;
  qualifications: string[];
  experience: string;
  specialization: string[];
  bio: string;
  achievements: string[];
  languages: string[];
  workingHours: { days: string; hours: string }[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
  status: "unread" | "read";
}

export interface Blog {
  id: string;
  title: string;
  category: string;
  image: string;
  summary: string;
  content: string; // Markdown / HTML text
  readTime: string;
  author: string;
  date: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  treatmentName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "clinic" | "equipment" | "staff" | "before_after";
  image: string;
  beforeImage?: string; // For before/after comparisons
  afterImage?: string;
  description: string;
}
