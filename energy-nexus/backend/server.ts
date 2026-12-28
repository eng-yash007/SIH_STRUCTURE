import dotenv from "dotenv";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "node:crypto";
import { z } from "zod";

dotenv.config();

const app = express();
const port = Number(process.env.PORT || 4000);
const jwtSecret = process.env.JWT_SECRET || crypto.randomUUID();

const allowedOrigins = (
  process.env.CORS_ORIGIN ||
  "http://localhost:3000,http://127.0.0.1:3000,http://localhost:4173,http://127.0.0.1:4173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) callback(null, true);
      else callback(new Error("Origin not allowed"));
    },
    credentials: true,
  }),
);
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(morgan("dev"));

type UserRecord = {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  pincode: string;
  language: string;
  passwordHash: string;
  walletBalancePaise: number;
  surplusTenths: number;
  isProsumer: boolean;
};

type TradeRecord = {
  id: string;
  type: "BUY" | "SELL";
  userId: string;
  counterparty: string;
  energyKWh: number;
  pricePaise: number;
  totalPaise: number;
  ledgerHash: string;
  createdAt: string;
};

const users = new Map<string, UserRecord>();
const trades: TradeRecord[] = [];

async function seedUser(
  email: string,
  phone: string,
  fullName: string,
  password: string,
  pincode: string,
  isProsumer = true,
) {
  if (users.has(email.toLowerCase())) return;
  users.set(email.toLowerCase(), {
    id: crypto.randomUUID(),
    fullName,
    email: email.toLowerCase(),
    phone,
    pincode,
    language: "en",
    passwordHash: await bcrypt.hash(password, 10),
    walletBalancePaise: 100000,
    surplusTenths: 182,
    isProsumer,
  });
}

await seedUser(
  "demo@energynexus.in",
  "9876543210",
  "Aarav Sharma",
  "energynexus123",
  "110001",
  true,
);
const publicUser = (user: UserRecord) => ({
  id: user.id,
  fullName: user.fullName,
  email: user.email,
  phone: user.phone,
  pincode: user.pincode,
  language: user.language,
  isProsumer: user.isProsumer,
});

const authSchema = z.object({
  identifier: z.string().min(3),
  password: z.string().min(6),
});

const signupSchema = z.object({
  fullName: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().regex(/^[6-9]\d{9}$/),
  password: z.string().min(8),
  pincode: z.string().regex(/^\d{6}$/),
  language: z.string().optional(),
  agree: z.boolean().optional(),
});

const tradeSchema = z.object({
  energyKWh: z.number().min(0.1).max(1000).multipleOf(0.1),
  pricePaise: z.number().int().min(100).max(1000).optional(),
  counterparty: z.string().trim().min(2).optional(),
});

function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authorization = req.headers.authorization;
  const token = authorization?.startsWith("Bearer ")
    ? authorization.slice(7)
    : undefined;
  if (!token)
    return res.status(401).json({ message: "Authentication required" });

  try {
    const payload = jwt.verify(token, jwtSecret) as { sub: string };
    const user = Array.from(users.values()).find(
      (item) => item.id === payload.sub,
    );
    if (!user)
      return res.status(401).json({ message: "Session user not found" });
    (req as Request & { currentUser: UserRecord }).currentUser = user;
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired session" });
  }
}

app.get("/", (_req, res) =>
  res.type("text/plain").send("EnergyNexus API is running"),
);
app.get("/health", (_req, res) =>
  res.json({
    status: "ok",
    service: "energy-nexus",
    time: new Date().toISOString(),
  }),
);
app.get("/api/ping", (_req, res) =>
  res.json({ pong: true, time: new Date().toISOString() }),
);
app.get("/api", (_req, res) =>
  res.json({
    ok: true,
    service: "energy-nexus",
    endpoints: [
      "POST /api/auth/signup",
      "POST /api/auth/login",
      "POST /api/auth/demo",
      "POST /api/auth/logout",
      "GET /api/energy/current-data",
      "POST /api/market/buy",
      "POST /api/market/sell",
    ],
  }),
);

app.post("/api/auth/signup", async (req, res) => {
  const parsed = signupSchema.safeParse(req.body);
  if (!parsed.success)
    return res
      .status(400)
      .json({
        message: "Invalid signup details",
        issues: parsed.error.flatten(),
      });

  const existing = Array.from(users.values()).find(
    (user) =>
      user.email === parsed.data.email.toLowerCase() ||
      user.phone === parsed.data.phone,
  );
  if (existing)
    return res
      .status(409)
      .json({ message: "An account already exists with this email or phone" });

  const user: UserRecord = {
    id: crypto.randomUUID(),
    fullName: parsed.data.fullName,
    email: parsed.data.email.toLowerCase(),
    phone: parsed.data.phone,
    pincode: parsed.data.pincode,
    language: parsed.data.language || "en",
    passwordHash: await bcrypt.hash(parsed.data.password, 10),
    walletBalancePaise: 100000,
    surplusTenths: 182,
    isProsumer: true,
  };
  users.set(user.email, user);

  const token = jwt.sign({ sub: user.id }, jwtSecret, { expiresIn: "7d" });
  res.status(201).json({ token, user: publicUser(user) });
});

