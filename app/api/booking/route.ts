import { promises as fs } from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { CONFIG } from "@/lib/data";
import { blockedSet, iso, nightsBetween, parse, rangeBlocked } from "@/lib/dates";

const FILE = path.join(process.cwd(), "data", "bookings.json");

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }

  const str = (v: unknown, max = 500) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const name = str(b.name, 120), email = str(b.email, 200), phone = str(b.phone, 40), message = str(b.message, 2000);
  const checkIn = str(b.checkIn, 10), checkOut = str(b.checkOut, 10);
  const guests = Number(b.guests);

  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return NextResponse.json({ error: "Please enter your name and a valid email." }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(checkIn) || !/^\d{4}-\d{2}-\d{2}$/.test(checkOut)) return NextResponse.json({ error: "Invalid dates." }, { status: 400 });
  if (!Number.isInteger(guests) || guests < 1 || guests > CONFIG.maxGuests) return NextResponse.json({ error: "Invalid number of guests." }, { status: 400 });

  const a = parse(checkIn), z = parse(checkOut), today = new Date();
  today.setHours(0, 0, 0, 0);
  const nights = nightsBetween(a, z);
  if (a < today || nights < CONFIG.minNights) return NextResponse.json({ error: `Minimum stay is ${CONFIG.minNights} nights.` }, { status: 400 });
  if (rangeBlocked(a, z) || blockedSet.has(iso(a))) return NextResponse.json({ error: "Those dates are no longer available." }, { status: 409 });

  const record = {
    id: crypto.randomUUID(), createdAt: new Date().toISOString(), status: "pending",
    name, email, phone, message, checkIn, checkOut, nights, guests,
    total: CONFIG.rate * nights + CONFIG.cleaning,
  };

  // Stored in a local JSON file. Swap for a database / email service before deploying
  // to a serverless host (the filesystem there is read-only or ephemeral).
  try {
    await fs.mkdir(path.dirname(FILE), { recursive: true });
    const existing = JSON.parse(await fs.readFile(FILE, "utf8").catch(() => "[]"));
    existing.push(record);
    await fs.writeFile(FILE, JSON.stringify(existing, null, 2));
  } catch {
    return NextResponse.json({ error: "Could not save your request. Please try again." }, { status: 500 });
  }
  console.log("New booking request:", record);
  return NextResponse.json({ ok: true, id: record.id });
}
