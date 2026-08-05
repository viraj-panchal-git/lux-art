"use client";

export function DeleteForm({
  action,
  label = "Delete",
  confirmMessage = "Delete this item permanently?",
}: {
  action: () => Promise<void>;
  label?: string;
  confirmMessage?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!window.confirm(confirmMessage)) e.preventDefault();
      }}
    >
      <button
        type="submit"
        className="text-xs uppercase tracking-[0.16em] text-red-700 hover:underline"
      >
        {label}
      </button>
    </form>
  );
}
