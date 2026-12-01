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
    act('target', { target }); act('inventoryItem', { id }); act('use');
  };
  const check = () => { act('check'); act('close'); };
  const fetchItems = () => { room('materiais'); for (const id of activeTask(state, data).items) collect(id); room('atendimento'); };
  const arrange = (today = 'fa') => {
    fetchItems(); use('flu','today'); use('polio','today');
    use(today,'today'); use(today === 'fa' ? 'measles' : 'fa','next');
  };
  act('start', { phase: 3 }); advance();
  return { act, advance, room, collect, use, check, fetchItems, arrange, get state() { return state; } };
}

test('entrada direta oferece uma criança, quatro proteções e seis opções', () => {
 const p = play(); assert.equal(data.tasks.length,1); assert.equal(activeTask(p.state,data).items.length,4);
 assert.equal(p.state.room,'atendimento'); assert.deepEqual(inventory(p.state),[]);
 assert.equal(Object.keys(p.state.locations).length,6); assert.ok(Object.values(p.state.locations).every(place=>place==='source'));
 assert.match(inspection(p.state,'card',data).description,/Lia/);
 assert.match(inspection(p.state,'notebook',data).description,/12 meses/);
 p.act('collect',{id:'flu'}); assert.equal(p.state.locations.flu,'source');
});

test('devolver na mochila retorna à prateleira mesmo na sala de atendimento', () => {
  const p = play(); p.fetchItems();
  p.act('target', { target: 'today' }); p.act('inventoryItem', { id: 'flu' });
  p.act('returnItem');
  assert.equal(p.state.locations.flu, 'source');
  assert.equal(p.state.inventorySlots[0], null);
  assert.equal(p.state.modal.target, 'today'); assert.equal(p.state.modal.item, null);
  const revision = p.state.revision;
  p.act('returnItem'); assert.equal(p.state.revision, revision);
  p.act('close'); p.room('materiais'); p.collect('flu');
  assert.equal(p.state.inventorySlots[0], 'flu');
});

test('clique na bandeja abre mochila com destino; Usar transfere uma única vez', () => {
 const p = play(); p.fetchItems(); const revision = p.state.revision;
 p.act('target',{target:'today'}); assert.equal(p.state.modal.kind,'inventory'); assert.equal(p.state.modal.target,'today');
 p.act('inventoryItem',{id:'flu'}); assert.equal(p.state.locations.flu,'inventory');
 p.act('use'); p.act('use'); assert.equal(p.state.locations.flu,'today'); assert.equal(p.state.revision,revision+1); assert.equal(p.state.modal,null);
 p.act('target',{target:'next'}); p.act('inventoryItem',{id:'polio'}); p.act('close');
 assert.equal(p.state.locations.polio,'inventory');
 p.act('open',{kind:'inventory'}); p.act('inventoryItem',{id:'polio'}); p.act('use');
 assert.equal(p.state.locations.polio,'inventory'); assert.equal(p.state.selected,'polio');
 p.act('target',{target:'today'}); assert.equal(p.state.locations.polio,'today');
});

for (let mask=0;mask<16;mask++) {
 test(`conferência das quatro proteções: distribuição ${mask.toString(2).padStart(4,'0')}`,()=>{
  const p=play(); p.fetchItems();
  const ids=activeTask(p.state,data).items;
  ids.forEach((id,i)=>p.use(id,mask & (1<<i) ? 'next':'today'));
  p.check();
  const expected=mask===4 || mask===8;
  assert.equal(isApproved(p.state),expected); assert.equal(p.state.result.ok,expected);
 });
}

