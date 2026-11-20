import Image from "next/image";
import { resolveMedia } from "@/lib/media";
import type { MediaId } from "@/types";

interface MediaFillProps {
  id: MediaId;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/**
 * ภาพเต็มกรอบ (parent ต้อง relative) — แสดงเมื่อมี public/media/<id>.webp ตอน build
 * ถ้าไม่มีไฟล์คืน null เพื่อให้ layout เดิม (พื้นสี/ลวดลาย) ทำงานต่อ
 */
export function MediaFill({ id, alt, sizes, className = "", priority = false }: MediaFillProps) {
  const src = resolveMedia(id);
  if (!src) return null;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
