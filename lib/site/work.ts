import type { WorkItem } from "@/types";

/** ผลงานล่าสุด — ภาพจาก public/media/<media>.webp ถ้าไม่มีไฟล์จะแสดงพื้นสี tone */
export const WORK_ITEMS: WorkItem[] = [
  {
    title: "ย้ายคอนโด 2 ห้องนอน",
    location: "ทองหล่อ → อ่อนนุช",
    detail: "6 ล้อ · คนยก 3 คน · 5 ชั่วโมง",
    media: "work-condo-thonglor",
    tone: "from-navy to-navy-700",
  },
  {
    title: "ย้ายสำนักงาน 28 โต๊ะ",
    location: "อโศก → พระราม 9",
    detail: "10 ล้อ 2 เที่ยว · ย้ายคืนวันศุกร์",
    media: "work-office-asoke",
    tone: "from-brand to-brand-600",
  },
  {
    title: "บ้านเดี่ยว 3 ห้องนอน",
    location: "บางใหญ่ → ราชพฤกษ์ นนทบุรี",
    detail: "10 ล้อ · ถอด-ประกอบตู้ 4 ใบ",
    media: "work-house-nonthaburi",
    tone: "from-navy-700 to-brand",
  },
  {
    title: "ย้ายบ้านข้ามภาค",
    location: "บางนา → เชียงใหม่",
    detail: "เหมา 6 ล้อ · ถึงเช้าวันถัดไป",
    media: "work-chiangmai",
    tone: "from-slate to-navy",
  },
];
