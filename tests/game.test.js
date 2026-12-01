import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { initialState, reduce, inventory, mountedPiece, isApproved, guidedTarget } from '../src/game.js';

const data = JSON.parse(readFileSync(new URL('../data/fase1.json', import.meta.url)));
function play() {
  let state = initialState();
  const act = (type, extra = {}) => state = reduce(state, { type, ...extra }, data);
  const advance = () => { while (state.dialogue) act('advance'); };
  const collect = id => { act('inspect', { id }); act('collect', { id }); };
  const use = (id, target) => {
    act('open', { kind: 'inventory' }); act('inventoryItem', { id }); act('use');
    act(target === 'drawer' ? 'drawer' : 'target', { target });
  };
  const check = () => {
    act('target', { target: 'vial' }); act('target', { target: 'reader' });
    if (state.pendingTest) act('finishTest', { id: state.pendingTest.id, run: state.run });
  };
  const guided = () => {
    act('start'); advance(); act('drawer'); collect('vial'); collect('circle');
    use('vial', 'stand'); use('circle', 'vial'); check(); advance(); act('remove');
  };
  return { act, advance, collect, use, check, guided, get state() { return state; } };
}

test('mapa, salto e reentrada começam sem objetos na mochila', () => {
  const p = play();
  assert.equal(p.state.screen, 'map');
  p.act('start'); assert.equal(p.state.dialogue.kind, 'intro');
  p.act('map'); assert.equal(p.state.screen, 'map');
  p.guided(); p.collect('star');
  p.act('map'); p.act('start');
  assert.deepEqual(inventory(p.state), []);
  assert.equal(p.state.locations.star, 'unavailable');
  assert.equal(p.state.round, 1);
});

test('fluxo completo com erro, correção, invalidação e entrega única', () => {
  const p = play(); p.guided();
  assert.equal(p.state.round, 2);
  assert.equal(p.state.locations.circle, 'inventory');
  assert.equal(p.state.locations.vial, 'stand');
  assert.equal(p.state.locations.star, 'drawer');
  assert.equal(p.state.result, null);
  p.use('circle', 'vial'); p.check();
  assert.equal(p.state.result.message, data.messages.mismatch);
  assert.equal(isApproved(p.state), false);
  p.collect('star'); p.use('star', 'vial');
  assert.equal(p.state.message, data.messages.occupied);
  assert.equal(p.state.attention, 'remove');
  assert.equal(p.state.locations.star, 'inventory');
  assert.equal(mountedPiece(p.state), 'circle');
  p.act('remove'); p.use('star', 'vial'); p.check();
  assert.equal(isApproved(p.state), true);
  p.act('open', { kind: 'hint' }); p.act('close');
  assert.equal(isApproved(p.state), true);
  p.act('remove');
  assert.equal(isApproved(p.state), false);
  assert.notEqual(p.state.result.revision, p.state.revision);
  p.use('star', 'vial'); p.act('deliver');
  assert.equal(p.state.stage, 'free');
  p.check(); p.act('deliver'); p.act('deliver');
  assert.equal(p.state.locations.vial, 'delivered');
  assert.equal(p.state.locations.star, 'delivered');
  assert.equal(p.state.locations.circle, 'inventory');
  assert.equal(p.state.stage, 'complete');
  p.advance(); assert.equal(p.state.screen, 'end');
});

test('inspecionar e selecionar não movem itens; só Usar prepara aplicação', () => {
  const p = play(); p.act('start'); p.advance(); p.act('drawer');
  p.act('inspect', { id: 'vial' }); p.act('close');
  assert.equal(p.state.locations.vial, 'drawer');
  p.collect('vial');
  p.act('open', { kind: 'inventory' }); p.act('inventoryItem', { id: 'vial' });
  assert.equal(p.state.selected, null);
  assert.equal(p.state.modal.kind, 'inventory');
  p.act('close'); assert.equal(p.state.selected, null);
  p.use('vial', 'invalid');
  assert.equal(p.state.locations.vial, 'inventory');
  assert.equal(p.state.selected, 'vial');
  p.act('cancel'); assert.equal(p.state.selected, null);
});

