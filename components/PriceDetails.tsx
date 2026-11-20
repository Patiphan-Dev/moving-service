import { CircleAlert, Plus } from "lucide-react";
import { ADD_ONS, PRICE_FACTORS } from "@/lib/site";

/** ปัจจัยที่ทำให้ราคาเปลี่ยน + เรตบริการเสริม — แสดงใต้การ์ดราคา */
export function PriceDetails() {
  return (
    <div className="mt-10 grid gap-6 lg:grid-cols-2">
      <div className="rounded-2xl border border-line bg-white p-7">
        <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
          <CircleAlert className="size-5 text-accent" strokeWidth={2.2} />
          อะไรทำให้ราคาเปลี่ยน
        </h3>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate">
          {PRICE_FACTORS.map((factor) => (
            <li key={factor} className="flex gap-2">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />
              {factor}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-line bg-white p-7">
        <h3 className="flex items-center gap-2 text-lg font-bold text-navy">
          <Plus className="size-5 text-accent" strokeWidth={2.6} />
          บริการเสริมและเรตอ้างอิง
        </h3>
        <dl className="mt-4 divide-y divide-line text-sm">
          {ADD_ONS.map(({ label, price }) => (
            <div key={label} className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="text-slate">{label}</dt>
              <dd className="shrink-0 text-right font-semibold text-navy">{price}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
