import { cards, statuses } from './data.js';

const board = document.querySelector('#board');

function createCard(card) {
  const el = document.createElement('article');
  el.className = 'card';

  el.innerHTML = `
    <div class="card-head">
      <span class="card-id">${card.id}</span>
      <h3 class="card-title">${card.title}</h3>
    </div>
    <div class="card-meta">
      <span>负责人：${card.owner}</span>
      <span>截止：${card.due ?? '未设置'}</span>
    </div>
  `;

  return el;
}

function render() {
  statuses.forEach((status) => {
    const column = document.createElement('section');
    column.className = 'column';
    column.innerHTML = `<h2 class="column-title">${status}</h2>`;

    const list = document.createElement('div');
    list.className = 'card-list';

    cards
      .filter((card) => card.status === status)
      .forEach((card) => list.appendChild(createCard(card)));

    column.appendChild(list);
    board.appendChild(column);
  });
}

render();
