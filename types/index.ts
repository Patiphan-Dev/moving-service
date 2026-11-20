import type { LucideIcon } from "lucide-react";

/** ชื่อไฟล์ภาพใน public/media/<id>.webp — ดู docs/MEDIA-PROMPTS.md */
export type MediaId =
  | "hero-truck-loading"
  | "service-home"
  | "service-office"
  | "service-truck"
  | "service-special"
  | "service-assembly"
  | "service-packing"
  | "work-condo-thonglor"
  | "work-office-asoke"
  | "work-house-nonthaburi"
  | "work-chiangmai"
  | "fleet-warehouse";

export interface NavLink {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  media: MediaId;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceArea {
  zone: string;
  detail: string;
}

export interface PricingTier {
  name: string;
  vehicle: string;
  priceFrom: string;
  included: string[];
  suitableFor: string;
  highlighted?: boolean;
}

export interface PriceItem {
  label: string;
  price: string;
}

export interface WorkItem {
  title: string;
  location: string;
  detail: string;
  media: MediaId;
  tone: string;
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactInfo {
  /** รูปแบบสำหรับลิงก์ tel: (ตัวเลขล้วน) */
  phone: string;
  phoneDisplay: string;
  officePhone: string;
  officePhoneDisplay: string;
  lineId: string;
  lineUrl: string;
  email: string;
  address: string;
  warehouse: string;
  hours: string;
  fieldHours: string;
}
