import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initialState, reduce, inventory, isApproved } from '../src/game.js';
import { activeTask, checkTask, inspection } from '../src/phase3.js';

const load = phase => JSON.parse(readFileSync(new URL(`../data/fase${phase}.json`, import.meta.url)));
const first = load(1), third = load(3);
const data = { ...first, ...third, ui: { ...first.ui, ...third.ui }, messages: { ...first.messages, ...third.messages } };
function play() {
  let state = initialState();
  const act = (type, extra = {}) => state = reduce(state, { type, ...extra }, data);
  const advance = () => { while (state.dialogue) act('advance'); };
  const room = destination => act('room', { room: destination });
  const collect = id => { act('inspect', { id }); act('collect', { id }); };
  const use = (id, target) => {
    act('open', { kind: 'inventory' }); act('inventoryItem', { id }); act('use'); act('target', { target });
  };
  const check = () => { act('check'); act('close'); };
  const fetchItems = () => { room('materiais'); for (const id of activeTask(state, data).items) collect(id); room('atendimento'); };
  const firstTask = () => { fetchItems(); use('flu', 'today'); use('hb', 'today'); check(); act('deliver'); advance(); };
  act('start', { phase: 3 }); advance();
  return { act, advance, room, collect, use, check, fetchItems, firstTask, get state() { return state; } };
}

test('entrada direta na fase 3 oferece referências e seis opções identificadas pelas doenças', () => {
  const p = play();
  assert.equal(p.state.phase, 3); assert.equal(p.state.room, 'atendimento');
  assert.deepEqual(inventory(p.state), []);
  assert.equal(Object.keys(p.state.locations).length, 6); assert.ok(Object.values(p.state.locations).every(place => place === 'source'));
  assert.match(inspection(p.state, 'notebook', data).description, /8 anos/);
  assert.match(inspection(p.state, 'board', data).description, /caderno/);
  p.act('collect', { id: 'flu' }); assert.equal(p.state.locations.flu, 'source');
  p.room('materiais'); p.act('collect', { id: 'fa' }); assert.equal(p.state.locations.fa, 'inventory');
});

test('mochila, inspeção, Usar e cancelamento compartilham o fluxo da fase 1', () => {
  const p = play(); p.room('materiais');
  p.act('inspect', { id: 'flu' }); p.act('close'); assert.equal(p.state.locations.flu, 'source');
  p.collect('flu'); p.act('collect', { id: 'flu' }); assert.deepEqual(inventory(p.state), ['flu']);
  p.act('open', { kind: 'inventory' }); p.act('inventoryItem', { id: 'flu' });
  assert.equal(p.state.selected, null); assert.equal(p.state.modal.kind, 'inventory');
  p.act('use'); assert.equal(p.state.selected, 'flu');
  p.act('cancel'); assert.equal(p.state.locations.flu, 'inventory');
});

test('conferência informa o frasco ausente e onde buscá-lo', () => {
  const p = play(); p.check(); assert.equal(p.state.result.message, data.messages.empty);
  p.fetchItems(); p.use('flu', 'today'); p.check();
  assert.match(p.state.result.message, /Hepatite B/); assert.match(p.state.result.message, /mochila/);
  p.room('materiais'); p.use('hb', 'source:slot2'); p.room('atendimento'); p.check();
  assert.match(p.state.result.message, /sala de materiais/);
  assert.equal(isApproved(p.state), false);
});

test('primeira entrega atualiza conjuntamente pedido, caderneta, quadro, objetos e bandejas', () => {
  const p = play(); p.fetchItems(); p.use('flu', 'today'); p.use('hb', 'today');
  p.act('deliver'); assert.equal(p.state.round, 1);
  p.check(); assert.equal(isApproved(p.state), true); p.act('deliver');
  assert.equal(p.state.round, 2); assert.equal(p.state.approval, null); assert.equal(p.state.result, null);
  assert.ok(Object.values(p.state.locations).every(place => place === 'source')); assert.equal(p.state.deliveries.length, 1);
  assert.deepEqual(inventory(p.state), []);
  assert.match(inspection(p.state, 'card', data).description, /Febre amarela/);
  assert.match(inspection(p.state, 'notebook', data).description, /12 meses/);
  assert.match(inspection(p.state, 'board', data).description, /caderno/);
  const snapshot = structuredClone(p.state); p.act('deliver'); assert.deepEqual(p.state, snapshot);
});

