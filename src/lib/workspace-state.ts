import type { AccessoryType, ChairId, DeskId } from "./workspace-catalog";

export type AccessoryInstance = {
  id: string;
  type: AccessoryType;
};

export type WorkspaceState = {
  deskId: DeskId;
  chairId: ChairId;
  accessories: AccessoryInstance[];
};

export type WorkspaceAction =
  | { type: "selectDesk"; deskId: DeskId }
  | { type: "selectChair"; chairId: ChairId }
  | { type: "addAccessory"; accessoryType: AccessoryType }
  | { type: "removeAccessoryInstance"; instanceId: string }
  | { type: "removeAccessoryType"; accessoryType: AccessoryType }
  | { type: "reset" };

export const DEFAULT_WORKSPACE_STATE: WorkspaceState = {
  deskId: "desk-oak",
  chairId: "chair-ergonomic",
  accessories: [
    { id: "a-monitor-1", type: "monitor" },
    { id: "a-lamp-1", type: "lamp" },
    { id: "a-plant-1", type: "plant" },
  ],
};

function makeId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

export function workspaceReducer(
  state: WorkspaceState,
  action: WorkspaceAction,
): WorkspaceState {
  switch (action.type) {
    case "selectDesk":
      return { ...state, deskId: action.deskId };
    case "selectChair":
      return { ...state, chairId: action.chairId };
    case "addAccessory": {
      const next: AccessoryInstance = {
        id: makeId(`a-${action.accessoryType}`),
        type: action.accessoryType,
      };
      return { ...state, accessories: [...state.accessories, next] };
    }
    case "removeAccessoryInstance":
      return {
        ...state,
        accessories: state.accessories.filter((a) => a.id !== action.instanceId),
      };
    case "removeAccessoryType": {
      const idx = state.accessories.findIndex((a) => a.type === action.accessoryType);
      if (idx < 0) return state;
      return {
        ...state,
        accessories: [...state.accessories.slice(0, idx), ...state.accessories.slice(idx + 1)],
      };
    }
    case "reset":
      return DEFAULT_WORKSPACE_STATE;
    default:
      return state;
  }
}

export function countAccessoriesByType(state: WorkspaceState) {
  const counts: Record<string, number> = {};
  for (const a of state.accessories) counts[a.type] = (counts[a.type] ?? 0) + 1;
  return counts as Record<AccessoryType, number>;
}

