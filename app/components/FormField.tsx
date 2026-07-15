import type { LucideIcon } from "lucide-react";

export default function FormField({
  label, icon: Icon, value, onChange, placeholder, type = "text",
}: {
  label: string;
  icon: LucideIcon;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>
      <div className="relative">
        <Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type={type}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-md border border-surface-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted transition focus:border-brand-blue focus:outline-none"
        />
      </div>
    </div>
  );
}