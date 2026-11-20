import { MapPin, Warehouse } from "lucide-react";
import { CONTACT, SERVICE_AREAS } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { MediaFill } from "@/components/ui/MediaFill";

const GRID_PATTERN = {
  backgroundImage:
    "linear-gradient(white 1px, transparent 0), linear-gradient(90deg, white 1px, transparent 0)",
  backgroundSize: "40px 40px",
};

export function ServiceAreas() {
  return (
    <section id="areas" className="bg-background py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-brand">
              พื้นที่ให้บริการ
            </span>
            <h2 className="mt-3 text-3xl font-bold text-navy sm:text-4xl">
              กรุงเทพฯ ปริมณฑล และเหมาคันทั่วประเทศ
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate">
              รถออกจากโกดังบางพลีทุกเช้า งานในเมืองเข้าถึงหน้างานได้ภายใน 1 ชั่วโมง
              ส่วนงานต่างจังหวัดคิดเป็นราคาเหมาตามเส้นทาง
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {SERVICE_AREAS.map(({ zone, detail }) => (
                <li
                  key={zone}
                  className="flex items-start gap-2 rounded-lg border border-line bg-white px-3 py-2.5"
                >
                  <MapPin className="mt-0.5 size-4 shrink-0 text-accent" strokeWidth={2.4} />
                  <span>
                    <span className="block text-sm font-semibold text-navy">{zone}</span>
                    <span className="block text-xs text-slate">{detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative aspect-square overflow-hidden rounded-3xl bg-navy p-8">
            <div aria-hidden className="absolute inset-0 opacity-10" style={GRID_PATTERN} />
            <MediaFill
              id="fleet-warehouse"
              alt="รถขนย้ายของบริษัทจอดเรียงที่ลานโกดัง"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/40 to-transparent" />
            <div className="relative flex h-full flex-col justify-end">
              <span className="grid size-14 place-items-center rounded-full bg-accent/20 ring-1 ring-accent/40">
                <Warehouse className="size-7 text-accent" strokeWidth={2} />
              </span>
              <p className="mt-5 font-display text-2xl font-bold text-white">
                โกดังและลานจอดรถ บางพลี
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">
                {CONTACT.warehouse}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
