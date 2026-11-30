import { initialState, reduce } from './game.js';
import { createView } from './ui.js';

const root = document.querySelector('#app');
let state = initialState();
let testTimer;

try {
  const response = await fetch(new URL('../data/fase1.json', import.meta.url));
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  const view = createView(root, data, dispatch);

  function dispatch(action) {
    state = reduce(state, action, data);
    view.render(state);
    clearTimeout(testTimer);
    if (state.pendingTest) {
      const { id } = state.pendingTest;
      const run = state.run;
      testTimer = setTimeout(() => dispatch({ type: 'finishTest', id, run }), 550);
    }
  }

  // Images are cached before entering the scene; gameplay needs no remote service.
  Object.values(data.assets).forEach(path => { const image = new Image(); image.src = path; });
  view.render(state);
} catch (error) {
  console.error('Falha ao abrir o laboratório:', error);
  root.innerHTML = '<section class="load-error"><h1>O laboratório não abriu</h1><p>Execute com um servidor HTTP local e recarregue a página.</p><button type="button">Tentar novamente</button></section>';
  root.querySelector('button').addEventListener('click', () => window.location.reload());
}
