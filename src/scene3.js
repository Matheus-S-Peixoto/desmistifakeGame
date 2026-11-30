import { activeTask } from './phase3.js';

/** Only the room composition varies; HUD, inspection and inventory stay shared. */
export function visitScene(state, data, view) {
  const { image, button, visual, position, escape } = view;
  const task = activeTask(state, data);
  const u = data.ui;
  const otherRoom = state.room === 'atendimento' ? 'materiais' : 'atendimento';
  const doorLabel = state.room === 'atendimento' ? u.doorMaterials : u.doorAttendance;
  const door = button(`<span>${escape(doorLabel)}</span>`, 'room', `data-room="${otherRoom}" class="room-door" style="${position('door')}" aria-label="${escape(doorLabel)}"`);
  if (state.room === 'materiais') {
    return image('materials', 'background') + door + Object.keys(data.items).map(id => {
      const item = data.items[id];
      const present = state.locations[id] === 'source';
      return `<div class="source-place" style="${position(item.source)}">
        ${button(present ? visual(id) : `<span class="source-empty">${escape(u.emptySource)}</span>`, state.selected ? 'target' : present ? 'inspect' : 'target', `data-id="${id}" data-target="source:${item.source}" class="source-target" aria-label="${escape(item.name)}"`)}
        <span class="source-label">${escape(item.name)}</span>
      </div>`;
    }).join('');
  }
  const documents = ['card', 'notebook', 'board'].map(id => {
    const text = id === 'board' ? `<strong>${u.boardHeading}</strong><span>${escape(task.boardShort)}</span>` : `<strong>${id === 'card' ? u.requestLabel : u.notebookLabel}</strong>`;
    return button(`${image(data.objects[id].art)}<span class="document-label">${text}</span>`, state.selected ? 'target' : id === 'notebook' ? 'open' : 'inspect', `data-kind="book" data-id="${id}" data-target="${id}" class="visit-document document-${id}" style="${position(id)}" aria-label="${escape(data.objects[id].name)}"`);
  }).join('');
  const trays = task.destinations.map(destination => {
    const ids = Object.keys(data.items).filter(id => state.locations[id] === destination);
    const currentResult = state.result?.revision === state.revision ? state.result : null;
    const title = `${escape(data.destinations[destination])}${destination === 'next' ? `<small>${u.returnInterval}</small>` : ''}`;
    return `<div class="visit-tray" style="${position(destination)}" data-destination="${destination}">
      ${button(image('tray'), 'target', `data-target="${destination}" class="tray-target" aria-label="${escape(data.destinations[destination])}"`)}
      ${button(title, 'target', `data-target="${destination}" class="tray-title" aria-label="${escape(data.destinations[destination])}"`)}
      ${ids.map((id, i) => button(visual(id), state.selected && state.selected !== id ? 'target' : 'select', `data-id="${id}" data-target="${destination}" style="--slot:${i};--slots:${Math.max(3, ids.length)}" class="tray-vial${state.selected === id ? ' selected' : ''}${currentResult?.wrongItems?.includes(id) ? ' needs-correction' : ''}" aria-label="${escape(data.items[id].name)}"`)).join('')}
    </div>`;
  }).join('');
  return image('background', 'background') + door + documents + trays;
}