app.post("/api/auth/login", async (req, res) => {
  const parsed = authSchema.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ message: "Invalid credentials" });

  const record = parsed.data.identifier.includes("@")
    ? users.get(parsed.data.identifier.toLowerCase())
    : Array.from(users.values()).find(
        (user) => user.phone === parsed.data.identifier,
      );

  if (
    !record ||
    !(await bcrypt.compare(parsed.data.password, record.passwordHash))
  ) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ sub: record.id }, jwtSecret, { expiresIn: "7d" });
  res.json({ token, user: publicUser(record) });
});

app.post("/api/auth/demo", (_req, res) => {
  const record = users.get("demo@energynexus.in");
  if (!record)
    return res.status(500).json({ message: "Demo account unavailable" });
  const token = jwt.sign({ sub: record.id }, jwtSecret, { expiresIn: "7d" });
  res.json({ token, user: publicUser(record) });
});

app.post("/api/auth/logout", (_req, res) => res.json({ success: true }));

app.get("/api/energy/current-data", authMiddleware, (req, res) => {
  const user = (req as Request & { currentUser: UserRecord }).currentUser;
  res.json({
    date: new Date().toISOString(),
    generation: 24.5,
    consumption: 6.3,
    surplus: user.surplusTenths / 10,
    currentPrice: 425,
    todayEarnings: trades
      .filter((t) => t.userId === user.id && t.type === "SELL")
      .reduce((sum, t) => sum + t.totalPaise, 0),
    todayCarbonOffset: (182 - user.surplusTenths) / 20,
    batteryLevel: 85,
    userId: user.id,
  });
});

app.post("/api/market/buy", authMiddleware, (req, res) => {
  const parsed = tradeSchema.safeParse(req.body);
  if (!parsed.success)
    return res
      .status(400)
      .json({
        message: "Invalid purchase details",
        issues: parsed.error.flatten(),
      });

  const user = (req as Request & { currentUser: UserRecord }).currentUser;
  const pricePaise = parsed.data.pricePaise || 425;
  const totalPaise = Math.round(parsed.data.energyKWh * pricePaise);
  if (user.walletBalancePaise < totalPaise)
    return res.status(400).json({ message: "Insufficient wallet balance" });

  user.walletBalancePaise -= totalPaise;
  const trade = createTrade(
    "BUY",
    user.id,
    parsed.data.counterparty || "Local Solar Producer",
    parsed.data.energyKWh,
    pricePaise,
  );
  trades.unshift(trade);
  res
    .status(201)
    .json({
      success: true,
      transaction: trade,
      walletBalancePaise: user.walletBalancePaise,
    });
});

app.post("/api/market/sell", authMiddleware, (req, res) => {
  const parsed = tradeSchema.safeParse(req.body);
  if (!parsed.success)
    return res
      .status(400)
      .json({
        message: "Invalid sale details",
        issues: parsed.error.flatten(),
      });

  const user = (req as Request & { currentUser: UserRecord }).currentUser;
  const pricePaise = parsed.data.pricePaise || 425;
  const totalPaise = Math.round(parsed.data.energyKWh * pricePaise);
  const quantity = Math.round(parsed.data.energyKWh * 10);
  if (!user.isProsumer || quantity > user.surplusTenths)
    return res.status(400).json({ message: "Insufficient solar surplus" });
  user.surplusTenths -= quantity;
  user.walletBalancePaise += totalPaise;
  const trade = createTrade(
    "SELL",
    user.id,
    parsed.data.counterparty || "Energy Marketplace",
    parsed.data.energyKWh,
    pricePaise,
  );
  trades.unshift(trade);
  res
    .status(201)
    .json({
      success: true,
      transaction: trade,
      walletBalancePaise: user.walletBalancePaise,
    });
});

app.get("/api/market/orders", authMiddleware, (req, res) => {
  const user = (req as Request & { currentUser: UserRecord }).currentUser;
  res.json({ orders: trades.filter((trade) => trade.userId === user.id) });
});

app.get("/api/wallet/balance", authMiddleware, (req, res) => {
  const user = (req as Request & { currentUser: UserRecord }).currentUser;
  res.json({
    availablePaise: user.walletBalancePaise,
    pendingPaise: 0,
    totalPaise: user.walletBalancePaise,
  });
});

function createTrade(
  type: "BUY" | "SELL",
  userId: string,
  counterparty: string,
  energyKWh: number,
  pricePaise: number,
): TradeRecord {
  const id = `EXN-${crypto.randomUUID()}`;
  const ledgerHash = `0x${crypto
    .createHash("sha256")
    .update(`${id}:${type}:${userId}:${energyKWh}:${pricePaise}:${Date.now()}`)
    .digest("hex")
    .slice(0, 32)}`;
  return {
    id,
    type,
    userId,
    counterparty,
    energyKWh,
    pricePaise,
    totalPaise: Math.round(energyKWh * pricePaise),
    ledgerHash,
    createdAt: new Date().toISOString(),
  };
}

app.use("/api", (_req, res) =>
  res.status(404).json({ message: "API route not found" }),
);

export { app };
if (process.env.NODE_ENV !== "test")
  app.listen(port, () => {
    console.log(`EnergyNexus API listening on http://localhost:${port}`);
  });
