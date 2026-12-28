import assert from "node:assert/strict";
import test from "node:test";
import { once } from "node:events";

process.env.NODE_ENV = "test";
const { app } = await import("./dist/server.js");

test("solar API checks auth, wallet and remaining energy before settlement", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => {
    server.close();
    server.closeAllConnections();
  });
  let token = "";
  async function call(path, status, body) {
    const response = await fetch(
      "http://127.0.0.1:" + server.address().port + "/api/" + path,
      {
        method: body ? "POST" : "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify(body),
      },
    );
    assert.equal(response.status, status);
    return response.json();
  }
  await call("wallet/balance", 401);
  token = (await call("auth/demo", 200, {})).token;
  await call("market/sell", 400, { energyKWh: 0.01 });
  await call("market/buy", 400, { energyKWh: 999 });
  const sale = await call("market/sell", 201, { energyKWh: 5 });
  assert.equal(sale.walletBalancePaise, 102125);
  await call("market/sell", 400, { energyKWh: 14 });
  assert.equal((await call("energy/current-data", 200)).surplus, 13.2);
  const buy = await call("market/buy", 201, { energyKWh: 2 });
  assert.notEqual(sale.transaction.id, buy.transaction.id);
  assert.equal((await call("wallet/balance", 200)).availablePaise, 101275);
  assert.equal((await call("market/orders", 200)).orders.length, 2);
});