test('peça sem frasco e frasco vazio no leitor permitem recuperação', () => {
  const p = play(); p.act('start'); p.advance(); p.act('drawer');
  p.collect('circle'); p.use('circle', 'stand');
  assert.equal(p.state.message, data.messages.needVial);
  assert.equal(p.state.locations.circle, 'inventory');
  p.act('cancel'); p.collect('vial'); p.use('vial', 'stand'); p.check();
  assert.equal(p.state.result.message, data.messages.empty);
  assert.equal(p.state.locations.vial, 'stand');
  assert.equal(p.state.approval, null);
  p.use('circle', 'vial'); p.check();
  assert.equal(p.state.stage, 'transition');
});

test('coleta repetida, cliques durante teste e callbacks antigos não duplicam itens', () => {
  const p = play(); p.act('start'); p.advance(); p.act('drawer');
  p.collect('vial'); p.act('collect', { id: 'vial' });
  assert.deepEqual(inventory(p.state), ['vial']);
  p.collect('circle'); p.use('vial', 'stand'); p.use('circle', 'vial');
  p.act('target', { target: 'vial' }); p.act('target', { target: 'reader' });
  const pending = structuredClone(p.state);
  for (const type of ['remove', 'collect', 'deliver', 'open', 'target']) p.act(type, { id: 'vial', kind: 'inventory', target: 'reader' });
  assert.deepEqual(p.state, pending);
  p.act('finishTest', { id: pending.pendingTest.id, run: -1 });
  assert.deepEqual(p.state, pending);
  p.act('finishTest', { id: pending.pendingTest.id, run: pending.run });
  const finished = structuredClone(p.state);
  p.act('finishTest', { id: pending.pendingTest.id, run: pending.run });
  assert.deepEqual(p.state, finished);
});

test('frasco e peças podem voltar à gaveta e ao suporte sem perda', () => {
  const p = play(); p.guided(); p.collect('star');
  p.use('star', 'drawer'); assert.equal(p.state.locations.star, 'drawer');
  p.act('target', { target: 'vial' }); p.act('collect', { id: 'vial' });
  assert.equal(p.state.locations.vial, 'inventory');
  p.use('vial', 'drawer'); p.collect('vial'); p.use('vial', 'stand');
  p.collect('star'); p.use('star', 'vial'); p.check();
  assert.equal(isApproved(p.state), true);
  assert.equal(Object.keys(p.state.locations).length, 3);
});

test('mochila cheia recusa transferência sem retirar item da origem', () => {
  const p = play(); p.act('start'); p.advance(); p.act('drawer'); p.collect('vial');
  p.act('inspect', { id: 'circle' });
  const next = reduce(p.state, { type: 'collect', id: 'circle' }, { ...data, capacity: 1 });
  assert.equal(next.locations.circle, 'drawer');
  assert.equal(next.message, data.messages.full);
});

test('estado permanece serializável e ações aleatórias preservam objetos e montagem', () => {
  const p = play(); p.guided(); p.collect('star');
  const actions = [
    { type: 'remove' }, { type: 'deliver' }, { type: 'cancel' }, { type: 'drawer' },
    { type: 'open', kind: 'inventory' }, { type: 'close' }, { type: 'use' },
    ...['vial', 'circle', 'star'].flatMap(id => [{ type: 'collect', id }, { type: 'inventoryItem', id }, { type: 'inspect', id }]),
    ...['vial', 'stand', 'reader', 'card'].map(target => ({ type: 'target', target })),
  ];
  let seed = 42;
  for (let i = 0; i < 3000; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const action = actions[seed % actions.length];
    p.act(action.type, action);
    if (p.state.pendingTest) p.act('finishTest', { id: p.state.pendingTest.id, run: p.state.run });
    p.advance();
    assert.equal(Object.keys(p.state.locations).length, 3);
    assert.ok(inventory(p.state).length <= 4);
    const pieces = ['circle', 'star'].filter(id => p.state.locations[id] === 'vial');
    assert.ok(pieces.length <= 1);
    if (pieces.length) assert.ok(['stand', 'reader'].includes(p.state.locations.vial));
    assert.equal(p.state.inventorySlots.length,4);
    assert.equal(new Set(inventory(p.state)).size,inventory(p.state).length);
    assert.deepEqual([...inventory(p.state)].sort(),Object.keys(p.state.locations).filter(id=>p.state.locations[id]==='inventory').sort());
    assert.deepEqual(JSON.parse(JSON.stringify(p.state)), p.state);
  }
});

