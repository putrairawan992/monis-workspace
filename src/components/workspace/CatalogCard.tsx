import { formatUsd } from "@/lib/price";

type Props = {
  title: string;
  blurb: string;
  pricePerMonth: number;
  selected: boolean;
  onSelect: () => void;
  children: React.ReactNode;
};

export function CatalogCard({ title, blurb, pricePerMonth, selected, onSelect, children }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={[
        "group flex w-full flex-col gap-3 rounded-2xl border p-4 text-left transition",
        selected
          ? "border-zinc-900 bg-zinc-900 text-white shadow-sm"
          : "border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-50",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="text-sm font-semibold">{title}</div>
          <div className={selected ? "mt-1 text-xs text-white/70" : "mt-1 text-xs text-zinc-600"}>{blurb}</div>
        </div>
        <div className="shrink-0 text-sm font-semibold">{formatUsd(pricePerMonth)}/mo</div>
      </div>
      <div
        className={[
          "flex h-20 items-center justify-center rounded-xl border transition",
          selected
            ? "border-white/15 bg-white/10"
            : "border-zinc-200 bg-zinc-50 group-hover:bg-white",
        ].join(" ")}
      >
        <div className={selected ? "opacity-95" : "opacity-90"}>{children}</div>
      </div>
    </button>
  );
}

