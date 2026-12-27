import type { Express } from "express";
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { fresh, type Market } from "../shared/market";

const command = z
  .object({
    version: z.number().int().nonnegative(),
    action: z.enum(["list", "buy", "cancel", "reset"]),
    units: z.number().int().min(1).max(12).optional(),
    rate: z.number().int().min(1).max(10).optional(),
  })
  .strict();

export async function registerRoutes(app: Express) {
  const sessions = new Map<string, { state: Market; expires: number }>();
  const lifetime = 3600000;
  app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (req.method === "POST" && !req.is("application/json"))
      return res.sendStatus(415);
    next();
  });
  app.all("/api/demo", (req, res) => {
    const id =
      req.headers.cookie?.match(/(?:^|; *)nexus=([a-f0-9-]{36})(?:;|$)/)?.[1] ||
      "";
    const session = sessions.get(id);
    const fail = (message: string, status = 400) =>
      res.status(status).json({ message });
    if (req.method === "POST" && req.body?.action === "login") {
      if (
        req.body.email !== "demo@energynexus.in" ||
        req.body.password !== "solar12"
      )
        return fail("Check the demo credentials.", 401);
      sessions.delete(id);
      for (const [key, value] of Array.from(sessions))
        if (value.expires <= Date.now()) sessions.delete(key);
      if (sessions.size >= 1000)
        return fail("Demo at capacity. Try later.", 503);
      const key = randomUUID(),
        state = fresh();
      sessions.set(key, { state, expires: Date.now() + lifetime });
      return res
        .cookie("nexus", key, {
          httpOnly: true,
          sameSite: "strict",
          secure: req.secure,
          maxAge: lifetime,
        })
        .json(state);
    }
    if (!session || session.expires <= Date.now())
      return fail("Sign in to start a new demo.", 401);
    const s = session.state;
    if (req.method === "GET") return res.json(s);
    if (req.method !== "POST") return res.sendStatus(405);
    if (req.body?.action === "logout") {
      sessions.delete(id);
      return res.clearCookie("nexus").json(null);
    }
    const input = command.safeParse(req.body);
    if (!input.success) return fail("Use whole units and a rate from 1 to 10.");
    const { action, version, units, rate } = input.data;
    if (version !== s.version)
      return res
        .status(409)
        .json({
          message: "Market updated. Review the latest figures.",
          state: s,
        });
    if (action === "reset") Object.assign(s, fresh(), { version: s.version });
    if (action === "list") {
      if (s.offer || !units || !rate || units > s.surplus)
        return fail("Check available surplus or cancel the open offer.");
      s.offer = { units, rate };
    }
    if (action === "cancel") {
      if (!s.offer) return fail("No open offer.");
      s.offer = null;
    }
    if (action === "buy") {
      if (!s.offer || !units || units > s.offer.units)
        return fail("Check the available units.");
      const price = s.offer.rate,
        total = units * price;
      if (total > s.buyer) return fail("Insufficient demo tokens.");
      s.buyer -= total;
      s.seller += total;
      s.surplus -= units;
      s.purchased += units;
      s.offer.units -= units;
      if (!s.offer.units) s.offer = null;
      s.receipts.unshift({
        id: randomUUID(),
        time: new Date().toISOString(),
        units,
        rate: price,
        total,
      });
    }
    s.version++;
    return res.json(s);
  });
  return createServer(app);
}
