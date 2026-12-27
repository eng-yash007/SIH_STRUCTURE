import test from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { registerRoutes } from "./routes";

test("demo wallets, inventory and receipts stay consistent", async (t) => {
  const app = express();
  app.use(express.json());
  const server = await registerRoutes(app);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  const address = server.address();
  assert(address && typeof address !== "string");
  const url = "http://127.0.0.1:" + address.port + "/api/demo";
  let cookie = "";
  async function call(body?: object, status = 200) {
    const r = await fetch(url, {
      method: body ? "POST" : "GET",
      headers: { cookie, "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    assert.equal(r.status, status);
    cookie = r.headers.get("set-cookie")?.split(";")[0] ?? cookie;
    return r.json();
  }
  await call(undefined, 401);
  const login = {
    action: "login",
    email: "demo@energynexus.in",
    password: "solar12",
  };
  await call({ ...login, password: "wrong" }, 401);
  await call(login);
  const list = { action: "list", units: 12, rate: 5, version: 0 };
  await call({ ...list, units: 13 }, 400);
  await call({ ...list, units: -1 }, 400);
  await call({ ...list, rate: 0 }, 400);
  await call(list);
  const buy = { action: "buy", units: 4, version: 1 };
  await call({ ...buy, units: 12 }, 400);
  const s = await call(buy);
  assert.deepEqual(
    [
      s.surplus,
      s.offer.units,
      s.seller,
      s.buyer,
      s.purchased,
      s.receipts[0].total,
    ],
    [8, 8, 20, 30, 4, 20],
  );
  await call(buy, 409);
  assert.deepEqual(await call(), s);
  const first = cookie;
  cookie = "";
  assert.equal((await call(login)).receipts.length, 0);
  cookie = first;
  assert.equal((await call({ action: "cancel", version: 2 })).offer, null);
  assert.equal((await call({ action: "reset", version: 3 })).buyer, 50);
  await call({ action: "logout" });
  await call(undefined, 401);
});
