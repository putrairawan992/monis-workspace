import type { AccessoryType, ChairId, DeskId } from "@/lib/workspace-catalog";
import type { AccessoryInstance } from "@/lib/workspace-state";
import type { CSSProperties } from "react";

type Props = {
  deskId: DeskId;
  chairId: ChairId;
  accessories: AccessoryInstance[];
  onRemoveAccessory?: (id: string) => void;
};

type Placement = {
  left: string;
  top: string;
  z: number;
  scale?: number;
  rotate?: number;
};

function placementsForAccessory(type: AccessoryType, index: number): Placement {
  if (type === "monitor") {
    const list: Placement[] = [
      { left: "42%", top: "33%", z: 30, scale: 1.0 },
      { left: "56%", top: "34%", z: 29, scale: 0.98 },
      { left: "28%", top: "34%", z: 28, scale: 0.98 },
    ];
    return list[Math.min(index, list.length - 1)];
  }
  if (type === "lamp") return { left: "70%", top: "23%", z: 35, scale: 1.0 };
  if (type === "plant") {
    const list: Placement[] = [
      { left: "18%", top: "38%", z: 26, scale: 1.0 },
      { left: "80%", top: "39%", z: 26, scale: 0.92 },
    ];
    return list[Math.min(index, list.length - 1)];
  }
  if (type === "laptop") return { left: "32%", top: "41%", z: 32, scale: 0.95 };
  return { left: "60%", top: "48%", z: 40, scale: 0.9, rotate: -8 };
}

