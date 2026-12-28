import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff, Wallet as Icon } from "lucide-react";
import {
  getDemoTransactions,
  getDemoTokenBalance,
  getMeter,
} from "@/services/demoTransactionService";
import { useAuth } from "@/contexts/AuthContext";

export default function Wallet() {
  const [visible, toggle] = useState(true);
  const { demoLogin, state } = useAuth();
  const rows = getDemoTransactions();
  const net = (type: string) =>
    rows
      .filter((r) => r.type === type)
      .reduce((v, r) => v + Math.abs(r.tokenDelta), 0);
  return (
    <div className="mx-auto max-w-5xl py-5 px-2 sm:px-5 space-y-6">
      <h1 className="text-3xl font-bold">Wallet</h1>
      <section className="rounded-3xl bg-gradient-to-br from-emerald-800 to-teal-950 text-white p-6 sm:p-9 shadow-lg">
        <div className="flex gap-2 items-center">
          <Icon /> Demo token balance
          <button
            aria-label="Toggle balance"
            className="ml-auto p-2"
            onClick={() => toggle(!visible)}
          >
            {visible ? <Eye /> : <EyeOff />}
          </button>
        </div>
        <strong className="block text-3xl sm:text-5xl my-4">
          {visible ? getDemoTokenBalance().toFixed(2) : "••••"} ENX
        </strong>
        <p className="text-emerald-100">
          1 ENX represents ₹1 in this simulation. No funds or electricity are
          transferred.
        </p>
        <div className="flex flex-wrap gap-3 mt-6">
          <Link
            to="/app/sell-energy"
            className="bg-amber-300 text-emerald-950 font-semibold rounded-xl p-3"
          >
            Sell surplus
          </Link>
          <Link
            to="/app/buy-energy"
            className="bg-white text-emerald-950 font-semibold rounded-xl p-3"
          >
            Buy solar
          </Link>
        </div>
      </section>
      <div className="grid sm:grid-cols-3 gap-3">
        {[
          ["Earned", net("sell").toFixed(2) + " ENX"],
          ["Spent", net("buy").toFixed(2) + " ENX"],
          ["Remaining surplus", getMeter().surplus + " kWh"],
        ].map(([label, value]) => (
          <div key={label} className="card p-4">
            {label}
            <strong className="block text-xl">{value}</strong>
          </div>
        ))}
      </div>
      <section className="card p-5">
        <div className="flex flex-wrap gap-3 justify-between items-center">
          <h2 className="text-xl font-bold">Transaction receipts</h2>
          <Link className="underline" to="/app/blockchain-transparency-hub">
            Search ledger →
          </Link>
        </div>
        {!rows.length && (
          <p className="mt-5">
            Your wallet starts with 1,000 ENX. Sell 5 kWh to see your first
            receipt.
          </p>
        )}
        {rows.map((r) => (
          <article
            key={r.id}
            className="flex flex-wrap gap-4 justify-between border-t mt-5 pt-5"
          >
            <div>
              <strong>
                {r.type === "sell" ? "Sold to" : "Bought from"} {r.counterparty}
              </strong>
              <p>
                {r.amount} kWh × {r.pricePerUnit.toFixed(2)} ENX · Fees &amp;
                tax {Math.abs(r.totalValue - Math.abs(r.tokenDelta)).toFixed(2)}{" "}
                ENX
              </p>
              <small>
                {r.id} · {new Date(r.timestamp).toLocaleString("en-IN")}
              </small>
            </div>
            <div>
              <strong
                className={
                  r.type === "sell" ? "text-emerald-600" : "text-orange-600"
                }
              >
                {r.type === "sell" ? "+" : ""}
                {r.tokenDelta.toFixed(2)} ENX
              </strong>
              {visible && <p>Balance {r.balanceAfter.toFixed(2)}</p>}
            </div>
          </article>
        ))}
      </section>
      {state.user?.id === "demo-prosumer-001" && (
        <button
          className="underline p-2"
          onClick={() => {
            if (
              confirm("Clear demo receipts and restore 1,000 ENX and 18.2 kWh?")
            )
              demoLogin();
          }}
        >
          Reset demo wallet
        </button>
      )}
    </div>
  );
}