for (const today of ['fa', 'measles']) {
  test(`segundo atendimento aceita ${today} em Hoje e resume a ordem entregue`, () => {
    const p = play(); p.firstTask(); p.fetchItems();
    const next = today === 'fa' ? 'measles' : 'fa';
    p.use(today, 'today'); p.use(next, 'next'); p.check();
    assert.equal(isApproved(p.state), true);
    p.act('deliver'); p.act('deliver');
    assert.deepEqual(p.state.summary, activeTask(p.state, data).items.map(item => ({item,destination:item === today ? 'today' : 'next'})));
    assert.ok(activeTask(p.state, data).items.every(id => p.state.locations[id] === 'delivered')); assert.equal(p.state.deliveries.length, 2);
    p.advance(); assert.equal(p.state.screen, 'end');
  });
}

for (const samePlace of ['today', 'next']) {
  test(`dois frascos em ${samePlace} permitem correção direta sem refazer atendimento`, () => {
    const p = play(); p.firstTask(); p.fetchItems();
    p.use('fa', samePlace); p.use('measles', samePlace); p.check();
    assert.equal(isApproved(p.state), false);
    assert.equal(p.state.result.explanation, data.tasks[1].board);
    assert.match(p.state.result.message, /Mova um dos dois frascos/);
    p.act('select', { id: 'fa' }); p.act('target', { target: samePlace === 'today' ? 'next' : 'today' });
    assert.equal(p.state.locations.measles, samePlace);
    assert.deepEqual(inventory(p.state), []);
    p.check(); assert.equal(isApproved(p.state), true);
  });
}

test('alteração invalida aprovação; consultas e troca de sala a preservam', () => {
  const p = play(); p.firstTask(); p.fetchItems();
  p.use('fa', 'today'); p.use('measles', 'next'); p.check();
  p.act('inspect', { id: 'board' }); p.act('close'); p.act('open', { kind: 'hint' }); p.act('close');
  p.room('materiais'); p.room('atendimento'); assert.equal(isApproved(p.state), true);
  p.act('select', { id: 'fa' });
  const revision = p.state.revision;
  p.act('target', { target: 'today' }); assert.equal(p.state.revision, revision); assert.equal(isApproved(p.state), true);
  p.act('select', { id: 'fa' }); p.act('target', { target: 'next' });
  assert.equal(isApproved(p.state), false); assert.equal(p.state.message, data.messages.changed);
  assert.notEqual(p.state.result.revision, p.state.revision);
  p.act('select', { id: 'fa' }); p.act('target', { target: 'today' });
  p.act('deliver'); assert.equal(p.state.stage, 'free');
  p.check(); assert.equal(isApproved(p.state), true);
});

test('recuperação e devolução validam sala e lugar de origem antes da transferência', () => {
  const p = play(); p.fetchItems(); p.use('flu', 'today'); p.use('hb', 'today'); p.check();
  p.act('select', {id:'flu'}); p.act('collect', {id:'flu'});
  assert.equal(p.state.approval, null); assert.equal(p.state.locations.flu, 'inventory');
  p.room('materiais'); p.use('flu', 'source:slot2');
  assert.equal(p.state.locations.flu, 'inventory'); assert.equal(p.state.message, data.messages.invalid);
  p.act('target', {target:'source:slot1'}); assert.equal(p.state.locations.flu, 'source');
  p.collect('flu'); p.room('atendimento'); p.use('flu', 'next');
  assert.equal(p.state.locations.flu, 'next');
  p.act('select', {id:'flu'}); p.act('target', {target:'today'}); p.check(); assert.equal(isApproved(p.state), true);
});

