(function (root) {
  'use strict';
  const MAX = 1_000_000;
  const fields = Object.freeze({
    dailyDemand: 'Daily demand', leadDays: 'Lead time', bufferDays: 'Safety buffer',
    reviewDays: 'Review period', onHand: 'On-hand stock', onOrder: 'Inbound stock',
    committed: 'Committed stock', packSize: 'Pack size'
  });

  function calculate(input) {
    for (const [key, label] of Object.entries(fields)) {
      const min = (key === 'packSize' || key === 'reviewDays') ? 1 : 0;
      const value = input[key];
      if (!Number.isSafeInteger(value) || value < min || value > MAX) {
        throw new RangeError(label + ' must be a whole number from ' + min + ' to 1,000,000.');
      }
    }
    const {dailyDemand, leadDays, bufferDays, reviewDays, onHand, onOrder, committed, packSize} = input;
    const leadDemand = dailyDemand * leadDays;
    const safetyStock = dailyDemand * bufferDays;
    const inventoryPosition = onHand + onOrder - committed;
    const targetStock = leadDemand + safetyStock + dailyDemand * reviewDays;
    const shortfall = Math.max(0, targetStock - inventoryPosition);
    // Bounded integer operands keep every intermediate far below MAX_SAFE_INTEGER.
    const packs = Math.floor((shortfall + packSize - 1) / packSize);
    return {leadDemand, safetyStock, inventoryPosition, targetStock, shortfall, packs, suggestedOrder: packs * packSize};
  }

  const api = Object.freeze({MAX, fields, calculate});
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.RestockCalculator = api;
})(globalThis);
