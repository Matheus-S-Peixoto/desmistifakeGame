import { move, changed } from './state.js';

export const activeTask = (state, data) => data.tasks[state.round - 1];
export const inTray = location => location === 'today' || location === 'next';

export function canCollect(state, id) {
  return (state.room === 'materiais' && state.locations[id] === 'source') ||
    (state.room === 'atendimento' && inTray(state.locations[id]));
}

export function inspection(state, id, data) {
  const task = activeTask(state, data);
  const object = data.objects[id];
  if (!object || state.room !== 'atendimento') return null;
  return { ...object, description: id === 'board' ? data.muralText : task[id === 'card' ? 'request' : id], age: task.age };
}

export function hintKey(state, data) {
  const task = activeTask(state, data);
  if (state.approval === state.revision) return 'deliver';
  if (task.items.some(id => state.locations[id] === 'source')) return 'source';
  if (task.items.some(id => state.locations[id] === 'inventory')) return 'place';
  return state.result && !state.result.ok ? 'correct' : 'check';
}

/** The task's rule accepts both orders when visits must be separated. */
export function checkTask(state, data) {
  const task = activeTask(state, data);
  const placed = Object.keys(data.items).filter(id => inTray(state.locations[id]));
  const placements = Object.fromEntries([...new Set([...task.items, ...placed])].map(id => [id, state.locations[id]]));
  const missing = task.items.filter(id => !inTray(state.locations[id]));
  const result = { ok: false, revision: state.revision, placements, message: '', explanation: null };
  const wrong = placed.find(id => !task.items.includes(id));
  if (wrong) return { ...result, message: data.messages.wrongChoice.replace('{name}', data.items[wrong].name).replace('{requested}', task.items.map(id => data.items[id].name).join(' e ')), wrongItems: placed.filter(id => !task.items.includes(id)) };
  if (missing.length === task.items.length) return { ...result, message: data.messages.empty };
  if (missing.length) {
    const id = missing[0];
    return { ...result, message: data.messages.missing.replace('{name}', data.items[id].name) + ' ' +
      (state.locations[id] === 'inventory' ? data.messages.inInventory : data.messages.inMaterials) };
  }
  const conflict = task.separatePairs.find(([first, second]) => state.locations[first] === state.locations[second]);
  if (conflict) return { ...result, message: data.messages.separatePair, explanation: task.board, wrongItems: conflict };
  const deferred = task.todayItems.filter(id => state.locations[id] !== 'today');
  if (deferred.length) return { ...result, message: data.messages.unnecessaryReturn.replace('{names}', deferred.map(id => data.items[id].name).join(' e ')), explanation: task.board, wrongItems: deferred };
  return { ...result, ok: true, message: task.success };
}

// Phase-specific destinations; consultation, inventory and collection are shared.
export function actPhase3(state, action, data) {
  const task = activeTask(state, data);
  if (action.type === 'room') {
    if (!data.rooms[action.room] || action.room === state.room) return state;
    state.room = action.room;
    state.selected = null;
    state.message = data.messages.roomChanged.replace('{room}', data.rooms[state.room]);
  } else if (action.type === 'select') {
    if (state.room !== 'atendimento' || !data.items[action.id] || !inTray(state.locations[action.id])) return state;
    state.selected = action.id;
    state.message = data.messages.selectedTray;
  } else if (action.type === 'target') {
    const id = state.selected;
    const origin = state.locations[id];
    if (!id) { state.message = state.room === 'materiais' ? data.messages.returnToSource : data.messages.chooseVial; return state; }
    if (!data.items[id]) return state;
    if (action.target === `source:${data.items[id].source}` && state.room === 'materiais' && origin === 'inventory') {
      move(state, id, data.itemHome, data);
      state.message = data.messages.returned;
    } else if (state.room === 'atendimento' && task.destinations.includes(action.target) && (origin === 'inventory' || inTray(origin))) {
      if (origin === action.target) {
        state.selected = null;
        state.message = data.messages.sameTray;
      } else if (Object.values(state.locations).filter(location => location === action.target).length < data.trayCapacity) {
        const wasApproved = state.approval !== null;
        move(state, id, action.target, data);
        state.message = wasApproved ? data.messages.changed : data.messages.placed;
      } else state.message = data.messages.trayFull;
    } else state.message = data.messages.invalid;
  } else if (action.type === 'check' && state.room === 'atendimento') {
    state.selected = null;
    state.result = checkTask(state, data);
    state.approval = state.result.ok ? state.revision : null;
    state.message = state.result.message;
    state.attention = state.result.explanation ? 'trays' : null;
    state.modal = { kind: 'check', item: null };
  } else if (action.type === 'deliver' && state.room === 'atendimento') {
    if (state.approval !== state.revision || !checkTask(state, data).ok) {
      state.message = data.messages.needApproval;
      return state;
    }
    state.summary = task.items.map(id => ({ item: id, destination: state.locations[id] }));
    state.modal = null;
    state.deliveries.push({ task: task.id, plan: structuredClone(state.summary) });
    task.items.forEach(id => { state.locations[id] = 'delivered'; });
    changed(state, data);
    state.selected = null;
    state.result = null;
    state.message = null;
    state.stage = 'complete';
    state.dialogue = { kind: 'complete', page: 0 };
  }
  return state;
}