test('atravessar a porta limpa a seleção sem abandonar o objeto', () => {
  const p = play(); p.fetchItems();
  p.act('open', {kind:'inventory'}); p.act('inventoryItem', {id:'flu'}); p.act('use');
  p.room('materiais'); assert.equal(p.state.selected, null); assert.equal(p.state.locations.flu, 'inventory');
});

test('reentrada pelo mapa e em sequência usam o mesmo estado inicial', () => {
  const p = play(); p.firstTask(); p.fetchItems();
  p.act('map'); p.act('start', {phase:3});
  assert.deepEqual(p.state.locations, initialState(3, data).locations);
  assert.deepEqual(inventory(p.state), []); assert.equal(p.state.round, 1); assert.equal(p.state.room, 'atendimento');
});

test('ações repetidas e aleatórias preservam seis identidades e estado serializável', () => {
  const p = play();
  const actions = [
    {type:'room',room:'materiais'}, {type:'room',room:'atendimento'}, {type:'cancel'}, {type:'check'}, {type:'deliver'},
    {type:'open',kind:'inventory'}, {type:'close'}, {type:'use'},
    ...Object.keys(data.items).flatMap(id => [{type:'inspect',id},{type:'collect',id},{type:'select',id},{type:'inventoryItem',id}]),
    ...['today','next','source:slot1','source:slot2','board'].map(target => ({type:'target',target})),
  ];
  let seed = 19;
  for (let i = 0; i < 4000; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const action = actions[seed % actions.length]; p.act(action.type, action); p.advance();
    assert.equal(Object.keys(p.state.locations).length, 6);
    assert.ok(inventory(p.state).length <= data.capacity);
    for (const tray of ['today','next']) assert.ok(Object.values(p.state.locations).filter(place=>place===tray).length <= 2);
    assert.deepEqual(JSON.parse(JSON.stringify(p.state)),p.state);
    if (isApproved(p.state)) assert.equal(checkTask(p.state, data).ok, true);
  }
});

test('caderno tem duas páginas, funciona em ambas as salas e preserva a aprovação', () => {
 const p = play(); p.fetchItems(); p.use('flu','today'); p.use('hb','today'); p.check();
 const revision = p.state.revision;
 for (const room of ['atendimento','materiais']) {
  p.room(room); p.act('open',{kind:'book'}); p.act('bookPage',{page:1});
  assert.equal(p.state.modal.page,1); p.act('bookPage',{page:99}); assert.equal(p.state.modal.page,1);
  p.act('close'); p.act('open',{kind:'book'}); assert.equal(p.state.modal.page,1); p.act('close');
 }
 assert.equal(p.state.revision,revision); assert.equal(isApproved(p.state),true);
});
test('escolhas extras e adiamento desnecessário precisam de correção', () => {
 const p = play(); p.fetchItems(); p.room('materiais'); p.collect('polio'); p.room('atendimento');
 p.use('flu','today'); p.use('hb','next'); p.check(); assert.equal(isApproved(p.state),false);
 p.act('select',{id:'hb'}); p.act('target',{target:'today'}); p.use('polio','next'); p.check();
 assert.deepEqual(p.state.result.wrongItems,['polio']); assert.match(p.state.result.message,/Poliomielite/);
 p.act('select',{id:'polio'}); p.act('collect',{id:'polio'}); p.check(); assert.equal(isApproved(p.state),true);
});
test('mochila cheia recusa a quinta opção sem perder frascos', () => {
 const p = play(); p.room('materiais'); for(const id of ['flu','hb','polio','varicella']) p.collect(id);
 p.collect('fa'); assert.equal(inventory(p.state).length,4); assert.equal(p.state.locations.fa,'source');
 p.act('close'); p.use('polio','source:slot3'); p.collect('fa'); assert.equal(p.state.locations.fa,'inventory');
});