export function WorkspaceStage({ deskId, chairId, accessories, onRemoveAccessory }: Props) {
  const accessoryIndices: Record<string, number> = {};

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-b from-white to-zinc-50 shadow-sm">
      <div className="absolute inset-0 opacity-40">
        <div className="absolute left-[-40%] top-[-30%] h-[500px] w-[500px] rounded-full bg-gradient-to-br from-emerald-200 to-cyan-200 blur-3xl" />
        <div className="absolute right-[-35%] bottom-[-35%] h-[520px] w-[520px] rounded-full bg-gradient-to-br from-amber-200 to-fuchsia-200 blur-3xl" />
      </div>

      <div className="absolute inset-x-0 bottom-8 mx-auto h-24 w-[92%] rounded-[999px] bg-zinc-100/70" />

      <div className="absolute inset-0 flex items-end justify-center pb-16">
        <div className="relative h-[260px] w-[520px] max-w-[92%]">
          <div className="absolute left-1/2 top-[34%] z-10 -translate-x-1/2">
            <ChairArt chairId={chairId} />
          </div>

          <div className="absolute left-1/2 top-[38%] z-20 -translate-x-1/2">
            <DeskArt deskId={deskId} />
          </div>

          {accessories.map((a) => {
            accessoryIndices[a.type] = (accessoryIndices[a.type] ?? 0) + 1;
            const index = accessoryIndices[a.type] - 1;
            const p = placementsForAccessory(a.type, index);
            const style: CSSProperties = {
              left: p.left,
              top: p.top,
              zIndex: p.z,
              transform: `translate(-50%, -50%) scale(${p.scale ?? 1}) rotate(${p.rotate ?? 0}deg)`,
            };

            return (
              <button
                key={a.id}
                type="button"
                onClick={onRemoveAccessory ? () => onRemoveAccessory(a.id) : undefined}
                className="group absolute select-none rounded-xl p-1 transition hover:bg-white/70 active:scale-[0.99]"
                style={style}
                aria-label="Remove accessory"
                title={onRemoveAccessory ? "Click to remove" : undefined}
              >
                <AccessoryArt type={a.type} />
                {onRemoveAccessory ? (
                  <span className="pointer-events-none absolute -right-2 -top-2 hidden h-5 w-5 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-semibold text-white shadow group-hover:flex">
                    ×
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="absolute left-4 top-4 z-50 flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1.5 text-xs font-medium text-zinc-700 backdrop-blur">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        Live preview
      </div>
    </div>
  );
}

function DeskArt({ deskId }: { deskId: DeskId }) {
  if (deskId === "desk-white") return <DeskWhite />;
  return <DeskOak />;
}

function ChairArt({ chairId }: { chairId: ChairId }) {
  if (chairId === "chair-minimal") return <ChairMinimal />;
  return <ChairErgo />;
}

function AccessoryArt({ type }: { type: AccessoryType }) {
  if (type === "monitor") return <Monitor />;
  if (type === "lamp") return <Lamp />;
  if (type === "plant") return <Plant />;
  if (type === "laptop") return <LaptopStand />;
  return <CoffeeMug />;
}

function DeskOak() {
  return (
    <svg width="520" height="180" viewBox="0 0 520 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="56" y="50" width="408" height="34" rx="10" fill="#C89B5B" />
      <rect x="56" y="50" width="408" height="34" rx="10" fill="url(#oak)" opacity="0.65" />
      <rect x="70" y="84" width="52" height="70" rx="10" fill="#2B2B2B" opacity="0.85" />
      <rect x="398" y="84" width="52" height="70" rx="10" fill="#2B2B2B" opacity="0.85" />
      <rect x="98" y="98" width="12" height="56" rx="6" fill="#1F1F1F" opacity="0.9" />
      <rect x="410" y="98" width="12" height="56" rx="6" fill="#1F1F1F" opacity="0.9" />
      <path
        d="M146 88H374"
        stroke="#8B5E2F"
        strokeOpacity="0.35"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="oak" x1="56" y1="50" x2="464" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E4B06A" />
          <stop offset="1" stopColor="#A06B32" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DeskWhite() {
  return (
    <svg width="520" height="180" viewBox="0 0 520 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="52" y="46" width="416" height="38" rx="12" fill="#F4F4F5" />
      <rect x="52" y="46" width="416" height="38" rx="12" fill="url(#shine)" opacity="0.8" />
      <rect x="78" y="84" width="64" height="78" rx="12" fill="#111827" opacity="0.92" />
      <rect x="378" y="84" width="64" height="78" rx="12" fill="#111827" opacity="0.92" />
      <rect x="108" y="94" width="10" height="68" rx="5" fill="#0B1220" opacity="0.95" />
      <rect x="404" y="94" width="10" height="68" rx="5" fill="#0B1220" opacity="0.95" />
      <path
        d="M166 86H354"
        stroke="#9CA3AF"
        strokeOpacity="0.55"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="shine" x1="52" y1="46" x2="468" y2="84" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#D4D4D8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ChairErgo() {
  return (
    <svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M88 56C88 42.7452 98.7452 32 112 32H132C145.255 32 156 42.7452 156 56V102C156 120.778 140.778 136 122 136C103.222 136 88 120.778 88 102V56Z"
        fill="#111827"
        opacity="0.92"
      />
      <path
        d="M78 122C78 110.954 86.9543 102 98 102H142C153.046 102 162 110.954 162 122V148C162 162.359 150.359 174 136 174H104C89.6406 174 78 162.359 78 148V122Z"
        fill="#0F172A"
        opacity="0.96"
      />
      <rect x="116" y="170" width="8" height="34" rx="4" fill="#111827" />
      <path d="M120 204L84 214" stroke="#111827" strokeWidth="10" strokeLinecap="round" />
      <path d="M120 204L156 214" stroke="#111827" strokeWidth="10" strokeLinecap="round" />
      <circle cx="84" cy="216" r="8" fill="#111827" />
      <circle cx="156" cy="216" r="8" fill="#111827" />
    </svg>
  );
}

function ChairMinimal() {
  return (
    <svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="84" y="40" width="72" height="88" rx="20" fill="#18181B" opacity="0.92" />
      <rect x="74" y="120" width="92" height="44" rx="16" fill="#09090B" opacity="0.96" />
      <rect x="116" y="162" width="8" height="44" rx="4" fill="#111827" />
      <path d="M120 206L92 216" stroke="#111827" strokeWidth="10" strokeLinecap="round" />
      <path d="M120 206L148 216" stroke="#111827" strokeWidth="10" strokeLinecap="round" />
      <circle cx="92" cy="218" r="8" fill="#111827" />
      <circle cx="148" cy="218" r="8" fill="#111827" />
    </svg>
  );
}

function Monitor() {
  return (
    <svg width="160" height="120" viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="18" y="16" width="124" height="72" rx="12" fill="#0B1220" />
      <rect x="28" y="26" width="104" height="52" rx="10" fill="#111827" />
      <path d="M62 92H98" stroke="#0B1220" strokeWidth="10" strokeLinecap="round" />
      <path d="M80 92V104" stroke="#0B1220" strokeWidth="10" strokeLinecap="round" />
      <rect x="54" y="102" width="52" height="10" rx="5" fill="#0B1220" />
      <path d="M36 56H124" stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function Lamp() {
  return (
    <svg width="120" height="140" viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M70 28L108 50" stroke="#0B1220" strokeWidth="10" strokeLinecap="round" />
      <path d="M70 28L42 58" stroke="#0B1220" strokeWidth="10" strokeLinecap="round" />
      <path
        d="M108 50C101 62 90 70 76 72C72 62 70 52 70 42C83 38 96 40 108 50Z"
        fill="#111827"
      />
      <path d="M42 58L42 112" stroke="#0B1220" strokeWidth="10" strokeLinecap="round" />
      <rect x="22" y="108" width="40" height="14" rx="7" fill="#0B1220" />
      <path d="M84 60C72 70 58 76 42 76" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="10" strokeLinecap="round" />
    </svg>
  );
}

function Plant() {
  return (
    <svg width="120" height="140" viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M56 58C52 44 36 36 26 40C26 56 38 72 54 76"
        fill="#16A34A"
        opacity="0.9"
      />
      <path
        d="M64 58C68 44 84 36 94 40C94 56 82 72 66 76"
        fill="#22C55E"
        opacity="0.9"
      />
      <path d="M60 54V84" stroke="#14532D" strokeWidth="8" strokeLinecap="round" />
      <path
        d="M32 84H88L82 120C81.2 124.8 77 128 72 128H48C43 128 38.8 124.8 38 120L32 84Z"
        fill="#B45309"
        opacity="0.9"
      />
      <path d="M38 92H82" stroke="#FDBA74" strokeOpacity="0.6" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}

function LaptopStand() {
  return (
    <svg width="140" height="120" viewBox="0 0 140 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M30 46C30 38.268 36.268 32 44 32H96C103.732 32 110 38.268 110 46V56H30V46Z"
        fill="#111827"
      />
      <path d="M30 56H110L98 80H42L30 56Z" fill="#0B1220" />
      <rect x="26" y="80" width="88" height="14" rx="7" fill="#0B1220" />
      <path d="M52 44H88" stroke="#22D3EE" strokeOpacity="0.3" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function CoffeeMug() {
  return (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M28 46C28 39.3726 33.3726 34 40 34H72C78.6274 34 84 39.3726 84 46V78C84 89.0457 75.0457 98 64 98H48C36.9543 98 28 89.0457 28 78V46Z"
        fill="#111827"
      />
      <path
        d="M84 52H92C98.6274 52 104 57.3726 104 64C104 70.6274 98.6274 76 92 76H84V52Z"
        fill="#0B1220"
      />
      <path d="M42 54H70" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="8" strokeLinecap="round" />
      <path d="M46 26C40 34 46 40 40 48" stroke="#A1A1AA" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" />
      <path d="M64 26C58 34 64 40 58 48" stroke="#A1A1AA" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
