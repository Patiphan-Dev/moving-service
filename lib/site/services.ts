import {
  Home,
  Building2,
  Truck,
  Piano,
  Wrench,
  PackageOpen,
  ShieldCheck,
  Star,
  CalendarCheck,
} from "lucide-react";
import type { Service, Stat } from "@/types";
import { BRAND } from "./brand";

export const STATS: Stat[] = [
  { value: `${BRAND.yearsInService} ปี`, label: `ให้บริการตั้งแต่ปี ${BRAND.established}`, icon: ShieldCheck },
  { value: BRAND.jobsDone, label: "งานขนย้ายที่ส่งมอบแล้ว", icon: CalendarCheck },
  { value: `${BRAND.fleetSize} คัน`, label: "รถของบริษัทเอง กระบะ–10 ล้อ", icon: Truck },
  { value: `${BRAND.rating}/5`, label: `จาก ${BRAND.reviewCount} รีวิวลูกค้า`, icon: Star },
];

export const SERVICES: Service[] = [
  {
    icon: Home,
    title: "ขนย้ายบ้าน / คอนโด",
    description:
      "ห่อเฟอร์นิเจอร์ด้วยผ้าห่มกันกระแทก ยกขึ้น-ลงลิฟต์ขนของ และจัดวางตามผังห้องที่ปลายทาง",
    features: ["ประสานนิติบุคคลจองลิฟต์ให้", "ห่อผ้าห่ม+ฟิล์มยืดฟรี", "คุ้มครองของเสียหาย"],
    media: "service-home",
  },
  {
    icon: Building2,
    title: "ขนย้ายสำนักงาน",
    description:
      "สำรวจหน้างานก่อนวันย้าย ติดป้ายรหัสโต๊ะ-ลังตามผังใหม่ ย้ายคืนวันศุกร์ จันทร์เข้างานได้ปกติ",
    features: ["สำรวจหน้างานฟรี", "ย้ายกลางคืน/วันหยุด", "ถอดสาย-ห่อคอมพิวเตอร์"],
    media: "service-office",
  },
  {
    icon: Truck,
    title: "เหมารถข้ามจังหวัด",
    description:
      "เหมาคัน 6 ล้อ / 10 ล้อ ไปเชียงใหม่ ขอนแก่น ภูเก็ต และทุกภาค คนขับประจำบริษัท ติดตาม GPS ได้",
    features: ["ราคาเหมาตามเส้นทาง", "ส่งพิกัดรถให้ลูกค้า", "รับจองล่วงหน้า"],
    media: "service-truck",
  },
  {
    icon: Piano,
    title: "ของชิ้นใหญ่ / ของพิเศษ",
    description:
      "เปียโน ตู้เซฟ ตู้ปลา เครื่องออกกำลังกาย และของที่ต้องใช้อุปกรณ์ยกเฉพาะ ประเมินจากรูปก่อนทุกครั้ง",
    features: ["สายรัด+ล้อเลื่อนยกของหนัก", "ลังไม้สั่งทำ", "ทีมยกของหนักโดยเฉพาะ"],
    media: "service-special",
  },
  {
    icon: Wrench,
    title: "ถอด-ประกอบเฟอร์นิเจอร์",
    description:
      "ถอดตู้เสื้อผ้า เตียง โต๊ะทำงาน ชั้น IKEA เก็บน็อตแยกถุงพร้อมป้าย แล้วประกอบคืนให้ที่ปลายทาง",
    features: ["ช่างประจำทีม", "แยกถุงอะไหล่ทุกชิ้น", "ติดตั้งผ้าม่าน/ทีวีติดผนังได้"],
    media: "service-assembly",
  },
  {
    icon: PackageOpen,
    title: "แพ็กของ + อุปกรณ์",
    description:
      "จำหน่ายกล่อง เทป บับเบิล หรือให้ทีมแพ็กให้ทั้งบ้าน ฝากเก็บของที่โกดังบางพลีได้แบบรายเดือน",
    features: ["กล่องลูกฟูก 5 ชั้น", "แพ็กของจานแก้วแยกชิ้น", "ฝากเก็บของรายเดือน"],
    media: "service-packing",
  },
];
