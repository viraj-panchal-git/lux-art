import Link from "next/link";

export function AdminPageHeader({
  eyebrow,
  title,
  actionHref,
  actionLabel,
}: {
  eyebrow: string;
  title: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
      <div>
        <p className="luxury-eyebrow text-brass">{eyebrow}</p>
        <h1 className="luxury-heading mt-2 text-4xl md:text-5xl">{title}</h1>
      </div>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="border border-charcoal bg-charcoal px-4 py-3 text-xs uppercase tracking-[0.18em] text-ivory hover:bg-ink"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export function AdminField({
  label,
  name,
  defaultValue,
  type = "text",
  required,
  textarea,
  rows = 4,
  hint,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  rows?: number;
  hint?: string;
  placeholder?: string;
}) {
  const className =
    "mt-2 w-full border-b border-border bg-transparent py-2 text-sm outline-none focus:border-brass";
  return (
    <label className="block">
      <span className="text-[11px] uppercase tracking-[0.18em] text-muted">{label}</span>
      {textarea ? (
        <textarea
          name={name}
          rows={rows}
          required={required}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          className={className}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          className={className}
        />
      )}
      {hint && <span className="mt-1 block text-xs text-muted">{hint}</span>}
    </label>
  );
}

export function AdminCheck({
  label,
  name,
  defaultChecked,
}: {
  label: string;
  name: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center gap-3 text-sm text-muted">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="accent-[#A68B5B]"
      />
      {label}
    </label>
  );
}

export function AdminSubmit({ label = "Save changes" }: { label?: string }) {
  return (
    <button
      type="submit"
      className="border border-charcoal bg-charcoal px-6 py-3 text-xs uppercase tracking-[0.18em] text-ivory hover:bg-ink"
    >
      {label}
    </button>
  );
}
