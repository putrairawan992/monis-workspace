import { formatUsd } from "@/lib/price";
import { getAccessory, getChair, getDesk, type AccessoryType } from "@/lib/workspace-catalog";
import type { WorkspaceState } from "@/lib/workspace-state";

type Props = {
  open: boolean;
  state: WorkspaceState;
  onClose: () => void;
  onConfirm: () => void;
};

export function CheckoutModal({ open, state, onClose, onConfirm }: Props) {
  if (!open) return null;

  const desk = getDesk(state.deskId);
  const chair = getChair(state.chairId);
  const totalAccessories = state.accessories.reduce((sum, a) => sum + (getAccessory(a.type)?.pricePerMonth ?? 0), 0);
  const total = (desk?.pricePerMonth ?? 0) + (chair?.pricePerMonth ?? 0) + totalAccessories;

  const grouped = state.accessories.reduce<Record<string, number>>((acc, a) => {
    acc[a.type] = (acc[a.type] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close"
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-xl rounded-t-3xl border border-zinc-200 bg-white p-6 shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900">Ready to rent?</h2>
            <p className="mt-1 text-sm text-zinc-600">Review your setup and confirm. Monthly pricing shown.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-zinc-200 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
          >
            Close
          </button>
        </div>

        <div className="mt-6 grid gap-4">
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-900">{desk?.name ?? "Desk"}</span>
              <span className="text-sm font-semibold text-zinc-900">{formatUsd(desk?.pricePerMonth ?? 0)}/mo</span>
            </div>
            <p className="mt-1 text-xs text-zinc-600">{desk?.blurb}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-900">{chair?.name ?? "Chair"}</span>
              <span className="text-sm font-semibold text-zinc-900">{formatUsd(chair?.pricePerMonth ?? 0)}/mo</span>
            </div>
            <p className="mt-1 text-xs text-zinc-600">{chair?.blurb}</p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-zinc-900">Accessories</span>
              <span className="text-sm font-semibold text-zinc-900">{formatUsd(totalAccessories)}/mo</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {Object.keys(grouped).length === 0 ? (
                <span className="text-xs text-zinc-600">No accessories yet.</span>
              ) : (
                Object.entries(grouped).map(([type, count]) => {
                  const item = getAccessory(type as AccessoryType);
                  const label = item ? item.name : type;
                  return (
                    <span
                      key={type}
                      className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-800"
                    >
                      {label}
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700">
                        ×{count}
                      </span>
                    </span>
                  );
                })
              )}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4">
            <span className="text-sm font-medium text-zinc-900">Total</span>
            <span className="text-lg font-semibold text-zinc-900">{formatUsd(total)}/mo</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-xl border border-zinc-200 px-4 text-sm font-semibold text-zinc-800 hover:bg-zinc-50"
          >
            Keep tweaking
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="h-11 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white hover:bg-zinc-800"
          >
            Confirm rental
          </button>
        </div>
      </div>
    </div>
  );
}
