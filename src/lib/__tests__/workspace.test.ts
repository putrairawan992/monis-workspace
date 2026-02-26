import {
  getDesk,
  getChair,
  getAccessory,
  DESKS,
  CHAIRS,
  ACCESSORIES,
} from '../workspace-catalog';
import {
  workspaceReducer,
  countAccessoriesByType,
  DEFAULT_WORKSPACE_STATE,
  type WorkspaceState,
} from '../workspace-state';

describe('Workspace Catalog', () => {
  test('getDesk returns correct desk', () => {
    const desk = getDesk('desk-oak');
    expect(desk).toBeDefined();
    expect(desk?.id).toBe('desk-oak');
  });

  test('getChair returns correct chair', () => {
    const chair = getChair('chair-ergonomic');
    expect(chair).toBeDefined();
    expect(chair?.id).toBe('chair-ergonomic');
  });

  test('getAccessory returns correct accessory', () => {
    const accessory = getAccessory('monitor');
    expect(accessory).toBeDefined();
    expect(accessory?.type).toBe('monitor');
  });
});

describe('Workspace State', () => {
  const initialState: WorkspaceState = {
    deskId: 'desk-oak',
    chairId: 'chair-ergonomic',
    accessories: [],
  };

  test('selectDesk updates deskId', () => {
    const newState = workspaceReducer(initialState, {
      type: 'selectDesk',
      deskId: 'desk-white',
    });
    expect(newState.deskId).toBe('desk-white');
  });

  test('selectChair updates chairId', () => {
    const newState = workspaceReducer(initialState, {
      type: 'selectChair',
      chairId: 'chair-minimal',
    });
    expect(newState.chairId).toBe('chair-minimal');
  });

  test('addAccessory adds an accessory', () => {
    const newState = workspaceReducer(initialState, {
      type: 'addAccessory',
      accessoryType: 'monitor',
    });
    expect(newState.accessories).toHaveLength(1);
    expect(newState.accessories[0].type).toBe('monitor');
  });

  test('removeAccessoryInstance removes specific accessory', () => {
    const stateWithAccessory: WorkspaceState = {
      ...initialState,
      accessories: [{ id: 'test-id', type: 'monitor' }],
    };
    const newState = workspaceReducer(stateWithAccessory, {
      type: 'removeAccessoryInstance',
      instanceId: 'test-id',
    });
    expect(newState.accessories).toHaveLength(0);
  });

  test('removeAccessoryType removes one instance of type', () => {
    const stateWithAccessories: WorkspaceState = {
      ...initialState,
      accessories: [
        { id: '1', type: 'monitor' },
        { id: '2', type: 'monitor' },
      ],
    };
    const newState = workspaceReducer(stateWithAccessories, {
      type: 'removeAccessoryType',
      accessoryType: 'monitor',
    });
    expect(newState.accessories).toHaveLength(1);
  });

  test('reset returns default state', () => {
    const newState = workspaceReducer(initialState, { type: 'reset' });
    expect(newState).toEqual(DEFAULT_WORKSPACE_STATE);
  });

  test('countAccessoriesByType counts correctly', () => {
    const state: WorkspaceState = {
      ...initialState,
      accessories: [
        { id: '1', type: 'monitor' },
        { id: '2', type: 'monitor' },
        { id: '3', type: 'lamp' },
      ],
    };
    const counts = countAccessoriesByType(state);
    expect(counts['monitor']).toBe(2);
    expect(counts['lamp']).toBe(1);
  });
});
