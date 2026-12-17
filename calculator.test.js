'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {calculate, MAX} = require('./calculator.js');
const input = {dailyDemand: 12, leadDays: 5, bufferDays: 3, reviewDays: 7, onHand: 40, onOrder: 24, committed: 10, packSize: 12};

test('loaded example calculates each intermediate and rounds to a whole pack', () => {
  assert.deepEqual(calculate(input), {
    leadDemand: 60, safetyStock: 36, inventoryPosition: 54,
    targetStock: 180, shortfall: 126, packs: 11, suggestedOrder: 132
  });
});
test('an exact pack multiple is not rounded up again', () => {
  assert.equal(calculate({...input, onHand: 46}).suggestedOrder, 120);
});
test('position exactly at or above the target requires no stock', () => {
  for (const onHand of [166, 200]) assert.equal(calculate({...input, onHand}).suggestedOrder, 0);
});
test('negative inventory position is preserved and replenished', () => {
  const got = calculate({dailyDemand:4, leadDays:3, bufferDays:2, reviewDays:7, onHand:3, onOrder:0, committed:10, packSize:6});
  assert.equal(got.inventoryPosition, -7);
  assert.equal(got.suggestedOrder, 60);
});
test('zero demand with no backorders is valid', () => {
  assert.equal(calculate({...input, dailyDemand: 0}).suggestedOrder, 0);
});
test('one-unit packs preserve exact unrounded shortfall', () => {
  assert.equal(calculate({...input, packSize: 1}).suggestedOrder, 126);
});
test('range edges keep all computed values exact', () => {
  const got = calculate({dailyDemand: MAX, leadDays: MAX, bufferDays: MAX, reviewDays: MAX, onHand: 0, onOrder: 0, committed: MAX, packSize: MAX});
  assert.equal(got.suggestedOrder, 3_000_001_000_000);
  for (const result of Object.values(got)) assert(Number.isSafeInteger(result));
});
test('rejects invalid values without coercing them', () => {
  for (const patch of [{packSize:0}, {reviewDays:0}, {committed:-1}, {leadDays:undefined}, {bufferDays:Infinity}, {dailyDemand:2.5}, {dailyDemand:'12'}, {onOrder:MAX+1}]) {
    assert.throws(() => calculate({...input, ...patch}), RangeError);
  }
});
