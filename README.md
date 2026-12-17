# Restock Calculator

**[Try the live demo](https://moyo2.github.io/restock-calculator/)**

A static, offline-friendly stock planning calculator. Open `index.html` from this folder, or serve the folder with any static web server. Keep the HTML, CSS and two JavaScript files together. No packages, account, build, data upload, analytics, or persistent storage are required.

## What the results mean

Inputs are whole numbers from 0 to 1,000,000, except pack size and days until the next stock review (1 to 1,000,000). Keep units and day definitions consistent for a single item.

1. **Lead-time demand:** daily demand × lead time.
2. **Safety stock:** daily demand × buffer days. This is a simple planning buffer, not a service-level forecast.
3. **Inventory position:** on hand + qualifying, confirmed inbound − commitments; backorders can make the result negative.
4. **Stock target:** lead-time demand + safety stock + demand during the review period.
5. **Suggested order:** the positive shortfall from the target rounded up to a whole supplier pack. There is no separate reorder-point trigger: this is an order-up-to calculation for use at each planned review.

Exclude late or unconfirmed inbound quantities; do not subtract commitments twice. Check unreliable lead times, seasonal demand, supplier minimums, cash and storage constraints independently.

## Examples

| Daily / lead / buffer / review | On hand / inbound / committed | Pack size | Position | Target | Order |
| --- | --- | ---: | ---: | ---: | ---: |
| 12 / 5 / 3 / 7 | 40 / 24 / 10 | 12 | 54 | 180 | 132 units (11 packs) |
| 4 / 3 / 2 / 7 | 55 / 0 / 1 | 6 | 54 | 48 | 0 units |
| 4 / 3 / 2 / 7 | 3 / 0 / 10 | 6 | −7 | 48 | 60 units (10 packs) |

The first row is the preloaded demo. It shows lead-time demand 60, safety stock 36 and shortfall 126; 126 rounds up to 132.

## Run tests

Run `node --test calculator.test.js` in this folder, using Node 20 or newer. The browser itself does not require Node.

License: MIT.
