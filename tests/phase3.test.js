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
  const firstTask = () => { fetchItems(); use('penta', 'today'); use('vip', 'today'); check(); act('deliver'); advance(); };
  act('start', { phase: 3 }); advance();
  return { act, advance, room, collect, use, check, fetchItems, firstTask, get state() { return state; } };
}

test('entrada direta na fase 3 oferece referências e somente os dois frascos atuais', () => {
  const p = play();
  assert.equal(p.state.phase, 3); assert.equal(p.state.room, 'atendimento');
  assert.deepEqual(inventory(p.state), []);
  assert.deepEqual(p.state.locations, { penta: 'source', vip: 'source', fa: 'unavailable', scr: 'unavailable' });
  assert.match(inspection(p.state, 'notebook', data).description, /2 meses/);
  assert.match(inspection(p.state, 'board', data).description, /doses separadas/);
  p.act('collect', { id: 'penta' }); assert.equal(p.state.locations.penta, 'source');
  p.room('materiais'); p.act('collect', { id: 'fa' }); assert.equal(p.state.locations.fa, 'unavailable');
});

test('mochila, inspeção, Usar e cancelamento compartilham o fluxo da fase 1', () => {
  const p = play(); p.room('materiais');
  p.act('inspect', { id: 'penta' }); p.act('close'); assert.equal(p.state.locations.penta, 'source');
  p.collect('penta'); p.act('collect', { id: 'penta' }); assert.deepEqual(inventory(p.state), ['penta']);
  p.act('open', { kind: 'inventory' }); p.act('inventoryItem', { id: 'penta' });
  assert.equal(p.state.selected, null); assert.equal(p.state.modal.kind, 'inventory');
  p.act('use'); assert.equal(p.state.selected, 'penta');
  p.act('cancel'); assert.equal(p.state.locations.penta, 'inventory');
});

test('conferência informa o frasco ausente e onde buscá-lo', () => {
  const p = play(); p.check(); assert.equal(p.state.result.message, data.messages.empty);
  p.fetchItems(); p.use('penta', 'today'); p.check();
  assert.match(p.state.result.message, /VIP/); assert.match(p.state.result.message, /mochila/);
  p.room('materiais'); p.use('vip', 'source:slot2'); p.room('atendimento'); p.check();
  assert.match(p.state.result.message, /sala de materiais/);
  assert.equal(isApproved(p.state), false);
});

test('primeira entrega atualiza conjuntamente pedido, caderneta, quadro, objetos e bandejas', () => {
  const p = play(); p.fetchItems(); p.use('penta', 'today'); p.use('vip', 'today');
  p.act('deliver'); assert.equal(p.state.round, 1);
  p.check(); assert.equal(isApproved(p.state), true); p.act('deliver');
  assert.equal(p.state.round, 2); assert.equal(p.state.approval, null); assert.equal(p.state.result, null);
  assert.deepEqual(p.state.locations, {penta:'delivered', vip:'delivered', fa:'source', scr:'source'});
  assert.deepEqual(inventory(p.state), []);
  assert.match(inspection(p.state, 'card', data).description, /febre amarela/);
  assert.match(inspection(p.state, 'notebook', data).description, /12 meses/);
  assert.match(inspection(p.state, 'board', data).description, /30 dias/);
  const snapshot = structuredClone(p.state); p.act('deliver'); assert.deepEqual(p.state, snapshot);
});

for (const today of ['fa', 'scr']) {
  test(`segundo atendimento aceita ${today} em Hoje e resume a ordem entregue`, () => {
    const p = play(); p.firstTask(); p.fetchItems();
    const next = today === 'fa' ? 'scr' : 'fa';
    p.use(today, 'today'); p.use(next, 'next'); p.check();
    assert.equal(isApproved(p.state), true);
    p.act('deliver'); p.act('deliver');
    assert.deepEqual(p.state.summary, activeTask(p.state, data).items.map(item => ({item,destination:item === today ? 'today' : 'next'})));
    assert.ok(Object.values(p.state.locations).every(place => place === 'delivered'));
    p.advance(); assert.equal(p.state.screen, 'end');
  });
}

for (const samePlace of ['today', 'next']) {
  test(`dois frascos em ${samePlace} permitem correção direta sem refazer atendimento`, () => {
    const p = play(); p.firstTask(); p.fetchItems();
    p.use('fa', samePlace); p.use('scr', samePlace); p.check();
    assert.equal(isApproved(p.state), false);
    assert.equal(p.state.result.explanation, data.tasks[1].board);
    assert.match(p.state.result.message, /Mova um dos frascos/);
    p.act('select', { id: 'fa' }); p.act('target', { target: samePlace === 'today' ? 'next' : 'today' });
    assert.equal(p.state.locations.scr, samePlace);
    assert.deepEqual(inventory(p.state), []);
    p.check(); assert.equal(isApproved(p.state), true);
  });
}

test('alteração invalida aprovação; consultas e troca de sala a preservam', () => {
  const p = play(); p.firstTask(); p.fetchItems();
  p.use('fa', 'today'); p.use('scr', 'next'); p.check();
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
  const p = play(); p.fetchItems(); p.use('penta', 'today'); p.use('vip', 'today'); p.check();
  p.act('select', {id:'penta'}); p.act('collect', {id:'penta'});
  assert.equal(p.state.approval, null); assert.equal(p.state.locations.penta, 'inventory');
  p.room('materiais'); p.use('penta', 'source:slot2');
  assert.equal(p.state.locations.penta, 'inventory'); assert.equal(p.state.message, data.messages.invalid);
  p.act('target', {target:'source:slot1'}); assert.equal(p.state.locations.penta, 'source');
  p.collect('penta'); p.room('atendimento'); p.use('penta', 'next');
  assert.equal(p.state.locations.penta, 'inventory');
  p.act('target', {target:'today'}); p.check(); assert.equal(isApproved(p.state), true);
});

test('atravessar a porta limpa a seleção sem abandonar o objeto', () => {
  const p = play(); p.fetchItems();
  p.act('open', {kind:'inventory'}); p.act('inventoryItem', {id:'penta'}); p.act('use');
  p.room('materiais'); assert.equal(p.state.selected, null); assert.equal(p.state.locations.penta, 'inventory');
});

test('reentrada pelo mapa e em sequência usam o mesmo estado inicial', () => {
  const p = play(); p.firstTask(); p.fetchItems();
  p.act('map'); p.act('start', {phase:3});
  assert.deepEqual(p.state.locations, initialState(3, data).locations);
  assert.deepEqual(inventory(p.state), []); assert.equal(p.state.round, 1); assert.equal(p.state.room, 'atendimento');
});

test('ações repetidas e aleatórias preservam quatro identidades e estado serializável', () => {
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
    assert.equal(Object.keys(p.state.locations).length, 4);
    assert.ok(inventory(p.state).length <= data.capacity);
    for (const tray of ['today','next']) assert.ok(Object.values(p.state.locations).filter(place=>place===tray).length <= 2);
    if (p.state.round === 1) { assert.equal(p.state.locations.fa, 'unavailable'); assert.equal(p.state.locations.scr, 'unavailable'); }
    if (p.state.round === 2) { assert.equal(p.state.locations.penta, 'delivered'); assert.equal(p.state.locations.vip, 'delivered'); }
    assert.deepEqual(JSON.parse(JSON.stringify(p.state)),p.state);
    if (isApproved(p.state)) assert.equal(checkTask(p.state, data).ok, true);
  }
});
