import { useEffect, useState } from "react";
import {
  ArrowRight,
  Sun,
  Zap,
  Home,
  Wallet,
  RotateCcw,
  LogOut,
  CheckCircle2,
  ArrowRightLeft,
} from "lucide-react";
import type { Market } from "@shared/market";
import "./exchange.css";

export default function App() {
  const [s, set] = useState<Market | null>(null);
  const [busy, wait] = useState(true),
    [error, warn] = useState("");
  const [role, switchTo] = useState("Seller");
  const [units, count] = useState(4),
    [rate, price] = useState(5);
  const [receipt, show] = useState(false);
  const seller = role === "Seller";
  async function send(action?: string, fields = {}) {
    wait(true);
    warn("");
    try {
      const r = await fetch(
        "/api/demo",
        action
          ? {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action, version: s?.version, ...fields }),
            }
          : {},
      );
      const data = await r.json();
      if (!r.ok) {
        if (r.status === 401) set(null);
        if (data.state) {
          set(data.state);
          show(false);
        }
        if (action) warn(data.message);
        return;
      }
      set(data);
      show(action === "buy");
      if (action === "reset" || action === "login") {
        switchTo("Seller");
        count(4);
        price(5);
      }
      if (action === "buy" && data.offer) count(data.offer.units);
      if (action === "list") count(data.offer.units);
    } catch {
      warn("Connection interrupted. Refresh to check the latest trade.");
    } finally {
      wait(false);
    }
  }
  useEffect(() => {
    send();
  }, []);
  function change(next: string) {
    switchTo(next);
    show(false);
    warn("");
    if (s)
      count(next === "Buyer" ? (s.offer?.units ?? 1) : Math.min(4, s.surplus));
  }
  const offer = s?.offer;
  const cost = units * (seller ? rate : (offer?.rate ?? 0));
  const last = s?.receipts[0];
  const alert = error && <p role="alert">{error}</p>;
  return (
    <div className="exchange">
      <header>
        <strong>
          <i>
            <Zap fill="currentColor" />
          </i>
          EnergyNexus
        </strong>
        <small>Concept demo</small>
        {s && (
          <>
            <button
              disabled={busy}
              onClick={() =>
                confirm("Clear all trades and restore both wallets?") &&
                send("reset")
              }
            >
              <RotateCcw /> Reset
            </button>
            <button disabled={busy} onClick={() => send("logout")}>
              <LogOut /> Log out
            </button>
          </>
        )}
      </header>
      {!s ? (
        <main className="welcome">
          <section className="photo">
            <small>Peer-to-peer solar exchange</small>
            <h1>
              Share sunshine
              <br />
              with the house
              <br />
              next door.
            </h1>
            <p>
              Turn rooftop surplus into a neighbourhood offer. Follow the energy
              credits one way and the tokens back.
            </p>
          </section>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send("login", Object.fromEntries(new FormData(e.currentTarget)));
            }}
          >
            <Sun size={40} color="#bf7000" />
            <h2>Try a solar trade</h2>
            <p>
              One demo login lets you play both sides of a trade between two
              homes in Jaipur.
            </p>
            <label>
              Demo email
              <input
                required
                type="email"
                name="email"
                defaultValue="demo@energynexus.in"
              />
            </label>
            <label>
              Demo password
              <input
                required
                type="password"
                name="password"
                defaultValue="solar12"
              />
            </label>
            {alert}
            <button className="primary" disabled={busy}>
              Log in to demo <ArrowRight />
            </button>
            <p>
              Credentials are prefilled. Each login starts a fresh simulation.
            </p>
          </form>
        </main>
      ) : (
        <main>
          <div className="heading">
            <div>
              <b>JAIPUR · VAISHALI NAGAR</b>
              <h2>Neighbourhood exchange</h2>
            </div>
            <nav>
              {["Seller", "Buyer"].map((x) => (
                <button
                  key={x}
                  disabled={busy}
                  aria-pressed={x === role}
                  onClick={() => change(x)}
                >
                  {x === "Seller" ? "Asha · Seller" : "Kabir · Buyer"}
                </button>
              ))}
            </nav>
          </div>
          <div className="grid">
            <section className="photo">
              <small>Sample meter · 12–3 pm</small>
              <h3>Asha’s solar rooftop</h3>
              <div className="meters">
                <span>
                  <Sun /> Generated<strong>18 kWh</strong>
                </span>
                <span>
                  <Home /> Home use<strong>6 kWh</strong>
                </span>
                <span>
                  <Zap /> Unsold<strong>{s.surplus} kWh</strong>
                </span>
              </div>
              <div className="bar">
                <div style={{ width: "33.333%" }} />
                <div style={{ width: (s.purchased / 18) * 100 + "%" }} />
              </div>
              <aside>
                {s.purchased} kWh sold · {offer?.units ?? 0} listed ·{" "}
                {s.surplus - (offer?.units ?? 0)} available to list
              </aside>
            </section>
            <section className="trade">
              <b>
                {seller ? "01 / SELLER" : "02 / BUYER"} ·{" "}
                {seller ? "ASHA" : "KABIR"}
              </b>
              {receipt && last ? (
                <>
                  <h3>
                    <CheckCircle2 /> Trade complete
                  </h3>
                  <p>
                    Asha sent {last.units} kWh in solar credits to Kabir. Kabir
                    paid {last.total} tokens to Asha.
                  </p>
                  <p>Receipt #{last.id.slice(0, 8)} · Recorded below</p>
                  <button className="primary" onClick={() => change("Seller")}>
                    View seller balance <ArrowRight />
                  </button>
                </>
              ) : seller && offer ? (
                <>
                  <h3>Offer published</h3>
                  <p>
                    {offer.units} kWh listed at {offer.rate} tokens/kWh. Asha
                    earns tokens when Kabir accepts the offer.
                  </p>
                  <button
                    className="primary"
                    disabled={busy}
                    onClick={() => change("Buyer")}
                  >
                    Continue as Kabir <ArrowRight />
                  </button>
                  <button disabled={busy} onClick={() => send("cancel")}>
                    Cancel remaining offer
                  </button>
                </>
              ) : (!seller && !offer) || !s.surplus ? (
                <>
                  <h3>{s.surplus ? "No open offer" : "All surplus traded"}</h3>
                  <p>
                    {s.surplus
                      ? "Switch to Asha to list solar credits."
                      : "Reset the simulation to trade again."}
                  </p>
                  {!!s.surplus && (
                    <button onClick={() => change("Seller")}>
                      Switch to seller <ArrowRight />
                    </button>
                  )}
                </>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    seller
                      ? send("list", { units, rate })
                      : send("buy", { units });
                  }}
                >
                  <h3>{seller ? "List solar surplus" : "Buy from Asha"}</h3>
                  <div className="fields">
                    <label>
                      Quantity (kWh)
                      <input
                        type="number"
                        min="1"
                        max={seller ? s.surplus : offer?.units}
                        required
                        value={units || ""}
                        onChange={(e) => count(+e.target.value)}
                      />
                    </label>
                    <label>
                      Tokens / kWh
                      <input
                        type="number"
                        required
                        min="1"
                        max="10"
                        readOnly={!seller}
                        value={(seller ? rate : offer?.rate) || ""}
                        onChange={(e) => price(+e.target.value)}
                      />
                    </label>
                  </div>
                  <p>
                    {seller
                      ? "Set a rate of 1–10 tokens per kWh."
                      : offer?.units +
                        " kWh offered · " +
                        s.buyer +
                        " tokens in wallet"}
                  </p>
                  <button className="primary" disabled={busy}>
                    {seller
                      ? "Publish offer · " + cost + " tokens"
                      : "Confirm purchase · " + cost + " tokens"}{" "}
                    <ArrowRight />
                  </button>
                </form>
              )}
              {alert}
            </section>
            <section className="wallets">
              <div>
                <Wallet /> Asha · Seller<strong>{s.seller} tokens</strong>
              </div>
              <ArrowRightLeft />
              <div>
                <Wallet /> Kabir · Buyer<strong>{s.buyer} tokens</strong>
              </div>
            </section>
            <section className="history">
              <b>ENERGY PASSBOOK · {s.receipts.length}</b>
              {!last ? (
                <p>Confirmed trades will appear here.</p>
              ) : (
                s.receipts.map((r) => (
                  <article key={r.id}>
                    <strong>
                      {r.units} kWh × {r.rate} = {r.total} tokens
                    </strong>
                    <aside>
                      #{r.id.slice(0, 8)} ·{" "}
                      {new Date(r.time).toLocaleTimeString()} · Kabir paid Asha
                    </aside>
                  </article>
                ))
              )}
            </section>
          </div>
        </main>
      )}
      <footer>
        Simulation only · 1 solar credit represents 1 kWh · Tokens have no cash
        value · No electricity is delivered
      </footer>
    </div>
  );
}
