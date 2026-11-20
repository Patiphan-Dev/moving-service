import { Check } from "lucide-react";
import { SERVICES } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaFill } from "@/components/ui/MediaFill";
import { resolveMedia } from "@/lib/media";

export function Services() {
  return (
    <section id="services" className="bg-background py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="บริการของเรา"
          title="ครบทุกความต้องการการขนย้าย"
          description="ตั้งแต่ห้องหอไปจนถึงสำนักงานทั้งชั้น ทีมยก ช่างถอดประกอบ และรถเป็นของบริษัทเอง ไม่จ้างต่อ"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, description, features, media }) => (
            <article
              key={title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-brand/40 hover:shadow-lg"
            >
              {resolveMedia(media) && (
                <div className="relative -mx-7 -mt-7 mb-6 aspect-[16/9]">
                  <MediaFill id={media} alt={title} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </div>
              )}
              <span className="grid size-13 place-items-center rounded-xl bg-navy text-white transition group-hover:bg-brand">
                <Icon className="size-6" strokeWidth={2.1} />
              </span>
              <h3 className="mt-5 text-xl font-bold text-navy">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate">
                {description}
              </p>
              <ul className="mt-5 space-y-2 border-t border-line pt-4">
                {features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-slate"
                  >
                    <Check className="size-4 text-brand" strokeWidth={3} />
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
