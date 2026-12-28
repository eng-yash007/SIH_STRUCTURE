export type DemoTradeType = "buy" | "sell";

export interface DemoTransaction {
  id: string;
  type: DemoTradeType;
  amount: number;
  pricePerUnit: number;
  totalValue: number;
  timestamp: string;
  status: "completed";
  hash: string;
  counterparty: string;
  carbonKg: number;
  tokenDelta: number;
  balanceAfter: number;
}

const key = () => {
  const user = JSON.parse(localStorage.getItem("energynexus-user") || "null");
  return "enx-ledger-v2:" + (user?.id || "guest");
};
export const getDemoTransactions = (): DemoTransaction[] =>
  JSON.parse(localStorage.getItem(key()) || "[]");
export const getDemoTokenBalance = () =>
  getDemoTransactions()[0]?.balanceAfter ?? 1000;
export function getMeter() {
  const sales = getDemoTransactions().filter((t) => t.type === "sell");
  const sold = sales.reduce((sum, t) => sum + Math.round(t.amount * 10), 0);
  const earnings = sales.reduce(
    (sum, t) => sum + Math.round(t.tokenDelta * 100),
    0,
  );
  return {
    generation: 24.5,
    consumption: 6.3,
    surplus: (182 - sold) / 10,
    sold: sold / 10,
    todayEarnings: earnings / 100,
    todayCarbonOffset: sold / 20,
    currentPrice: 4.25,
  };
}

export const recordDemoTransaction = (
  type: DemoTradeType,
  amount: number,
  pricePerUnit: number,
  counterparty: string,
  settlementValue: number,
): DemoTransaction => {
  if (
    !Number.isFinite(amount) ||
    amount <= 0 ||
    !Number.isFinite(pricePerUnit) ||
    pricePerUnit <= 0
  ) {
    throw new Error("Enter a valid positive energy amount and price.");
  }
  if (!Number.isFinite(settlementValue) || settlementValue <= 0) {
    throw new Error("The calculated settlement amount is invalid.");
  }

  if (amount > 1000 || !Number.isInteger(amount * 10))
    throw new Error("Use 0.1 kWh steps up to 1000 kWh.");
  if (type === "sell" && amount > getMeter().surplus)
    throw new Error("Insufficient surplus. Check the meter.");
  const balance = getDemoTokenBalance();
  const tokenDelta = Number(
    (type === "buy" ? -settlementValue : settlementValue).toFixed(2),
  );
  if (balance + tokenDelta < 0) {
    throw new Error(
      `Not enough demo tokens. Available: ${balance.toFixed(2)} ENX.`,
    );
  }
  const balanceAfter = Number((balance + tokenDelta).toFixed(2));
  const id = `EXN-${crypto.randomUUID().slice(0, 8)}`;
  const payload = `${id}:${type}:${amount}:${pricePerUnit}:${Date.now()}`;
  const hashSeed = Array.from(payload).reduce(
    (hash, character) => ((hash << 5) - hash + character.charCodeAt(0)) | 0,
    0,
  );

  const transaction: DemoTransaction = {
    id,
    type,
    amount,
    pricePerUnit,
    totalValue: Number((amount * pricePerUnit).toFixed(2)),
    timestamp: new Date().toISOString(),
    status: "completed",
    hash: `0x${Math.abs(hashSeed).toString(16).padStart(16, "0")}`,
    counterparty,
    carbonKg: Number((amount * 0.5).toFixed(2)),
    tokenDelta,
    balanceAfter,
  };

  const transactions = [transaction, ...getDemoTransactions()];
  localStorage.setItem(key(), JSON.stringify(transactions));
  window.dispatchEvent(new Event("enx-trade"));
  return transaction;
};

export const resetDemoTransactions = () => {
  localStorage.removeItem("enx-ledger-v2:demo-prosumer-001");
  window.dispatchEvent(new Event("enx-trade"));
};