test('suporte abre mochila e Usar aplica frasco e peça no destino escolhido', () => {
 const p=play(); p.act('start'); p.advance(); p.act('drawer'); p.collect('vial'); p.collect('circle');
 p.act('target',{target:'stand'}); assert.equal(p.state.modal.target,'stand');
 p.act('inventoryItem',{id:'circle'}); p.act('use'); assert.equal(p.state.locations.circle,'inventory');
 assert.equal(p.state.message,data.messages.needVial); p.act('cancel');
 p.act('target',{target:'stand'}); p.act('inventoryItem',{id:'vial'}); p.act('close'); assert.equal(p.state.locations.vial,'inventory');
 p.act('target',{target:'stand'}); p.act('inventoryItem',{id:'vial'}); p.act('use'); p.act('use'); assert.equal(p.state.locations.vial,'stand');
 p.act('target',{target:'stand'}); p.act('inventoryItem',{id:'circle'}); p.act('use'); assert.equal(p.state.locations.circle,'vial');
 p.check(); assert.equal(isApproved(p.state),true);
});

test('usar um item deixa o espaço vazio sem deslocar o vizinho na mochila',()=>{
 const p=play(); p.act('start'); p.advance(); p.act('drawer'); p.collect('vial'); p.collect('circle');
 assert.deepEqual(p.state.inventorySlots,['vial','circle',null,null]);
 p.use('vial','stand'); assert.deepEqual(p.state.inventorySlots,[null,'circle',null,null]);
 p.act('open',{kind:'inventory'}); p.act('inventoryItem',{id:'circle'}); p.act('close');
 assert.deepEqual(p.state.inventorySlots,[null,'circle',null,null]);
 p.use('circle','vial'); p.check(); p.advance(); p.act('remove');
 assert.deepEqual(p.state.inventorySlots,['circle',null,null,null]);
 p.act('map'); assert.deepEqual(p.state.inventorySlots,[null,null,null,null]);
});

test('devolver pela mochila mantém os espaços e permite coletar novamente', () => {
  const p = play(); p.act('start'); p.advance(); p.act('drawer');
  p.collect('vial'); p.collect('circle');
  p.act('open', { kind: 'inventory' }); p.act('inventoryItem', { id: 'vial' });
  p.act('returnItem');
  assert.equal(p.state.locations.vial, 'drawer');
  assert.deepEqual(p.state.inventorySlots, [null, 'circle', null, null]);
  assert.equal(p.state.modal.kind, 'inventory'); assert.equal(p.state.modal.item, null);
  const revision = p.state.revision;
  p.act('returnItem'); assert.equal(p.state.revision, revision);
  p.act('close'); p.act('returnItem'); assert.equal(p.state.revision, revision);
  p.collect('vial'); assert.deepEqual(p.state.inventorySlots, ['vial', 'circle', null, null]);
});

test('guia acompanha todos os cliques do círculo e termina antes da estrela', () => {
  const p = play(); p.act('start'); assert.equal(guidedTarget(p.state), null); p.advance();
  const expect = target => assert.equal(guidedTarget(p.state), target);
  expect('drawer'); p.act('drawer'); expect('vial');
  p.act('inspect', { id: 'card' }); expect('close'); p.act('close');
  p.act('inspect', { id: 'vial' }); expect('collect'); p.act('collect', { id: 'vial' });
  expect('circle'); p.collect('circle'); expect('inventory');
  p.act('open', { kind: 'inventory' }); expect('vial');
  p.act('inventoryItem', { id: 'vial' }); expect('use'); p.act('use'); expect('stand');
  p.act('target', { target: 'stand' }); expect('inventory');
  p.act('open', { kind: 'inventory' }); expect('circle');
  p.act('inventoryItem', { id: 'circle' }); expect('use'); p.act('use'); expect('vial');
  p.act('target', { target: 'vial' }); expect('vial');
  p.act('target', { target: 'vial' }); expect('reader');
  p.check(); p.advance(); expect('remove'); p.act('remove'); expect(null);
});
