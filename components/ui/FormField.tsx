import type { ReactNode } from "react";

interface FieldProps {
  label: string;
  children: ReactNode;
  required?: boolean;
  className?: string;
}

/** label + ช่องกรอก พร้อมเครื่องหมาย * เมื่อบังคับกรอก */
export function Field({ label, children, required, className = "" }: FieldProps) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-navy">
        {label}
        {required && <span className="text-accent"> *</span>}
      </span>
      {children}
    </label>
  );
}
