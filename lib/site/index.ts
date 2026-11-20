/**
 * ศูนย์กลางข้อมูลธุรกิจ — แยกตามหมวด แก้ไฟล์ย่อยเพื่ออัปเดตทั้งเว็บ
 * component ทุกตัว import ผ่าน "@/lib/site" ที่เดียว
 */
export { BRAND, CONTACT, NAV_LINKS, DEMO_NOTICE } from "./brand";
export { STATS, SERVICES } from "./services";
export { PROCESS, SERVICE_AREAS } from "./process";
export { PRICING, PRICE_FACTORS, ADD_ONS } from "./pricing";
export { TESTIMONIALS } from "./reviews";
export { FAQS } from "./faq";
export { WORK_ITEMS } from "./work";
