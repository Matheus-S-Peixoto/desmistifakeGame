import { inventory, move } from './state.js';
import { canCollect, inspection, hintKey as visitHint, actPhase3 } from './phase3.js';
export { inventory } from './state.js';

// Locations track physical placement; inventorySlots preserves each backpack position.
export function initialState(phase = 1, data) {
  const state = {
    phase, room: phase === 3 ? 'atendimento' : 'bancada', summary: null, deliveries: [], bookPage: 0,
    screen: 'map', round: 1, stage: 'guided', drawerOpen: false,
    locations: { vial: 'drawer', circle: 'drawer', star: 'unavailable' },
    inventorySlots: Array(data?.capacity ?? 4).fill(null),
    selected: null, modal: null, dialogue: null, message: null, attention: null,
    revision: 0, approval: null, result: null, pendingTest: null,
    testSequence: 0, run: 0,
  };
  if (phase === 3) {
    state.stage = 'free';
    state.locations = Object.fromEntries(Object.keys(data.items).map(id => [id, 'source']));
  }
  return state;
}

export const mountedPiece = state => Object.keys(state.locations).find(id => state.locations[id] === 'vial') ?? null;
export const requestedPiece = state => state.round === 1 ? 'circle' : 'star';
export const isApproved = state => state.approval === state.revision && (state.phase === 3 ||
  (state.locations.vial === 'stand' && mountedPiece(state) === requestedPiece(state)));

export function hintKey(state, data) {
  if (state.phase === 3) return visitHint(state, data);
  if (isApproved(state) && state.round === 2) return 'deliver';
  if (state.stage === 'transition') return 'remove';
  if (!state.drawerOpen && (state.locations.vial === 'drawer' || state.locations.circle === 'drawer')) return 'drawer';
  if (state.round === 1 && (state.locations.vial === 'drawer' || state.locations.circle === 'drawer')) return 'collect';
  if (state.locations.vial !== 'stand') return 'place';
  if (mountedPiece(state)) return mountedPiece(state) !== requestedPiece(state) && state.result ? 'correct' : 'test';
  if (state.round === 2 && state.locations.star === 'drawer') return 'star';
  return 'assemble';
}

export function guidedTarget(state) {
  if (state.phase === 3) return null;
  if (state.round !== 1 || state.dialogue || state.pendingTest) return null;
  if (state.modal?.kind === 'inspect') return state.locations[state.modal.item] === 'drawer' ? 'collect' : 'close';
  if (state.modal && state.modal.kind !== 'inventory') return 'close';
  if (state.modal?.kind === 'inventory') return !inventory(state).length ? 'close' : state.modal.item ? 'use' : (state.locations.vial === 'inventory' ? 'vial' : 'circle');
  if (state.stage === 'transition') return 'remove';
  if (state.selected) {
    if (state.selected === 'vial') return state.locations.vial === 'stand' ? 'reader' : 'stand';
    if (state.locations.vial === 'stand') return 'vial';
    return state.locations.vial === 'inventory' ? 'inventory' : state.drawerOpen ? 'vial' : 'drawer';
  }
  if (!state.drawerOpen && (state.locations.vial === 'drawer' || state.locations.circle === 'drawer')) return 'drawer';
  if (state.locations.vial === 'drawer') return 'vial';
  if (state.locations.circle === 'drawer') return 'circle';
  if (state.locations.vial === 'inventory' || !mountedPiece(state)) return inventory(state).length ? 'inventory' : 'drawer';
  return 'vial';
}

