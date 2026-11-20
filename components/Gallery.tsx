import { MapPin } from "lucide-react";
import { WORK_ITEMS } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaFill } from "@/components/ui/MediaFill";

const DOT_PATTERN = {
  backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
  backgroundSize: "22px 22px",
};

export function Gallery() {
  return (
    <section id="gallery" className="bg-surface py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="ผลงานที่ผ่านมา"
          title="งานขนย้ายล่าสุดของทีม"
          description="งานจากเดือนที่ผ่านมา พร้อมขนาดรถ จำนวนทีม และเวลาที่ใช้จริง"
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {WORK_ITEMS.map(({ title, location, detail, media, tone }) => (
            <figure
              key={media}
              className={`group relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br ${tone}`}
            >
              <div aria-hidden className="absolute inset-0 opacity-15" style={DOT_PATTERN} />
              <MediaFill
                id={media}
                alt={`${title} ${location}`}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="transition duration-500 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent p-5 text-white">
                <p className="text-lg font-bold">{title}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-white/85">
                  <MapPin className="size-4 shrink-0 text-accent" strokeWidth={2.4} />
                  {location}
                </p>
                <p className="mt-1 text-xs text-white/70">{detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
