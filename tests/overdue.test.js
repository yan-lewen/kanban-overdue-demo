// 自动化测试：把需求单 REQ-115 的验收标准逐条翻译成机器检查
// 运行方式：npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { cards } from '../src/data.js';
import { calcOverdueDays } from '../src/overdue.js';

// 固定「今天」为 2026-11-29，避免测试结果随真实日期变化
const TODAY = new Date(2026, 10, 29);

function daysFor(id) {
  const card = cards.find((c) => c.id === id);
  assert.ok(card, `测试数据里找不到 ${id}`);
  return calcOverdueDays(card, TODAY);
}

// 验收标准 1：截止 11-27，逾期 2 天
test('REQ-101 已过截止 2 天 → 返回 2', () => {
  assert.equal(daysFor('REQ-101'), 2);
});

// 验收标准 2：截止 11-26，逾期 3 天
test('BUG-207 已过截止 3 天 → 返回 3', () => {
  assert.equal(daysFor('BUG-207'), 3);
});

// 验收标准 3：今天到期不算逾期
test('REQ-104 截止日期就是今天 → 返回 0', () => {
  assert.equal(daysFor('REQ-104'), 0);
});

// 验收标准 4：没有截止日期不显示
test('REQ-110 没有截止日期 → 返回 0', () => {
  assert.equal(daysFor('REQ-110'), 0);
});

// 验收标准 5：还没到期不显示
test('REQ-102 截止日期在未来 → 返回 0', () => {
  assert.equal(daysFor('REQ-102'), 0);
});

// 验收标准 6：已完成的不显示
test('REQ-098 状态已完成 → 返回 0', () => {
  assert.equal(daysFor('REQ-098'), 0);
});
