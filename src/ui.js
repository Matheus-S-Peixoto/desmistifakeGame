import { inventory, mountedPiece, requestedPiece, isApproved, guidedTarget, hintKey } from './game.js';
import { activeTask, inTray, inspection } from './phase3.js';
import { visitScene } from './scene3.js';
import { createInterface } from './interface.js';

const escape = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]));
const icons = {
  bag: '<path d="M7 8V6a5 5 0 0 1 10 0v2M5 8h14l1 13H4L5 8Z"/><path d="M8 13h8v5H8z"/>',
  map: '<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16"/>',
  hint: '<path d="M9 18h6m-5 3h4M8 13a7 7 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  book: '<path d="M12 5v16M3 4c4-1 6 0 9 1 3-1 5-2 9-1v15c-4-1-6 0-9 2-3-2-5-3-9-2V4Z"/>',
};
const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;

export function createView(root, catalogue, dispatch) {
  let data = catalogue[1];
  let u = data.ui;
  let current;
  let previousOverlay = null;
  let returnFocus = null;
  const shell = createInterface(root, icon);
  const guideBubble = document.createElement('div');
  guideBubble.className = 'guide-bubble';
  guideBubble.hidden = true;
  guideBubble.setAttribute('role', 'status');
  root.append(guideBubble);
  let guideElement = null;

  function positionGuide() {
    if (!guideElement?.isConnected || guideBubble.hidden) return;
    const rect = guideElement.getBoundingClientRect();
    const width = guideBubble.offsetWidth, height = guideBubble.offsetHeight;
    const center = rect.left + rect.width / 2;
    const left = Math.max(8, Math.min(center - width / 2, window.innerWidth - width - 8));
    const above = rect.top >= height + 24;
    const top = above ? rect.top - height - 14 : rect.bottom + 14;
    guideBubble.style.left = `${left}px`;
    guideBubble.style.top = `${Math.max(8, Math.min(top, window.innerHeight - height - 8))}px`;
    guideBubble.style.setProperty('--arrow-x', `${Math.max(14, Math.min(center - left, width - 14))}px`);
    guideBubble.classList.toggle('points-up', !above);
  }

  function updateGuide() {
    guideElement?.removeAttribute('aria-describedby');
    guideElement = null;
    const target = current.screen === 'game' && guidedTarget(current);
    guideBubble.hidden = !target;
    if (!target) return;
    const modal = current.modal;
    const selectors = {
      drawer: '.drawer-toggle', inventory: '.bag-button', stand: '.stand-target', reader: '.reader-entry',
      collect: '.modal [data-action="collect"]', use: '.modal [data-action="use"]',
      close: '.close-button', remove: '.bench-actions [data-action="remove"]',
      vial: modal?.kind === 'inventory' ? '.inventory-slot[data-id="vial"]' : current.locations.vial === 'stand' ? '.standing-vial' : '.drawer-vial',
      circle: modal?.kind === 'inventory' ? '.inventory-slot[data-id="circle"]' : '.drawer-circle',
    };
    guideElement = root.querySelector(selectors[target]);
    if (!guideElement || guideElement.closest('[hidden]')) { guideBubble.hidden = true; return; }
    let key = target;
    if (modal?.kind === 'inventory' && ['vial', 'circle'].includes(target)) key = target === 'vial' ? 'chooseVial' : 'chooseCircle';
    else if (target === 'vial' && current.locations.vial === 'stand') key = current.selected ? 'assemble' : 'selectVial';
    else if (target === 'use' && modal?.target) key = 'useAtTarget';
    guideBubble.textContent = data.guide[key];
    guideBubble.id = 'tutorial-guide';
    guideElement.setAttribute('aria-describedby', guideBubble.id);
    guideElement.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    positionGuide();
  }
  window.addEventListener('resize', positionGuide);
  root.addEventListener('scroll', positionGuide, true);
  root.addEventListener('transitionend', positionGuide);
  // A viewBox removes production margins without altering the generated originals.
  const image = (art, className = '', overlay = '') => {
    const frame = data.artFrames[art];
    if (!frame) return `<img class="${className}" src="${escape(data.assets[art])}" alt="" draggable="false">`;
    const [width, height, ...box] = frame;
    return `<svg class="art ${className}" viewBox="${box.join(' ')}" preserveAspectRatio="xMidY${art.startsWith('drawer') || (current?.phase === 3 && art === 'vial') ? 'Max' : 'Mid'} meet" aria-hidden="${art === 'reader' && overlay ? 'false' : 'true'}"><image href="${escape(data.assets[art])}" width="${width}" height="${height}"/>${overlay}</svg>`;
  };
  // Text stays editable in data and scales in the same coordinates as the vial.
  function labeledVial(item) {
    const label = data.vialLabel, lines = item.labelLines;
    const firstY = label.y - (lines.length - 1) * label.lineHeight / 2;
    return image(item.art, 'labeled-vial', `<g class="vial-inscription" text-anchor="middle" fill="#24364b"><rect x="${label.band[0]}" y="${label.band[1]}" width="${label.band[2]}" height="${label.band[3]}" fill="${escape(item.color)}"/><text x="${label.x}" font-size="${label.fontSize}" font-weight="700">${lines.map((line, index) => `<tspan x="${label.x}" y="${firstY + index * label.lineHeight}">${escape(line)}</tspan>`).join('')}</text><text x="${label.x}" y="${label.trainingY}" font-size="${label.trainingSize}">${escape(u.trainingLabel)}</text></g>`);
  }
  const mark = id => id ? `<span class="symbol" aria-label="${escape(data.items[id].name)}">${data.symbols[id]}</span>` : `<span class="empty-mark">${u.emptyMark}</span>`;
  const highlight = id => guidedTarget(current) === id ? ' guided' : '';
  const button = (label, action, options = '') => `<button type="button" data-action="${action}" ${options}>${label}</button>`;
  const visual = (id, className = '') => `<span class="item-visual ${className}">${data.items[id].labelLines ? labeledVial(data.items[id]) : image(data.items[id].art)}${id === 'vial' && mountedPiece(current) ? `<span class="insert">${image('piece')}${mark(mountedPiece(current))}</span>` : data.items[id].symbol ? mark(id) : ''}</span>`;
  const position = id => {
    const p = data.layout[id];
    return `left:${p.x}%;top:${p.y}%;width:${p.width}%;${p.aspectRatio ? `height:auto;aspect-ratio:${p.aspectRatio}` : `height:${p.height}%`}`;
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
    const status = current.pendingTest ? u.readerScanning : stale ? u.readerRetest : !result ? u.readerIdle : !result.actual ? u.readerEmpty : result.actual === result.requested ? u.readerMatch : u.readerMismatch;
    const screen = data.readerScreen;
    const display = `<foreignObject x="${screen.x}" y="${screen.y}" width="${screen.width}" height="${screen.height}"><div xmlns="http://www.w3.org/1999/xhtml" class="reader-display">${button(`<span class="reader-heading">${escape(u.readerLabel)}</span>${result && !current.pendingTest ? `<span class="comparison"><span><small>${escape(u.request)}</small>${mark(result.requested)}</span><span><small>${escape(u.yourVial)}</small>${mark(result.actual)}</span></span>` : ''}<strong class="reader-status">${escape(status)}</strong><small class="reader-details-label">${escape(u.readerDetails)}</small>`, 'inspect', `data-id="reader" class="reader-panel${isApproved(current) ? ' approved' : ''}" aria-label="${escape(`${u.readerDetails}: ${result?.message || u.readerReady}`)}"`)}</div></foreignObject>`;
    return `<div class="reader-object" style="${position('reader')}">${image('reader', '', display)}
      ${current.pendingTest ? `<span class="testing-vial">${visual('vial')}</span>` : ''}
      ${button(u.readerAria, 'target', `data-target="reader" aria-label="${u.readerAria}" class="reader-entry${highlight('reader')}"`)}
    </div>`;
  }

  function scene() {
    const visits = current.phase === 3;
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
    </section>`;
  }

  function interfaceModel() {
    const visits = current.phase === 3;
    const canRecover = visits ? inTray(current.locations[current.selected]) : current.round === 2 && current.selected === 'vial' && current.locations.vial === 'stand' && !mountedPiece(current);
    const actions = {};
    if (canRecover && !visits) actions.collect = { label: u.recover, id: current.selected };
    if (visits) {
      if (current.room === 'atendimento') {
        actions.check = { label: u.check };
        actions.deliver = { label: u.deliver, disabled: !isApproved(current), title: isApproved(current) ? u.deliver : data.messages.needApproval };
      }
    } else {
      if (mountedPiece(current) && current.locations.vial === 'stand') actions.remove = { label: u.remove, guided: guidedTarget(current) === 'remove', attention: current.attention === 'remove' };
      if (isApproved(current) && current.round === 2) actions.deliver = { label: u.deliver };
    }
    const feedback = visits && current.result && current.message === current.result.message ?
      (current.result.ok ? data.messages.planReady : current.result.explanation ? u.checkError : current.message) : current.message;
    return {
      labels: u, title: visits ? u.sceneTitle : data.title,
      context: visits ? data.rooms[current.room] : current.round === 1 ? u.guided : u.independent,
      progress: visits ? `${activeTask(current, data).items.filter(id => inTray(current.locations[id])).length}/${activeTask(current, data).items.length} ${u.protectionsPlaced}` : `${u.round} ${current.round === 1 ? u.roundOne : u.roundTwo}`,
      actions, hasBook: Boolean(data.book), guide: guidedTarget(current),
      count: `${inventory(current).length}/${data.capacity}`,
      lastCheck: visits && current.result ? (current.result.revision === current.revision ? u.viewResult : u.lastResult) : null,
      message: feedback || (current.round === 1 || visits ? data.hints[hintKey(current, data)] : u.modelNote),
      selectionMessage: visits && current.selected && [data.messages.selectedItem, data.messages.selectedTray].includes(current.message),
      selection: current.selected ? { id: current.selected, recover: visits && canRecover, name: data.items[current.selected].name, art: visual(current.selected) } : null,
    };
  }

  function dialogueModel() {
    const { kind, page } = current.dialogue;
    const last = page === data.dialogues[kind].length - 1;
    return {
      portrait: image('mentor', 'mentor-portrait'), eyebrow: u.laboratory, name: u.mentor,
      text: data.dialogues[kind][page], canSkip: kind === 'intro' && current.phase === 1,
      skipLabel: u.skip, advanceLabel: kind === 'intro' && last ? u.startTraining : u.continue,
      pages: data.dialogues[kind].map((_, i) => `<i class="${i === page ? 'current' : ''}"></i>`).join(''),
    };
  }

  function inventoryModel() {
    const ids = inventory(current), id = current.modal.item;
    const targetName = current.modal.target && (data.destinations?.[current.modal.target] || data.objects.stand.name);
    const description = targetName ? u.inventoryForTarget.replace('{target}', targetName) : u.inventoryDescription;
    return {
      labels: { ...u, inventoryDescription: description }, capacity: `${ids.length} ${u.capacity}`,
      slots: current.inventorySlots.map(item => item ? { id: item, name: data.items[item].name, art: visual(item), selected: item === id, guided: guidedTarget(current) === item } : null),
      selected: id ? { ...data.items[id], art: visual(id, 'large'), guided: guidedTarget(current) === 'use' } : null,
      emptyArt: `<div class="choose-icon">${icon('bag')}</div>`,
      emptyDescription: ids.length ? u.chooseItemDescription : u.inventoryEmpty,
    };
  }

  function modal() {
    const { kind, item } = current.modal;
    let title, content;
    if (kind === 'inventory') return { title: u.backpack, closeLabel: u.close, inventory: inventoryModel() };
    else if (kind === 'book') {
      const book = data.book, page = book.pages[current.modal.page];
      title = book.title;
      content = `<p>${escape(book.intro)}</p><div class="book-tabs" role="group" aria-label="${escape(book.pagesLabel)}">${book.pages.map((entry, index) => button(escape(entry.title), 'bookPage', `data-page="${index}" aria-pressed="${index === current.modal.page}"`)).join('')}</div><div class="book-entries">${page.entries.map(entry => `<article class="book-entry"><h3>${escape(entry.title)}</h3><p>${escape(entry.rule)}</p><small>${escape(entry.context)}</small></article>`).join('')}</div><p class="book-context">${escape(activeTask(current, data).notebook)}</p><small>${escape(book.footer)}</small>`;
    }
    else if (kind === 'hint') { title = u.hintTitle; content = `<div class="hint-icon">${icon('hint')}</div><p class="hint-text">${escape(data.hints[hintKey(current, data)])}</p>`; }
    else if (kind === 'check') {
      const result = current.result;
      title = result.revision === current.revision ? (result.ok ? u.approvedTitle : u.checkTitle) : u.lastResult;
      content = `<div class="check-details" tabindex="0"><p class="case-age">${escape(activeTask(current, data).age)}</p><ul class="check-placements">${Object.entries(result.placements).map(([id, place]) => `<li><strong>${escape(data.items[id].name)}</strong><span>${escape(data.destinations[place] || (place === 'inventory' ? u.backpack : data.rooms.materiais))}</span></li>`).join('')}</ul><p>${escape(result.message)}</p>${result.explanation ? `<div class="case-explanation"><p>${escape(result.explanation)}</p><p>${escape(activeTask(current, data).context)}</p></div>` : ''}</div><div class="modal-actions check-actions">${button(u.backToTrays, 'close', 'class="secondary"')}${result.ok && result.revision === current.revision ? button(u.deliver, 'deliver', 'class="primary"') : ''}</div>`;
    }
    else if (kind === 'map') { title = u.returnMapTitle; content = `<p>${u.returnMapDescription}</p><div class="modal-actions">${button(u.keepPlaying, 'close', 'class="secondary"')}${button(u.returnMap, 'map', 'class="primary"')}</div>`; }
    else {
      const object = data.items[item] || (current.phase === 3 ? inspection(current, item, data) : data.objects[item]);
      title = object.name;
      const art = data.items[item] ? visual(item, 'large') : item === 'card' && current.phase === 1 ? `${image('card', 'inspected-card')}${mark(requestedPiece(current))}` : image(object.art || item, 'inspected-object');
      const readerResult = current.phase === 1 && item === 'reader' && current.result;
      content = `<div class="inspection-art">${art}</div>${object.age ? `<p class="case-age">${escape(object.age)}</p>` : ''}<p>${escape(object.description)}</p>${readerResult ? `<div class="reader-result-detail"><strong>${escape(readerResult.revision === current.revision ? u.result : u.lastResult)}</strong><p>${escape(readerResult.message)}</p></div>` : ''}${object.context ? `<p class="case-context">${escape(object.context)}</p>` : ''}${data.items[item] ? button(u.recover, 'collect', `data-id="${item}" class="primary${highlight('collect')}"`) : ''}`;
    }
    return { title, content, kind, closeLabel: u.close };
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
    const focusKind = document.activeElement?.dataset.kind;
    const focusPage = document.activeElement?.dataset.page;
    const focus = { action: focusKey, id: focusId, kind: focusKind, page: focusPage, target: document.activeElement?.dataset.target };
    const matchesFocus = (el, key) => ['action', 'id', 'kind', 'page', 'target'].every(field => el.dataset[field] === key?.[field]);
    const overlay = state.dialogue ? `dialogue-${state.dialogue.kind}` : state.modal?.kind || null;
    if (overlay && !previousOverlay) returnFocus = focus;
    shell.viewHost.innerHTML = state.screen === 'map' ? map() : state.screen === 'end' ? end() : scene();
    shell.updateHud(state.screen === 'game' ? interfaceModel() : null);
    shell.updateModal(state.screen === 'game' && state.modal ? modal() : null);
    shell.updateDialogue(state.screen === 'game' && state.dialogue ? dialogueModel() : null);
    root.querySelector('.scene')?.toggleAttribute('inert', Boolean(overlay || state.pendingTest));
    root.querySelectorAll('[data-scene-controls]').forEach(element => element.toggleAttribute('inert', Boolean(overlay || state.pendingTest)));
    if (overlay) {
      const container = root.querySelector('.interface-overlays > :not([hidden]) [role="dialog"]');
      const sameAction = [...container.querySelectorAll('[data-action]')].find(el => !el.closest('[hidden]') && matchesFocus(el, focus));
      (sameAction || container).focus({ preventScroll: true });
    } else {
      const key = previousOverlay ? returnFocus : focus;
      const target = [...root.querySelectorAll('[data-action]')].find(el => !el.closest('[hidden], [inert]') && matchesFocus(el, key));
      target?.focus({ preventScroll: true });
    }
    previousOverlay = overlay;
    updateGuide();
  }

  root.addEventListener('click', event => {
    if (event.target.classList.contains('modal-shade')) {
      dispatch({ type: 'close' });
      return;
    }
    const target = event.target.closest('[data-action]');
    if (!target) return;
    const { action, id, kind, target: destination, room, phase, page } = target.dataset;
    if (action === 'card') dispatch(current.selected ? { type: 'target', target: 'card' } : { type: 'inspect', id: 'card' });
    else dispatch({ type: action, id, kind, target: destination, room, ...(phase ? { phase: Number(phase) } : {}), ...(page !== undefined ? { page: Number(page) } : {}) });
  });
  root.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (current.modal) dispatch({ type: 'close' });
      else if (!current.dialogue && !current.pendingTest && current.selected) dispatch({ type: 'cancel' });
    }
    if (event.key !== 'Tab') return;
    const dialog = root.querySelector('.interface-overlays > :not([hidden]) [role="dialog"]');
    if (!dialog) return;
    const focusable = [...dialog.querySelectorAll('button:not([disabled]), [tabindex="0"]')].filter(el => !el.closest('[hidden]'));
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === dialog)) { event.preventDefault(); first?.focus(); }
  });
  return { render };
}