for(const today of ['fa','measles']) {
 test(`plano com ${today} hoje entrega as quatro proteções e encerra uma única vez`,()=>{
  const p=play(); p.arrange(today); p.act('deliver'); assert.equal(p.state.stage,'free');
  p.check(); assert.equal(isApproved(p.state),true);
  p.act('deliver'); p.act('deliver'); assert.equal(p.state.deliveries.length,1);
  assert.equal(p.state.summary.length,4); assert.equal(p.state.round,1);
  assert.ok(activeTask(p.state,data).items.every(id=>p.state.locations[id]==='delivered'));
  p.advance(); assert.equal(p.state.screen,'end');
 });
}

test('caderno, páginas, inspeção e circulação preservam aprovação; mudanças a invalidam',()=>{
 const p=play(); p.arrange(); p.check(); const revision=p.state.revision;
 for(const room of ['atendimento','materiais']) {
  p.room(room); p.act('open',{kind:'book'}); p.act('bookPage',{page:1}); p.act('bookPage',{page:99});
  assert.equal(p.state.modal.page,1); p.act('close'); p.act('open',{kind:'book'}); assert.equal(p.state.modal.page,1); p.act('close');
 }
 p.room('atendimento'); p.act('inspect',{id:'card'}); p.act('close');
 assert.equal(p.state.revision,revision); assert.equal(isApproved(p.state),true);
 p.act('select',{id:'flu'}); p.act('target',{target:'next'}); assert.equal(isApproved(p.state),false);
 p.act('select',{id:'flu'}); p.act('target',{target:'today'}); p.act('deliver'); assert.equal(p.state.stage,'free');
 p.check(); assert.equal(isApproved(p.state),true);
});

test('conferência detecta frasco ausente, localização e opções erradas',()=>{
 const p=play(); p.check(); assert.equal(p.state.result.message,data.messages.empty);
 p.fetchItems(); p.use('flu','today'); p.check(); assert.match(p.state.result.message,/Poliomielite/); assert.match(p.state.result.message,/mochila/);
 p.act('open',{kind:'inventory'}); p.act('inventoryItem',{id:'polio'}); p.act('use'); p.room('materiais');
 p.act('open',{kind:'inventory'}); p.act('inventoryItem',{id:'polio'}); p.act('use'); p.act('target',{target:'source:slot3'});
 p.collect('hb'); p.room('atendimento'); p.check(); assert.match(p.state.result.message,/sala de materiais/);
 p.use('hb','next'); p.check(); assert.deepEqual(p.state.result.wrongItems,['hb']); assert.equal(isApproved(p.state),false);
});

test('mochila cheia, recuperação e devolução preservam os seis objetos',()=>{
 const p=play(); p.fetchItems(); assert.equal(inventory(p.state).length,4);
 p.room('materiais'); p.collect('hb'); assert.equal(p.state.locations.hb,'source'); p.act('close'); p.room('atendimento');
 p.use('flu','today'); p.act('select',{id:'flu'}); p.act('collect',{id:'flu'}); assert.equal(inventory(p.state).length,4);
 p.room('materiais'); p.act('open',{kind:'inventory'}); p.act('inventoryItem',{id:'flu'}); p.act('use');
 p.act('target',{target:'source:slot2'}); assert.equal(p.state.locations.flu,'inventory');
 p.act('target',{target:'source:slot1'}); assert.equal(p.state.locations.flu,'source');
 p.collect('flu'); p.act('collect',{id:'flu'}); assert.equal(inventory(p.state).length,4);
});

test('reentrada limpa o plano e a mochila',()=>{
 const p=play(); p.arrange(); p.check(); p.act('map'); p.act('start',{phase:3});
 assert.deepEqual(p.state.locations,initialState(3,data).locations); assert.deepEqual(p.state.deliveries,[]); assert.deepEqual(inventory(p.state),[]);
});

