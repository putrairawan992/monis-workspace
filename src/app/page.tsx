"use client";

import { CheckoutModal } from "@/components/workspace/CheckoutModal";
import { CatalogCard } from "@/components/workspace/CatalogCard";
import { AccessoryThumb, ChairThumb, DeskThumb } from "@/components/workspace/Thumbs";
import { WorkspaceStage } from "@/components/workspace/WorkspaceStage";
import { formatUsd } from "@/lib/price";
import { ACCESSORIES, CHAIRS, DESKS, getAccessory, getChair, getDesk, type AccessoryType } from "@/lib/workspace-catalog";
import { countAccessoriesByType, DEFAULT_WORKSPACE_STATE, workspaceReducer } from "@/lib/workspace-state";
import { useMemo, useReducer, useState } from "react";

export default function Home() {
  return <WorkspaceBuilder />;
}

type Tab = "desk" | "chair" | "accessories";

function WorkspaceBuilder() {
  const [tab, setTab] = useState<Tab>("desk");
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [justRented, setJustRented] = useState(false);

  const [state, dispatch] = useReducer(workspaceReducer, DEFAULT_WORKSPACE_STATE);
  const accessoryCounts = useMemo(() => countAccessoriesByType(state), [state]);

  const desk = getDesk(state.deskId);
  const chair = getChair(state.chairId);
  const accessoriesTotal = state.accessories.reduce((sum, a) => sum + (getAccessory(a.type)?.pricePerMonth ?? 0), 0);
  const total = (desk?.pricePerMonth ?? 0) + (chair?.pricePerMonth ?? 0) + accessoriesTotal;

  const accessoryCount = state.accessories.length;

  return (
    <div className="min-h-screen bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/80">
              monis.rent
              <span className="h-1 w-1 rounded-full bg-white/40" />
              Workspace Builder
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Design your dream setup in Bali
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/70">
              Pick a desk, choose a chair, add accessories. Click any accessory in the preview to remove it.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-2xl bg-white/10 px-4 py-3 text-sm text-white/85">
              <div className="flex items-baseline justify-between gap-6">
                <span className="text-white/70">Monthly total</span>
                <span className="text-lg font-semibold text-white">{formatUsd(total)}/mo</span>
              </div>
              <div className="mt-1 text-xs text-white/55">
                Desk + chair + {accessoryCount} accessory{accessoryCount === 1 ? "" : "ies"}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => dispatch({ type: "reset" })}
                className="h-11 rounded-xl border border-white/15 bg-white/5 px-4 text-sm font-semibold text-white/85 hover:bg-white/10"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="h-11 rounded-xl bg-white px-5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100"
              >
                Rent this setup
              </button>
            </div>
          </div>
        </header>

        <div className="mt-8 grid gap-6 lg:grid-cols-[360px_1fr]">
          <aside className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
            <div className="grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-white/5 p-1">
              <TabButton active={tab === "desk"} onClick={() => setTab("desk")} label="Desks" />
              <TabButton active={tab === "chair"} onClick={() => setTab("chair")} label="Chairs" />
              <TabButton active={tab === "accessories"} onClick={() => setTab("accessories")} label="Accessories" />
            </div>

            <div className="mt-4">
              {tab === "desk" ? (
                <div className="grid gap-3">
                  {DESKS.map((d) => (
                    <CatalogCard
                      key={d.id}
                      title={d.name}
                      blurb={d.blurb}
                      pricePerMonth={d.pricePerMonth}
                      selected={state.deskId === d.id}
                      onSelect={() => dispatch({ type: "selectDesk", deskId: d.id })}
                    >
                      <DeskThumb deskId={d.id} />
                    </CatalogCard>
                  ))}
                </div>
              ) : null}

              {tab === "chair" ? (
                <div className="grid gap-3">
                  {CHAIRS.map((c) => (
                    <CatalogCard
                      key={c.id}
                      title={c.name}
                      blurb={c.blurb}
                      pricePerMonth={c.pricePerMonth}
                      selected={state.chairId === c.id}
                      onSelect={() => dispatch({ type: "selectChair", chairId: c.id })}
                    >
                      <ChairThumb chairId={c.id} />
                    </CatalogCard>
                  ))}
                </div>
              ) : null}

              {tab === "accessories" ? (
                <div className="grid gap-3">
                  {ACCESSORIES.map((a) => {
                    const count = accessoryCounts[a.type] ?? 0;
                    const max = a.max ?? Infinity;
                    const canAdd = count < max;
                    return (
                      <div
                        key={a.type}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                            <AccessoryThumb type={a.type} />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-baseline gap-2">
                              <div className="truncate text-sm font-semibold text-white">{a.name}</div>
                              <div className="shrink-0 text-xs font-semibold text-white/70">
                                {formatUsd(a.pricePerMonth)}/mo
                              </div>
                            </div>
                            <div className="mt-1 text-xs text-white/55">{a.blurb}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => dispatch({ type: "removeAccessoryType", accessoryType: a.type })}
                            disabled={count === 0}
                            className={[
                              "h-9 w-9 rounded-xl border text-base font-semibold transition",
                              count === 0
                                ? "cursor-not-allowed border-white/10 bg-white/5 text-white/25"
                                : "border-white/15 bg-white/5 text-white/85 hover:bg-white/10",
                            ].join(" ")}
                            aria-label={`Remove ${a.name}`}
                          >
                            –
                          </button>
                          <div className="w-8 text-center text-sm font-semibold text-white/85">{count}</div>
                          <button
                            type="button"
                            onClick={() => dispatch({ type: "addAccessory", accessoryType: a.type })}
                            disabled={!canAdd}
                            className={[
                              "h-9 w-9 rounded-xl border text-base font-semibold transition",
                              !canAdd
                                ? "cursor-not-allowed border-white/10 bg-white/5 text-white/25"
                                : "border-white/15 bg-white text-zinc-900 hover:bg-zinc-100",
                            ].join(" ")}
                            aria-label={`Add ${a.name}`}
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>

            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/60">
              <div className="flex items-center justify-between">
                <span>Tip</span>
                <span className="rounded-full bg-white/10 px-2 py-0.5 font-semibold text-white/75">Preview</span>
              </div>
              <div className="mt-2 leading-5">
                Click any accessory in the preview to remove it. Add up to 3 monitors, 2 plants.
              </div>
            </div>
          </aside>

          <main className="space-y-4">
            <WorkspaceStage
              deskId={state.deskId}
              chairId={state.chairId}
              accessories={state.accessories}
              onRemoveAccessory={(id) => dispatch({ type: "removeAccessoryInstance", instanceId: id })}
            />

            <div className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 text-white/80 backdrop-blur sm:grid-cols-2">
              <div className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white/60">Selected desk</div>
                  <div className="mt-1 truncate text-sm font-semibold text-white">{desk?.name ?? "Desk"}</div>
                </div>
                <div className="shrink-0 text-sm font-semibold text-white">{formatUsd(desk?.pricePerMonth ?? 0)}/mo</div>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white/60">Selected chair</div>
                  <div className="mt-1 truncate text-sm font-semibold text-white">{chair?.name ?? "Chair"}</div>
                </div>
                <div className="shrink-0 text-sm font-semibold text-white">{formatUsd(chair?.pricePerMonth ?? 0)}/mo</div>
              </div>

              <div className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 sm:col-span-2">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white/60">Accessories</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {Object.entries(accessoryCounts)
                      .filter(([, v]) => (v ?? 0) > 0)
                      .slice(0, 6)
                      .map(([k, v]) => (
                        <span
                          key={k}
                          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85"
                        >
                          {getAccessory(k as AccessoryType)?.name ?? k}
                          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-white/70">
                            ×{v}
                          </span>
                        </span>
                      ))}
                    {accessoryCount === 0 ? <span className="text-xs text-white/55">No accessories yet.</span> : null}
                  </div>
                </div>
                <div className="shrink-0 text-sm font-semibold text-white">{formatUsd(accessoriesTotal)}/mo</div>
              </div>

              <div className="flex items-center justify-between sm:col-span-2">
                <div className="text-sm font-semibold text-white">Total</div>
                <div className="text-lg font-semibold text-white">{formatUsd(total)}/mo</div>
              </div>
            </div>

            {justRented ? (
              <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-5 text-emerald-50">
                <div className="text-sm font-semibold">Rental confirmed</div>
                <div className="mt-1 text-sm text-emerald-50/80">
                  We’ll reach out to schedule delivery and setup. Enjoy your new workspace.
                </div>
              </div>
            ) : null}
          </main>
        </div>
      </div>

      <CheckoutModal
        open={checkoutOpen}
        state={state}
        onClose={() => setCheckoutOpen(false)}
        onConfirm={() => {
          setCheckoutOpen(false);
          setJustRented(true);
        }}
      />
    </div>
  );
}

function TabButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "h-10 rounded-xl text-sm font-semibold transition",
        active ? "bg-white text-zinc-900" : "text-white/70 hover:bg-white/5 hover:text-white",
      ].join(" ")}
    >
      {label}
    </button>
  );
}
