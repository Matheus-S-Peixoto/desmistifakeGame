// Mounted once. Levels supply text, artwork and enabled actions, never a new HUD.
export function createInterface(root, icon) {
  root.innerHTML = `<div class="view-host"></div>
    <div class="interface-host" hidden><div class="game-hud">
      <div class="hud-task" data-scene-controls><h1 data-ui="title"></h1><div class="task-progress"><span data-ui="context"></span><strong data-ui="progress"></strong></div><button type="button" data-action="open" data-kind="check" class="last-check" hidden></button></div>
      <div class="hud-tools" role="group" data-scene-controls>
        <button type="button" data-action="open" data-kind="book" hidden>${icon('book')}<span data-ui="book-label"></span></button>
        <button type="button" data-action="open" data-kind="map">${icon('map')}<span data-ui="map-label"></span></button>
        <button type="button" data-action="open" data-kind="hint">${icon('hint')}<span data-ui="hint-label"></span></button>
        <button type="button" data-action="open" data-kind="inventory" class="bag-button">${icon('bag')}<span data-ui="bag-label"></span><span class="bag-count"></span></button>
      </div>
      <div class="bench-actions" data-scene-controls>
        <button type="button" data-action="remove" class="secondary" hidden></button>
        <button type="button" data-action="check" class="secondary" hidden></button>
        <button type="button" data-action="collect" class="secondary" hidden></button>
        <button type="button" data-action="deliver" class="primary deliver" hidden><span data-ui="deliver-label"></span></button>
      </div>
      <div class="hud-feedback" data-scene-controls><p class="scene-message" role="status" aria-live="polite"></p><div class="selection" hidden><span class="selection-art"></span><span><small data-ui="selected-label"></small><strong data-ui="selected-name"></strong></span><button type="button" data-action="collect" class="recover-selection" hidden></button><button type="button" data-action="cancel"></button></div></div>
    </div><p class="portrait-note"></p></div>
    <div class="interface-overlays">
      <div class="modal-shade" hidden><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">
        <header class="modal-header"><h2 id="modal-title"></h2><button type="button" data-action="close" class="close-button"></button></header>
        <div class="modal-content"></div>
        <div class="inventory-panel" hidden><p class="modal-intro"></p><div class="inventory-layout"><div class="inventory-left"><div class="inventory-grid">${Array.from({length:4},()=>'<button type="button" class="inventory-slot" data-action="inventoryItem"><span class="slot-art"></span><span class="slot-name"></span></button>').join('')}</div><p class="capacity"></p></div><div class="inventory-details"><div class="detail-art"></div><h3></h3><p></p><div class="inventory-item-actions"><button type="button" data-action="use" class="primary" hidden></button><button type="button" data-action="returnItem" class="secondary" hidden></button></div></div></div></div>
      </section></div>
      <div class="dialogue-shade" hidden><section class="dialogue" role="dialog" aria-modal="true" aria-labelledby="mentor-name" tabindex="-1">
        <div class="portrait-slot"></div><div class="speech"><span class="eyebrow"></span><h2 id="mentor-name"></h2><p></p><div class="dialogue-actions"><span class="dialogue-pages"></span><button type="button" data-action="map" class="text-button" hidden></button><button type="button" data-action="advance" class="primary"></button></div></div>
      </section></div>
    </div>`;
  const one = selector => root.querySelector(selector);
  const ui = key => one(`[data-ui="${key}"]`);
  const host = one('.interface-host'), shade = one('.modal-shade'), dialogue = one('.dialogue-shade');
  const text = (el, value) => { if (el.textContent !== String(value ?? '')) el.textContent = value ?? ''; };
  const html = (el, value) => { if (el.innerHTML !== value) el.innerHTML = value; };
  const action = name => one(`.bench-actions [data-action="${name}"]`);

  function updateHud(model) {
    host.hidden = !model;
    if (!model) return;
    const { labels: u } = model;
    text(ui('title'), model.title); text(ui('context'), model.context); text(ui('progress'), model.progress);
    text(ui('map-label'), u.map); text(ui('hint-label'), u.hint); text(ui('bag-label'), u.backpack); text(ui('book-label'), u.book);
    one('.hud-tools').setAttribute('aria-label', u.laboratory);
    one('.hud-tools [data-kind="book"]').hidden = !model.hasBook;
    one('.bag-button').classList.toggle('guided', model.guide === 'inventory');
    text(one('.bag-count'), model.count);
    const last = one('.last-check'); last.hidden = !model.lastCheck; text(last, model.lastCheck);
    for (const name of ['remove', 'check', 'collect', 'deliver']) {
      const el = action(name), config = model.actions[name];
      el.hidden = !config;
      if (config) {
        text(name === 'deliver' ? ui('deliver-label') : el, config.label);
        el.dataset.id = config.id ?? '';
        el.disabled = Boolean(config.disabled);
        el.title = config.title ?? '';
        el.classList.toggle('guided', Boolean(config.guided));
        el.classList.toggle('attention', Boolean(config.attention));
      }
    }
    const message = one('.scene-message'); text(message, model.message);
    message.classList.toggle('selection-message', Boolean(model.selectionMessage));
    const selection = one('.selection'); selection.hidden = !model.selection;
    if (model.selection) { html(one('.selection-art'), model.selection.art); text(ui('selected-name'), model.selection.name); }
    const recover = one('.recover-selection');
    recover.hidden = !model.selection?.recover;
    recover.dataset.id = model.selection?.recover ? model.selection.id : '';
    text(recover, u.recoverShort); recover.title = u.recover;
    text(ui('selected-label'), u.selected); text(one('.selection [data-action="cancel"]'), u.cancel);
    text(one('.portrait-note'), u.portraitNote);
  }

  function updateModal(model) {
    shade.hidden = !model;
    if (!model) { html(one('.modal-content'), ''); return; }
    text(one('#modal-title'), model.title); text(one('.close-button'), model.closeLabel);
    one('.modal').classList.toggle('inventory-modal', Boolean(model.inventory));
    one('.modal').classList.toggle('check-modal', model.kind === 'check');
    one('.modal').classList.toggle('book-modal', model.kind === 'book');
    const panel = one('.inventory-panel'); panel.hidden = !model.inventory;
    one('.modal-content').hidden = Boolean(model.inventory);
    html(one('.modal-content'), model.inventory ? '' : model.content);
    if (!model.inventory) return;
    const { labels: u, slots, selected } = model.inventory;
    text(one('.modal-intro'), u.inventoryDescription);
    one('.inventory-grid').querySelectorAll('.inventory-slot').forEach((el, index) => {
      const item = slots[index]; el.disabled = !item; el.dataset.id = item?.id ?? '';
      el.classList.toggle('empty', !item); el.classList.toggle('chosen', Boolean(item?.selected)); el.classList.toggle('guided', Boolean(item?.guided));
      el.setAttribute('aria-pressed', String(Boolean(item?.selected)));
      html(el.querySelector('.slot-art'), item?.art ?? ''); text(el.querySelector('.slot-name'), item?.name ?? u.emptySlot);
    });
    text(one('.capacity'), model.inventory.capacity);
    html(one('.detail-art'), selected?.art ?? model.inventory.emptyArt);
    text(one('.inventory-details h3'), selected?.name ?? u.chooseItem);
    text(one('.inventory-details p'), selected?.description ?? model.inventory.emptyDescription);
    const returnButton = one('[data-action="returnItem"]');
    returnButton.hidden = !selected; text(returnButton, u.returnItem);
    const use = one('[data-action="use"]'); use.hidden = !selected; text(use, u.use); use.classList.toggle('guided', Boolean(selected?.guided));
  }

  function updateDialogue(model) {
    dialogue.hidden = !model;
    if (!model) return;
    html(one('.portrait-slot'), model.portrait);
    text(one('.speech .eyebrow'), model.eyebrow); text(one('#mentor-name'), model.name); text(one('.speech p'), model.text);
    html(one('.dialogue-pages'), model.pages);
    const skip = one('.dialogue-actions [data-action="map"]'); skip.hidden = !model.canSkip; text(skip, model.skipLabel);
    text(one('[data-action="advance"]'), model.advanceLabel);
  }

  return { viewHost: one('.view-host'), updateHud, updateModal, updateDialogue };
}
