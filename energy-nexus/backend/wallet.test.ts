import test from "node:test";
import assert from "node:assert/strict";
import {
  getMeter,
  getDemoTokenBalance,
  recordDemoTransaction,
  resetDemoTransactions,
  getDemoTransactions,
} from "../frontend/src/services/demoTransactionService.ts";

test("demo receipts preserve inventory and net tokens", () => {
  const data = new Map<string, string>();
  Object.defineProperty(globalThis, "localStorage", {
    value: {
      getItem: (key: string) => data.get(key) ?? null,
      setItem: (key: string, value: string) => data.set(key, value),
      removeItem: (key: string) => data.delete(key),
    },
  });
  Object.defineProperty(globalThis, "window", { value: new EventTarget() });
  localStorage.setItem(
    "energynexus-user",
    JSON.stringify({ id: "demo-prosumer-001" }),
  );
  assert.equal(getMeter().surplus, 18.2);
  recordDemoTransaction("sell", 5, 4.25, "Marketplace", 19.13);
  assert.equal(getMeter().surplus, 13.2);
  assert.throws(() =>
    recordDemoTransaction("sell", 14, 4.25, "Marketplace", 53.55),
  );
  assert.throws(() =>
    recordDemoTransaction("buy", 500, 4.25, "Producer", 2550),
  );
  recordDemoTransaction("buy", 2, 4.25, "Producer", 10.2);
  assert.equal(getDemoTokenBalance(), 1008.93);
  assert.equal(getDemoTransactions().length, 2);
  resetDemoTransactions();
  assert.equal(getDemoTokenBalance(), 1000);
  assert.equal(getMeter().surplus, 18.2);
});
