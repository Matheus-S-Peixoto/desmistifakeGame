import { inventory, mountedPiece, requestedPiece, isApproved, guidedTarget, hintKey } from './game.js';
import { activeTask, inTray, inspection } from './phase3.js';
import { visitScene } from './scene3.js';

const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const icons = {
  bag: '<path d="M7 8V6a5 5 0 0 1 10 0v2M5 8h14l1 13H4L5 8Z"/><path d="M8 13h8v5H8z"/>',
  map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/>',
  hint: '<path d="M9 18h6m-5 3h4M8 13a7 7 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;

export function createView(root, catalogue, dispatch) {
  let data = catalogue[1];
  let u = data.ui;
  let current;
  let previousOverlay = null;
  let returnFocus = null;
  // A viewBox removes production margins without altering the generated originals.
  const image = (art, className = '') => {
    const frame = data.artFrames[art];
    if (!frame) return `<img class="${className}" src="${escape(data.assets[art])}" alt="" draggable="false">`;
    const [width, height, ...box] = frame;
    return `<svg class="art ${className}" viewBox="${box.join(' ')}" preserveAspectRatio="xMidY${art.startsWith('drawer') || (current?.phase === 3 && art === 'vial') ? 'Max' : 'Mid'} meet" aria-hidden="true"><image href="${escape(data.assets[art])}" width="${width}" height="${height}"/></svg>`;
  };
  const mark = id => id ? `<span class="symbol" aria-label="${escape(data.items[id].name)}">${data.symbols[id]}</span>` : `<span class="empty-mark">${u.emptyMark}</span>`;
  const highlight = id => guidedTarget(current) === id ? ' guided' : '';
  const button = (label, action, options = '') => `<button type="button" data-action="${action}" ${options}>${label}</button>`;
  const visual = (id, className = '') => `<span class="item-visual ${className}">${image(data.items[id].art)}${id === 'vial' && mountedPiece(current) ? `<span class="insert">${image('piece')}${mark(mountedPiece(current))}</span>` : data.items[id].symbol ? mark(id) : data.items[id].abbreviation ? `<span class="vial-label" style="--vial-color:${escape(data.items[id].color)}">${escape(data.items[id].abbreviation)}<small>${u.trainingLabel}</small></span>` : ''}</span>`;
  const position = id => {
    const p = data.layout[id];
    return `left:${p.x}%;top:${p.y}%;width:${p.width}%;height:${p.height}%`;
  };

  function map() {
    return `<section class="map-screen">
      <div class="map-backdrop" style="background-image:url('${data.assets.background}')"></div>
      <header class="map-heading"><span class="eyebrow">${u.laboratory}</span><h1>${u.brand}</h1><span class="version">${catalogue[3].ui.prototype}</span></header>
      <div class="map-content"><p class="eyebrow">${u.mapAria}</p><h2>${u.mapTitle}</h2><p class="map-intro">${u.mapDescription}</p>
        <div class="phase-list"><button type="button" class="phase-card active-phase" data-action="start">
          <span class="phase-number">${u.phase1}</span><span class="phase-preview">${image('background')}</span>
          <span class="phase-copy"><span class="phase-status">${u.available}</span><strong>${data.title}</strong><span>${u.mapPhaseDescription}</span><span class="phase-enter">${u.enter}</span></span>
        </button><button type="button" class="phase-card active-phase phase-three-card" data-action="start" data-phase="3"><span class="phase-number">${u.phase3}</span><span class="phase-preview"><img src="${catalogue[3].assets.background}" alt="" draggable="false"></span><span class="phase-copy"><span class="phase-status">${catalogue[3].ui.phase3Note}</span><strong>${catalogue[3].title}</strong><span>${catalogue[3].ui.phase3Description}</span><span class="phase-enter">${catalogue[3].ui.phase3Enter}</span></span></button></div>
      </div><footer class="map-footer">${u.modelNote}</footer>
    </section>`;
  }

  function reader() {
    const result = current.result;
    const stale = result && result.revision !== current.revision;
    return `<div class="reader-object" style="${position('reader')}">${image('reader')}
      ${current.pendingTest ? `<span class="testing-vial">${visual('vial')}</span>` : ''}
      ${button(u.readerAria, 'target', `data-target="reader" aria-label="${u.readerAria}" class="reader-entry${highlight('reader')}"`)}
    </div><section class="reader-panel ${result ? 'has-result' : ''}" aria-label="${u.readerLabel}">
      <div class="reader-heading"><span>${u.readerLabel}</span><span class="status-light ${isApproved(current) ? 'approved' : ''}"></span></div>
      ${current.pendingTest ? `<p class="testing">${u.testing}</p>` : result ? `
        <div class="comparison"><div><span>${u.request}</span>${mark(result.requested)}</div><div><span>${u.yourVial}</span>${mark(result.actual)}</div></div>
        <p class="reader-message">${escape(result.message)}</p><small class="result-age">${stale ? u.lastResult : u.result}</small>` : `<p class="reader-idle">${u.readerReady}</p>`}
    </section>`;
  }

  function scene() {
    const visits = current.phase === 3;
    const feedback = visits && current.result && current.message === current.result.message ?
      (current.result.ok ? u.result : current.result.explanation ? u.checkError : current.message) : current.message;
    const selectionMessage = visits && current.selected && [data.messages.selectedItem, data.messages.selectedTray].includes(current.message);
    const canRecover = visits ? inTray(current.locations[current.selected]) : current.round === 2 && current.selected === 'vial' && current.locations.vial === 'stand' && !mountedPiece(current);
    const actions = visits ? `${current.room === 'atendimento' ? button(u.check, 'check', 'class="secondary"') : ''}${canRecover ? button(u.recover, 'collect', `data-id="${current.selected}" class="secondary"`) : ''}${isApproved(current) && current.room === 'atendimento' ? button(icon('check') + u.deliver, 'deliver', 'class="primary deliver"') : ''}` : `${mountedPiece(current) && current.locations.vial === 'stand' ? button(u.remove, 'remove', `class="secondary${highlight('remove')}${current.attention === 'remove' ? ' attention' : ''}"`) : ''}${canRecover ? button(u.recover, 'collect', 'data-id="vial" class="secondary"') : ''}${isApproved(current) && current.round === 2 ? button(icon('check') + u.deliver, 'deliver', 'class="primary deliver"') : ''}`;
    return `<section class="game-screen">
      <div class="scene-area"><div class="scene" aria-label="${u.standAria}" data-action="cancel">
        ${visits ? visitScene(current, data, { image, button, visual, position, escape }) : `${image('background', 'background')}
        <div class="drawer-object ${current.drawerOpen ? 'is-open' : ''}" style="${position('drawer')}">
          ${button(image(current.drawerOpen ? 'drawerOpen' : 'drawerClosed'), 'drawer', `class="drawer-toggle${highlight('drawer')}" aria-label="${current.drawerOpen ? u.drawerOpen : u.drawerClosed}" aria-expanded="${current.drawerOpen}"`)}
          ${current.drawerOpen ? `<div class="drawer-items">${['vial', 'circle', 'star'].map(id => current.locations[id] === 'drawer' ? button(visual(id), 'inspect', `data-id="${id}" class="drawer-item drawer-${id}${highlight(id)}" aria-label="${escape(data.items[id].name)}"`) : '').join('')}</div>` : ''}
        </div>
        ${button(`${image('card')}<span class="card-text"><span>${u.cardPrompt}</span>${mark(requestedPiece(current))}</span>`, 'card', `class="request-card" style="${position('card')}" aria-label="${u.cardAria}"`)}
        <div class="stand-object" style="${position('stand')}">${button(image('stand'), 'target', `data-target="stand" class="stand-target${highlight('stand')}" aria-label="${u.standAria}"`)}
          ${current.locations.vial === 'stand' ? button(visual('vial'), 'target', `data-target="vial" class="standing-vial${current.selected === 'vial' ? ' selected' : ''}${highlight('vial')}" aria-label="${u.vialAria}"`) : ''}
        </div>
        ${reader()}`}
      </div></div>
      <div class="game-hud">
        <div class="hud-task" ${visits ? 'data-scene-controls' : ''}><h1>${visits ? u.sceneTitle : data.title}</h1><div class="task-progress"><span>${visits ? data.rooms[current.room] : current.round === 1 ? u.guided : u.independent}</span><strong>${u.round} ${current.round === 1 ? u.roundOne : u.roundTwo}</strong></div>${visits && current.result ? button(current.result.revision === current.revision ? u.viewResult : u.lastResult, 'open', 'data-kind="check" class="last-check"') : ''}</div>
        <div class="hud-tools" role="group" aria-label="${u.laboratory}" data-scene-controls>
          ${button(icon('map') + `<span>${u.map}</span>`, 'open', 'data-kind="map"')}
          ${button(icon('hint') + `<span>${u.hint}</span>`, 'open', 'data-kind="hint"')}
          ${button(icon('bag') + `<span>${u.backpack}</span><span class="bag-count">${inventory(current).length}/${data.capacity}</span>`, 'open', `data-kind="inventory" class="bag-button${highlight('inventory')}"`)}
        </div>
        <div class="bench-actions" data-scene-controls>${actions}</div>
        <div class="hud-feedback" data-scene-controls><p class="scene-message${selectionMessage ? ' selection-message' : ''}" role="status" aria-live="polite">${escape(feedback || (current.round === 1 || visits ? data.hints[hintKey(current, data)] : u.modelNote))}</p>${current.selected ? `<div class="selection">${visual(current.selected)}<span><small>${u.selected}</small><strong>${escape(data.items[current.selected].name)}</strong></span>${button(u.cancel, 'cancel')}</div>` : ''}</div>
      </div>
      <p class="portrait-note">${u.portraitNote}</p>
    </section>`;
  }

  function dialogue() {
    const { kind, page } = current.dialogue;
    const last = page === data.dialogues[kind].length - 1;
    return `<div class="dialogue-shade"><section class="dialogue" role="dialog" aria-modal="true" aria-labelledby="mentor-name" tabindex="-1">
      ${image('mentor', 'mentor-portrait')}<div class="speech"><span class="eyebrow">${u.laboratory}</span><h2 id="mentor-name">${u.mentor}</h2><p>${escape(data.dialogues[kind][page])}</p><div class="dialogue-actions"><span class="dialogue-pages" aria-label="${page + 1} / ${data.dialogues[kind].length}">${data.dialogues[kind].map((_, i) => `<i class="${i === page ? 'current' : ''}"></i>`).join('')}</span>${kind === 'intro' && current.phase === 1 ? button(u.skip, 'map', 'class="text-button"') : ''}${button(kind === 'intro' && last ? u.startTraining : u.continue, 'advance', 'class="primary"')}</div></div>
    </section></div>`;
  }

  function inventoryContent() {
    const ids = inventory(current);
    const id = current.modal.item;
    return `<p class="modal-intro">${u.inventoryDescription}</p><div class="inventory-layout"><div class="inventory-left"><div class="inventory-grid">${Array.from({ length: data.capacity }, (_, i) => ids[i] ? button(visual(ids[i]) + `<span>${escape(data.items[ids[i]].name)}</span>`, 'inventoryItem', `data-id="${ids[i]}" class="inventory-slot${id === ids[i] ? ' chosen' : ''}${highlight(ids[i])}" aria-pressed="${id === ids[i]}"`) : `<div class="inventory-slot empty"><span>${u.emptySlot}</span></div>`).join('')}</div><p class="capacity">${ids.length} ${u.capacity}</p></div><div class="inventory-details">${id ? `${visual(id, 'large')}<h3>${escape(data.items[id].name)}</h3><p>${escape(data.items[id].description)}</p>${button(u.use, 'use', `class="primary${highlight('use')}"`)}` : `<div class="choose-icon">${icon('bag')}</div><h3>${u.chooseItem}</h3><p>${ids.length ? u.chooseItemDescription : u.inventoryEmpty}</p>`}</div></div>`;
  }

  function modal() {
    const { kind, item } = current.modal;
    let title, content;
    if (kind === 'inventory') { title = u.backpack; content = inventoryContent(); }
    else if (kind === 'hint') { title = u.hintTitle; content = `<div class="hint-icon">${icon('hint')}</div><p class="hint-text">${escape(data.hints[hintKey(current, data)])}</p>`; }
    else if (kind === 'check') {
      const result = current.result;
      title = result.revision === current.revision ? u.checkTitle : u.lastResult;
      content = `<p class="case-age">${escape(activeTask(current, data).age)}</p><ul class="check-placements">${Object.entries(result.placements).map(([id, place]) => `<li><strong>${escape(data.items[id].name)}</strong><span>${escape(data.destinations[place] || (place === 'inventory' ? u.backpack : data.rooms.materiais))}</span></li>`).join('')}</ul><p>${escape(result.message)}</p>${result.explanation ? `<div class="case-explanation"><p>${escape(result.explanation)}</p><p>${escape(activeTask(current, data).context)}</p></div>` : ''}`;
    }
    else if (kind === 'map') { title = u.returnMapTitle; content = `<p>${u.returnMapDescription}</p><div class="modal-actions">${button(u.keepPlaying, 'close', 'class="secondary"')}${button(u.returnMap, 'map', 'class="primary"')}</div>`; }
    else {
      const object = data.items[item] || (current.phase === 3 ? inspection(current, item, data) : data.objects[item]);
      title = object.name;
      const art = data.items[item] ? visual(item, 'large') : item === 'card' && current.phase === 1 ? `${image('card', 'inspected-card')}${mark(requestedPiece(current))}` : image(object.art || item, 'inspected-object');
      content = `<div class="inspection-art">${art}</div>${object.age ? `<p class="case-age">${escape(object.age)}</p>` : ''}<p>${escape(object.description)}</p>${object.context ? `<p class="case-context">${escape(object.context)}</p>` : ''}${data.items[item] ? button(u.recover, 'collect', `data-id="${item}" class="primary${highlight('collect')}"`) : ''}`;
    }
    return `<div class="modal-shade"><section class="modal ${kind === 'inventory' ? 'inventory-modal' : ''}" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1"><header class="modal-header"><h2 id="modal-title">${escape(title)}</h2>${button(u.close, 'close', 'class="close-button"')}</header>${content}</section></div>`;
  }

  function end() {
    return `<section class="end-screen"><div class="end-art">${image('mentor')}</div><div class="end-copy"><span class="eyebrow">${u.brand} · ${data.title}</span><div class="completion-seal">${icon('check')}</div><h1>${u.endTitle}</h1><p>${u.endDescription}</p>${current.summary ? `<section class="plan-summary"><h2>${u.summaryTitle}</h2>${current.summary.map(({item, destination}) => `<p><strong>${escape(data.destinations[destination])}</strong> — ${escape(data.items[item].name)}${destination === 'next' ? ` · ${u.returnInterval}` : ''}</p>`).join('')}</section>` : ''}<div class="end-actions">${current.phase === 1 ? button(catalogue[3].ui.phase1Next, 'start', 'data-phase="3" class="primary"') : ''}${button(u.returnMap, 'map', 'class="primary"')}${button(u.replay, 'start', `data-phase="${current.phase}" class="secondary"`)}</div></div></section>`;
  }

  function render(state) {
    current = state;
    data = catalogue[state.phase];
    u = data.ui;
    root.dataset.phase = state.phase;
    const focusKey = document.activeElement?.dataset.action;
    const focusId = document.activeElement?.dataset.id;
    const overlay = state.dialogue ? `dialogue-${state.dialogue.kind}` : state.modal?.kind || null;
    if (overlay && !previousOverlay) returnFocus = { action: focusKey, id: focusId };
    root.innerHTML = state.screen === 'map' ? map() : state.screen === 'end' ? end() : scene() + (state.dialogue ? dialogue() : state.modal ? modal() : '');
    root.querySelector('.scene')?.toggleAttribute('inert', Boolean(overlay || state.pendingTest));
    root.querySelectorAll('[data-scene-controls]').forEach(element => element.toggleAttribute('inert', Boolean(overlay || state.pendingTest)));
    if (overlay) {
      const container = root.querySelector('[role="dialog"]');
      const sameAction = [...container.querySelectorAll('[data-action]')].find(el => el.dataset.action === focusKey && el.dataset.id === focusId);
      (sameAction || container).focus({ preventScroll: true });
    } else {
      const key = previousOverlay ? returnFocus : { action: focusKey, id: focusId };
      const target = [...root.querySelectorAll('[data-action]')].find(el => el.dataset.action === key?.action && el.dataset.id === key?.id);
      target?.focus({ preventScroll: true });
    }
    previousOverlay = overlay;
  }

  root.addEventListener('click', event => {
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const { action, id, kind, target: destination, room, phase } = target.dataset;
    if (action === 'card') dispatch(current.selected ? { type: 'target', target: 'card' } : { type: 'inspect', id: 'card' });
    else dispatch({ type: action, id, kind, target: destination, room, ...(phase ? { phase: Number(phase) } : {}) });
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (current.modal) dispatch({ type: 'close' });
      else if (!current.dialogue && !current.pendingTest && current.selected) dispatch({ type: 'cancel' });
    }
    if (event.key !== 'Tab') return;
    const dialog = root.querySelector('[role="dialog"]');
    if (!dialog) return;
    const focusable = [...dialog.querySelectorAll('button:not([disabled]), [tabindex="0"]')];
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog)) { event.preventDefault(); first?.focus(); }
  });
  return { render };
}
