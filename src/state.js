/** Shared physical transfers and approval versioning, independent of the DOM. */
export const inventory = state => state.inventorySlots.filter(id => id !== null);

export function changed(state, data) {
  const wasApproved = state.approval !== null;
  state.revision += 1;
  state.approval = null;
  if (wasApproved && (state.phase === 3 || state.round === 2)) state.message = data.messages.changed;
}

export function move(state, id, destination, data) {
  if (!Object.hasOwn(state.locations, id) || state.locations[id] === destination) return false;
  const freeSlot = destination === 'inventory' ? state.inventorySlots.indexOf(null) : -1;
  if (destination === 'inventory' && (freeSlot === -1 || inventory(state).length >= data.capacity)) return false;
  // Update slot and physical location together; an empty slot never shifts its neighbors.
  const oldSlot = state.inventorySlots.indexOf(id);
  if (oldSlot !== -1) state.inventorySlots[oldSlot] = null;
  if (freeSlot !== -1) state.inventorySlots[freeSlot] = id;
  state.locations[id] = destination;
  state.selected = null;
  changed(state, data);
  return true;
}
