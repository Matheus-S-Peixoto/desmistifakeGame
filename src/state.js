/** Shared physical transfers and approval versioning, independent of the DOM. */
export const inventory = state => Object.keys(state.locations).filter(id => state.locations[id] === 'inventory');

export function changed(state, data) {
  const wasApproved = state.approval !== null;
  state.revision += 1;
  state.approval = null;
  if (wasApproved && (state.phase === 3 || state.round === 2)) state.message = data.messages.changed;
}

export function move(state, id, destination, data) {
  state.locations[id] = destination;
  state.selected = null;
  changed(state, data);
}
