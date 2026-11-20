import { existsSync } from "node:fs";
import path from "node:path";
import type { MediaId } from "@/types";

const PUBLIC_DIR = path.join(process.cwd(), "public");

/** path สาธารณะของภาพ — ใช้ใน src ของ <Image> */
export function mediaSrc(id: MediaId): string {
  return `/media/${id}.webp`;
}

/**
 * คืน src เมื่อมีไฟล์ใน public/media ตอน build, ไม่มีไฟล์คืน null ให้ component ใช้ layout เดิม
 * ทุกหน้าเป็น static export จึงรันครั้งเดียวตอน build ใช้ได้เฉพาะ Server Component
 */
export function resolveMedia(id: MediaId): string | null {
  const src = mediaSrc(id);
  return existsSync(path.join(PUBLIC_DIR, src)) ? src : null;
}
