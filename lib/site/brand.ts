import type { ContactInfo, NavLink } from "@/types";

/** ปี พ.ศ. ที่ก่อตั้ง — ใช้คำนวณจำนวนปีประสบการณ์ ไม่ต้อง hard-code */
const ESTABLISHED_BE = 2558;
const BE_OFFSET = 543;
const CURRENT_BE = new Date().getFullYear() + BE_OFFSET;

export const BRAND = {
  name: "พีเอ็นขนย้าย",
  nameTh: "พีเอ็นขนย้าย",
  legalName: "บริษัท พีเอ็น มูฟวิ่ง แอนด์ โลจิสติกส์ จำกัด",
  tagline: "ขนย้ายบ้าน คอนโด สำนักงาน ครบจบในทีมเดียว",
  established: String(ESTABLISHED_BE),
  currentYear: String(CURRENT_BE),
  yearsInService: CURRENT_BE - ESTABLISHED_BE,
  jobsDone: "8,600+",
  rating: "4.8",
  reviewCount: "1,240",
  fleetSize: 14,
} as const;

/** ช่องทางติดต่อ — แหล่งเดียวของเบอร์/LINE/อีเมลทั้งเว็บ */
export const CONTACT: ContactInfo = {
  phone: "0893472618",
  phoneDisplay: "089-347-2618",
  officePhone: "021683947",
  officePhoneDisplay: "02-168-3947",
  lineId: "@pnmoving",
  lineUrl: "https://line.me/R/ti/p/@pnmoving",
  email: "info@pnkhonyai.com",
  address: "88/12 ซอยพระราม 9 41 ถนนพระราม 9 แขวงสวนหลวง เขตสวนหลวง กรุงเทพฯ 10250",
  warehouse: "199/3 ม.6 ถ.กิ่งแก้ว ต.ราชาเทวะ อ.บางพลี จ.สมุทรปราการ 10540",
  hours: "รับสาย/ตอบแชท ทุกวัน 08:00 – 19:00 น.",
  fieldHours: "ทีมเข้าหน้างาน 06:00 – 22:00 น. (งานออฟฟิศรับช่วงกลางคืนและวันหยุด)",
};

export const NAV_LINKS: NavLink[] = [
  { label: "บริการ", href: "#services" },
  { label: "ขั้นตอน", href: "#process" },
  { label: "พื้นที่บริการ", href: "#areas" },
  { label: "ผลงาน", href: "#gallery" },
  { label: "ราคา", href: "#pricing" },
  { label: "รีวิว", href: "#reviews" },
  { label: "คำถามพบบ่อย", href: "#faq" },
];

export const DEMO_NOTICE = "เว็บไซต์ตัวอย่างผลงาน — ข้อมูลธุรกิจเป็นข้อมูลสมมติ";
