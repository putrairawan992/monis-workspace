import type { AccessoryType, ChairId, DeskId } from "@/lib/workspace-catalog";

export function DeskThumb({ deskId }: { deskId: DeskId }) {
  if (deskId === "desk-white") return <DeskWhiteThumb />;
  return <DeskOakThumb />;
}

export function ChairThumb({ chairId }: { chairId: ChairId }) {
  if (chairId === "chair-minimal") return <ChairMinimalThumb />;
  return <ChairErgoThumb />;
}

export function AccessoryThumb({ type }: { type: AccessoryType }) {
  if (type === "monitor") return <MonitorThumb />;
  if (type === "lamp") return <LampThumb />;
  if (type === "plant") return <PlantThumb />;
  if (type === "laptop") return <LaptopThumb />;
  return <CoffeeThumb />;
}

function DeskOakThumb() {
  return (
    <svg width="140" height="70" viewBox="0 0 140 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="18" width="116" height="12" rx="6" fill="#C89B5B" />
      <rect x="16" y="30" width="14" height="28" rx="6" fill="#111827" opacity="0.9" />
      <rect x="110" y="30" width="14" height="28" rx="6" fill="#111827" opacity="0.9" />
      <path d="M44 30H96" stroke="#8B5E2F" strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function DeskWhiteThumb() {
  return (
    <svg width="140" height="70" viewBox="0 0 140 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="16" width="120" height="14" rx="7" fill="#F4F4F5" />
      <rect x="18" y="30" width="16" height="30" rx="7" fill="#0B1220" opacity="0.95" />
      <rect x="106" y="30" width="16" height="30" rx="7" fill="#0B1220" opacity="0.95" />
      <path d="M48 30H92" stroke="#9CA3AF" strokeOpacity="0.55" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function ChairErgoThumb() {
  return (
    <svg width="80" height="70" viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="10" width="24" height="28" rx="10" fill="#111827" opacity="0.92" />
      <rect x="22" y="32" width="36" height="18" rx="8" fill="#0B1220" opacity="0.96" />
      <rect x="38" y="48" width="4" height="12" rx="2" fill="#111827" />
      <path d="M40 60L26 64" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 60L54 64" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function ChairMinimalThumb() {
  return (
    <svg width="80" height="70" viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="28" y="10" width="24" height="28" rx="10" fill="#18181B" opacity="0.92" />
      <rect x="22" y="34" width="36" height="16" rx="8" fill="#09090B" opacity="0.96" />
      <rect x="38" y="48" width="4" height="14" rx="2" fill="#111827" />
      <path d="M40 62L28 66" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 62L52 66" stroke="#111827" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function MonitorThumb() {
  return (
    <svg width="90" height="70" viewBox="0 0 90 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="12" width="66" height="34" rx="10" fill="#0B1220" />
      <rect x="20" y="20" width="50" height="18" rx="8" fill="#111827" />
      <path d="M34 50H56" stroke="#0B1220" strokeWidth="6" strokeLinecap="round" />
      <rect x="34" y="54" width="22" height="8" rx="4" fill="#0B1220" />
      <path d="M26 30H64" stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function LampThumb() {
  return (
    <svg width="90" height="70" viewBox="0 0 90 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M44 14L72 28" stroke="#0B1220" strokeWidth="6" strokeLinecap="round" />
      <path d="M44 14L28 32" stroke="#0B1220" strokeWidth="6" strokeLinecap="round" />
      <path d="M28 32V56" stroke="#0B1220" strokeWidth="6" strokeLinecap="round" />
      <rect x="18" y="54" width="22" height="8" rx="4" fill="#0B1220" />
      <path d="M60 32C52 38 42 42 28 42" stroke="#FDE68A" strokeOpacity="0.65" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function PlantThumb() {
  return (
    <svg width="90" height="70" viewBox="0 0 90 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 26C38 18 28 14 22 16C22 26 30 36 38 38" fill="#16A34A" opacity="0.9" />
      <path d="M50 26C52 18 62 14 68 16C68 26 60 36 52 38" fill="#22C55E" opacity="0.9" />
      <path d="M45 24V40" stroke="#14532D" strokeWidth="4" strokeLinecap="round" />
      <path d="M28 40H62L58 62C57.5 64.8 55 66.8 52 66.8H38C35 66.8 32.5 64.8 32 62L28 40Z" fill="#B45309" opacity="0.9" />
    </svg>
  );
}

function LaptopThumb() {
  return (
    <svg width="90" height="70" viewBox="0 0 90 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 24C20 20 23 17 27 17H63C67 17 70 20 70 24V30H20V24Z" fill="#111827" />
      <path d="M20 30H70L62 44H28L20 30Z" fill="#0B1220" />
      <rect x="18" y="44" width="54" height="10" rx="5" fill="#0B1220" />
      <path d="M32 24H58" stroke="#22D3EE" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function CoffeeThumb() {
  return (
    <svg width="90" height="70" viewBox="0 0 90 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 28C20 24 23 20 28 20H52C57 20 60 24 60 28V44C60 52 54 58 46 58H34C26 58 20 52 20 44V28Z" fill="#111827" />
      <path d="M60 30H66C71 30 74 33 74 37C74 41 71 44 66 44H60V30Z" fill="#0B1220" />
      <path d="M30 32H50" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