/** Pure action reducer: refused transfers never consume or relocate objects. */
export function reduce(previous, action, data) {
  if (action.type === 'start') {
    const state = initialState(action.phase ?? 1, data);
    state.run = previous.run + 1;
    state.screen = 'game';
    state.dialogue = { kind: 'intro', page: 0 };
    return state;
  }
  if (action.type === 'map') return { ...initialState(), run: previous.run + 1 };
  const state = structuredClone(previous);
  if (state.screen !== 'game') return state;
  if (state.pendingTest) {
    if (action.type !== 'finishTest' || action.id !== state.pendingTest.id || action.run !== state.run) return state;
    const piece = mountedPiece(state);
    state.locations.vial = 'stand';
    state.result = { requested: requestedPiece(state), actual: piece, revision: state.revision,
      message: !piece ? data.messages.empty : piece === requestedPiece(state) ? data.messages.match : data.messages.mismatch };
    state.pendingTest = null;
    state.message = state.result.message;
    if (piece === requestedPiece(state)) {
      state.approval = state.revision;
      if (state.round === 1 && state.stage === 'guided') {
        state.stage = 'transition';
        state.dialogue = { kind: 'transition', page: 0 };
      }
    }
    return state;
  }
  if (state.dialogue) {
    if (action.type === 'advance') {
      const { kind, page } = state.dialogue;
      if (page + 1 < data.dialogues[kind].length) state.dialogue.page += 1;
      else {
        state.dialogue = null;
        if (kind === 'complete') state.screen = 'end';
      }
    }
    return state;
  }
  if (state.stage === 'complete') return state;
  state.attention = null;
  if (action.type === 'open') {
    state.selected = null;
    state.modal = { kind: action.kind, item: null, ...(action.kind === 'book' ? {page: state.bookPage} : {}) };
    return state;
  }
  if (action.type === 'bookPage' && state.modal?.kind === 'book' && data.book?.pages[action.page]) {
    state.bookPage = action.page;
    state.modal.page = action.page;
    return state;
  }
  if (action.type === 'close') {
    state.modal = null;
    state.selected = null;
    return state;
  }
  if (action.type === 'inspect') {
    if (state.phase === 3) {
      if (data.items[action.id] ? !canCollect(state, action.id) : !inspection(state, action.id, data)) return state;
    } else if (data.items[action.id] && !(state.locations[action.id] === 'drawer' && state.drawerOpen)) return state;
    state.selected = null;
    state.modal = { kind: 'inspect', item: action.id };
    return state;
  }
  if (action.type === 'inventoryItem') {
    if (state.modal?.kind === 'inventory' && state.locations[action.id] === 'inventory') state.modal.item = action.id;
    return state;
  }
  if (action.type === 'returnItem') {
    const id = state.modal?.kind === 'inventory' && state.modal.item;
    if (!data.items[id] || state.locations[id] !== 'inventory') return state;
    move(state, id, data.itemHome, data);
    state.modal.item = null;
    if (state.phase === 1) state.drawerOpen = true;
    state.message = data.messages.returned;
    return state;
  }
  if (action.type === 'use') {
    if (state.modal?.kind !== 'inventory' || state.locations[state.modal.item] !== 'inventory') return state;
    const destination = state.modal.target;
    state.selected = state.modal.item;
    state.modal = null;
    state.message = data.messages.selectedItem;
    // Contextual use follows exactly the same validation as a scene click.
    if (!destination) return state;
    action = { type: 'target', target: destination };
  }
  if (action.type === 'collect') {
    const id = action.id;
    const fromDrawer = state.locations[id] === 'drawer' && state.drawerOpen;
    const fromStand = id === 'vial' && state.round === 2 && state.locations.vial === 'stand';
    if (state.phase === 3 ? !canCollect(state, id) : !fromDrawer && !fromStand) return state;
    if (fromStand && mountedPiece(state)) { state.message = data.messages.recoverFirst; return state; }
    if (inventory(state).length >= data.capacity) { state.message = data.messages.full; return state; }
    const wasApproved = state.approval !== null;
    move(state, id, 'inventory', data);
    state.modal = null;
    state.message = state.phase === 3 && wasApproved ? data.messages.changed : data.messages.collected;
    return state;
  }
  // Only the check window can deliver; all other scene actions stay blocked.
  if (state.modal && !(state.phase === 3 && state.modal.kind === 'check' && action.type === 'deliver')) return state;
  if (action.type === 'cancel') {
    state.selected = null;
    state.message = data.messages.cancelled;
    return state;
  }
  if (action.type === 'target' && !state.selected && (
    (state.phase === 1 && action.target === 'stand') ||
    (state.phase === 3 && state.room === 'atendimento' && data.destinations[action.target])
  )) {
    state.modal = { kind: 'inventory', item: null, target: action.target };
    return state;
  }
  if (state.phase === 3) {
    return actPhase3(state, action, data);
  }
  switch (action.type) {
    case 'drawer':
      if (state.selected) {
        const id = state.selected;
        if (state.locations[id] === 'inventory') {
          move(state, id, data.itemHome, data);
          state.drawerOpen = true;
          state.message = data.messages.returned;
        } else state.message = data.messages.invalid;
      } else state.drawerOpen = !state.drawerOpen;
      break;
    case 'target': {
      const id = state.selected;
      if (action.target === 'reader') {
        if (id === 'vial' && state.locations.vial === 'stand') {
          state.selected = null;
          state.locations.vial = 'reader';
          state.testSequence += 1;
          state.pendingTest = { id: state.testSequence };
          state.message = data.ui.testing;
        } else state.message = id ? data.messages.invalid : data.messages.selectVial;
      } else if (action.target === 'stand' || action.target === 'vial') {
        if (!id) {
          if (state.locations.vial === 'stand') {
            state.selected = 'vial';
            state.message = data.messages.selectedVial;
          } else {
            state.modal = { kind: 'inspect', item: 'stand' };
          }
        } else if (state.locations[id] === 'inventory') {
          if (id === 'vial' && state.locations.vial !== 'stand') {
            move(state, id, 'stand', data);
            state.message = data.messages.placed;
          } else if (id !== 'vial') {
            if (state.locations.vial !== 'stand') state.message = data.messages.needVial;
            else if (mountedPiece(state)) { state.message = data.messages.occupied; state.attention = 'remove'; }
            else { move(state, id, 'vial', data); state.message = data.messages.assembled; }
          } else state.message = data.messages.invalid;
        } else state.message = data.messages.invalid;
      } else state.message = data.messages.invalid;
      break;
    }
    case 'remove': {
      const piece = mountedPiece(state);
      if (!piece || state.locations.vial !== 'stand') break;
      if (inventory(state).length >= data.capacity) { state.message = data.messages.full; break; }
      move(state, piece, 'inventory', data);
      state.message = state.approval === null && state.result && state.round === 2 ? data.messages.changed : data.messages.removed;
      if (state.stage === 'transition') {
        state.round = 2;
        state.stage = 'free';
        state.locations.star = 'drawer';
        state.result = null;
        state.message = data.messages.nextRound;
      }
      break;
    }
    case 'deliver':
      if (state.round !== 2 || !isApproved(state)) { state.message = data.messages.needApproval; break; }
      state.locations.vial = 'delivered';
      state.locations[mountedPiece(state)] = 'delivered';
      state.selected = null;
      state.approval = null;
      state.stage = 'complete';
      state.dialogue = { kind: 'complete', page: 0 };
      break;
  }
  return state;
}
