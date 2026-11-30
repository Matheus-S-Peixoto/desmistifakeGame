import { initialState, reduce } from './game.js';
import { createView } from './ui.js';

const root = document.querySelector('#app');
let state = initialState();
let testTimer;

try {
  const [phase1, phase3] = await Promise.all([1, 3].map(async phase => {
    const response = await fetch(new URL(`../data/fase${phase}.json`, import.meta.url));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }));
  const catalogue = { 1: phase1, 3: { ...phase1, ...phase3,
    ui: { ...phase1.ui, ...phase3.ui }, messages: { ...phase1.messages, ...phase3.messages } } };
  const view = createView(root, catalogue, dispatch);
  const preloaded = new Set();
  function preload(phase) {
    if (preloaded.has(phase)) return;
    preloaded.add(phase);
    Object.values(catalogue[phase].assets).forEach(path => { const image = new Image(); image.src = path; });
  }

  function dispatch(action) {
    const phase = action.type === 'start' ? action.phase ?? 1 : state.phase;
    state = reduce(state, action, catalogue[phase]);
    if (action.type === 'start') preload(phase);
    view.render(state);
    clearTimeout(testTimer);
    if (state.pendingTest) {
      const { id } = state.pendingTest;
      const run = state.run;
      testTimer = setTimeout(() => dispatch({ type: 'finishTest', id, run }), 550);
    }
  }

  // Images are cached before entering the scene; gameplay needs no remote service.
  preload(1);
  view.render(state);
} catch (error) {
  console.error('Falha ao abrir o laboratório:', error);
  root.innerHTML = '<section class="load-error"><h1>O laboratório não abriu</h1><p>Execute com um servidor HTTP local e recarregue a página.</p><button type="button">Tentar novamente</button></section>';
  root.querySelector('button').addEventListener('click', () => window.location.reload());
}