test('ações aleatórias preservam localização, capacidades, aprovação e serialização',()=>{
 const p=play();
 const actions=[{type:'room',room:'materiais'},{type:'room',room:'atendimento'},{type:'cancel'},{type:'check'},{type:'deliver'},
 {type:'open',kind:'inventory'},{type:'open',kind:'book'},{type:'bookPage',page:1},{type:'close'},{type:'use'},
 ...Object.keys(data.items).flatMap(id=>[{type:'inspect',id},{type:'collect',id},{type:'select',id},{type:'inventoryItem',id}]),
 ...['today','next','source:slot1','source:slot2','board'].map(target=>({type:'target',target}))];
 let seed=19;
 for(let i=0;i<4000;i++) {
  seed=(seed*1664525+1013904223)>>>0; const action=actions[seed%actions.length]; p.act(action.type,action); p.advance();
  assert.equal(Object.keys(p.state.locations).length,6); assert.ok(inventory(p.state).length<=4);
  for(const tray of ['today','next']) assert.ok(Object.values(p.state.locations).filter(place=>place===tray).length<=data.trayCapacity);
  assert.equal(p.state.inventorySlots.length,4);
    assert.equal(new Set(inventory(p.state)).size,inventory(p.state).length);
    assert.deepEqual([...inventory(p.state)].sort(),Object.keys(p.state.locations).filter(id=>p.state.locations[id]==='inventory').sort());
    assert.deepEqual(JSON.parse(JSON.stringify(p.state)),p.state);
  if(isApproved(p.state)) assert.equal(checkTask(p.state,data).ok,true);
 }
});

test('bandeja com três posições recusa o quarto frasco sem perder o item',()=>{
 const p=play(); p.fetchItems(); for(const id of ['flu','polio','measles']) p.use(id,'today');
 p.use('fa','today');
 assert.equal(p.state.locations.fa,'inventory'); assert.equal(p.state.message,data.messages.trayFull);
 assert.equal(Object.values(p.state.locations).filter(place=>place==='today').length,3);
 p.act('target',{target:'next'}); p.check(); assert.equal(isApproved(p.state),true);
});

test('conferência aprovada permite entregar diretamente pela janela uma única vez',()=>{
 const p=play(); p.arrange(); p.act('select',{id:'flu'}); p.act('check');
 assert.equal(p.state.modal.kind,'check'); assert.equal(p.state.result.ok,true);
 p.act('deliver'); p.act('deliver');
 assert.equal(p.state.modal,null); assert.equal(p.state.deliveries.length,1); p.advance();
 assert.equal(p.state.screen,'end');
});

test('resultado errado ou antigo não permite entrega pela janela',()=>{
 const p=play(); p.arrange(); p.act('check'); p.act('close');
 p.act('select',{id:'flu'}); p.act('target',{target:'next'});
 p.act('open',{kind:'check'}); p.act('deliver');
 assert.equal(p.state.deliveries.length,0); assert.equal(p.state.stage,'free'); p.act('close');
 p.act('check'); p.act('deliver'); assert.equal(p.state.deliveries.length,0);
});

test('mochila preserva a ordem de coleta e preenche o primeiro espaço livre',()=>{
 const p=play(); p.room('materiais'); for(const id of ['fa','flu','polio'])p.collect(id);
 assert.deepEqual(p.state.inventorySlots,['fa','flu','polio',null]);
 p.room('atendimento'); p.use('fa','today');
 assert.deepEqual(p.state.inventorySlots,[null,'flu','polio',null]);
 p.room('materiais'); p.collect('hb');
 assert.deepEqual(p.state.inventorySlots,['hb','flu','polio',null]);
 p.room('atendimento'); p.act('select',{id:'fa'}); p.act('collect',{id:'fa'});
 assert.deepEqual(p.state.inventorySlots,['hb','flu','polio','fa']);
 p.room('materiais'); p.collect('varicella');
 assert.equal(p.state.locations.varicella,'source');
 assert.deepEqual(p.state.inventorySlots,['hb','flu','polio','fa']);
 p.act('close'); p.act('map'); p.act('start',{phase:3});
 assert.deepEqual(p.state.inventorySlots,[null,null,null,null]);
});
