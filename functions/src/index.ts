import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { createHash } from "crypto";

admin.initializeApp();
const db = admin.firestore();

function randomCode() {
  return Math.random().toString(36).slice(2, 8);
}

function sanitizeUrl(url: string) {
  const u = new URL(url);
  if (!["http:", "https:"].includes(u.protocol)) throw new Error("Unsupported protocol");
  return u.toString();
}

export const createLink = functions.https.onRequest(async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const auth = req.headers.authorization?.replace("Bearer ", "");
    if (!auth) return res.status(401).json({ error: "Missing auth token" });
    const decoded = await admin.auth().verifyIdToken(auth);

    const originalUrl = sanitizeUrl(String(req.body?.originalUrl || ""));
    const customAlias = req.body?.customAlias ? String(req.body.customAlias) : undefined;
    const shortCode = customAlias || randomCode();

    const existing = await db.collection("links").doc(shortCode).get();
    if (existing.exists) return res.status(409).json({ error: "Alias already exists" });

    const now = Date.now();
    await db.collection("links").doc(shortCode).set({
      id: shortCode,
      userId: decoded.uid,
      shortCode,
      originalUrl,
      customAlias: customAlias || null,
      clicks: 0,
      uniqueClicks: 0,
      earnings: 0,
      status: "active",
      createdAt: now,
      updatedAt: now
    });

    return res.status(201).json({ shortCode });
  } catch (error) {
    functions.logger.error("createLink_failed", error);
    return res.status(400).json({ error: "Invalid request" });
  }
});

export const resolveLink = functions.https.onRequest(async (req, res) => {
  const code = String(req.query.code || "").trim();
  if (!code) return res.status(400).json({ error: "Missing code" });
  const linkSnap = await db.collection("links").doc(code).get();
  if (!linkSnap.exists) return res.status(404).json({ error: "Not found" });
  const link = linkSnap.data() as { originalUrl: string; status: string };
  if (link.status !== "active") return res.status(410).json({ error: "Inactive link" });
  return res.json({ code, target: link.originalUrl });
});

export const trackVisit = functions.https.onRequest(async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const code = String(req.body?.code || "");
  if (!code) return res.status(400).json({ error: "Missing code" });
  const linkRef = db.collection("links").doc(code);
  const linkSnap = await linkRef.get();
  if (!linkSnap.exists) return res.status(404).json({ error: "Unknown code" });

  const ip = String(req.headers["x-forwarded-for"] || req.ip || "unknown").split(",")[0].trim();
  const ipHash = createHash("sha256").update(ip).digest("hex");
  const visitKey = `${code}_${ipHash}_${new Date().toISOString().slice(0, 10)}`;
  const visitRef = db.collection("visits").doc(visitKey);
  const visitDoc = await visitRef.get();
  const isUnique = !visitDoc.exists;

  await visitRef.set({
    id: visitKey,
    linkId: code,
    ipHash,
    country: String(req.body?.country || "unknown"),
    browser: String(req.body?.browser || "unknown"),
    os: String(req.body?.os || "unknown"),
    device: String(req.body?.device || "unknown"),
    referrer: String(req.body?.referrer || "direct"),
    earnings: isUnique ? 0.002 : 0,
    isValid: true,
    createdAt: Date.now()
  }, { merge: true });

  await linkRef.update({
    clicks: admin.firestore.FieldValue.increment(1),
    uniqueClicks: admin.firestore.FieldValue.increment(isUnique ? 1 : 0),
    earnings: admin.firestore.FieldValue.increment(isUnique ? 0.002 : 0),
    updatedAt: Date.now()
  });

  return res.json({ ok: true, unique: isUnique });
});

export const processFraudSignals = functions.pubsub.schedule("every 15 minutes").onRun(async () => {
  const oneHourAgo = Date.now() - 60 * 60 * 1000;
  const suspicious = await db.collection("visits").where("createdAt", ">", oneHourAgo).get();
  let flagged = 0;
  const writes: Promise<unknown>[] = [];
  suspicious.docs.forEach((doc) => {
    const data = doc.data() as { referrer?: string };
    if ((data.referrer || "").includes("bot")) {
      writes.push(doc.ref.update({ isValid: false, reason: "bot_referrer" }));
      flagged += 1;
    }
  });
  await Promise.all(writes);
  functions.logger.info("fraud_scan", { scanned: suspicious.size, flagged });
  return null;
});
