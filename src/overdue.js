// 算这张卡逾期了几天；没逾期返回 0
export function calcOverdueDays(card, today = new Date()) {
  const FINISHED = '已完成';

  if (!card.due || card.status === FINISHED) return 0;

  const dueDate = new Date(`${card.due}T00:00:00`);
  const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const days = Math.round((todayDate - dueDate) / 86400000);

  return days > 0 ? days : 0;
}
