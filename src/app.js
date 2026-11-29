import { cards, statuses } from './data.js';
import { calcOverdueDays } from './overdue.js';

const board = document.querySelector('#board');

function createCard(card, today) {
  const el = document.createElement('article');
  const overdueDays = calcOverdueDays(card, today);

  el.className = overdueDays > 0 ? 'card card--overdue' : 'card';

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

  if (overdueDays > 0) {
    const badge = document.createElement('span');
    badge.className = 'card-badge';
    badge.textContent = `逾期 ${overdueDays} 天`;
    el.appendChild(badge);
  }

  return el;
}

function render() {
  // 所有卡片共用同一个「今天」，避免跨零点时前后不一致
  const today = new Date();

  statuses.forEach((status) => {
    const column = document.createElement('section');
    column.className = 'column';
    column.innerHTML = `<h2 class="column-title">${status}</h2>`;

    const list = document.createElement('div');
    list.className = 'card-list';

    cards
      .filter((card) => card.status === status)
      .forEach((card) => list.appendChild(createCard(card, today)));

    column.appendChild(list);
    board.appendChild(column);
  });
}

render();
